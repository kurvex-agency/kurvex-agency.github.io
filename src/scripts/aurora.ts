// A slow aurora in the brand's light, drawn with one small fragment shader at half resolution.
// Pauses when hidden or off screen; falls back to a static gradient without WebGL.

const VERT = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;

const FRAG = `precision mediump float;
uniform vec2 r;uniform float t;uniform vec2 f;
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec2 mod289(vec2 x){return x-floor(x*(1.0/289.0))*289.0;}
vec3 permute(vec3 x){return mod289(((x*34.0)+1.0)*x);}
float snoise(vec2 v){
  const vec4 C=vec4(0.211324865405187,0.366025403784439,-0.577350269189626,0.024390243902439);
  vec2 i=floor(v+dot(v,C.yy));vec2 x0=v-i+dot(i,C.xx);
  vec2 i1=(x0.x>x0.y)?vec2(1.0,0.0):vec2(0.0,1.0);
  vec4 x12=x0.xyxy+C.xxzz;x12.xy-=i1;i=mod289(i);
  vec3 p=permute(permute(i.y+vec3(0.0,i1.y,1.0))+i.x+vec3(0.0,i1.x,1.0));
  vec3 m=max(0.5-vec3(dot(x0,x0),dot(x12.xy,x12.xy),dot(x12.zw,x12.zw)),0.0);m=m*m;m=m*m;
  vec3 x=2.0*fract(p*C.www)-1.0;vec3 h=abs(x)-0.5;vec3 ox=floor(x+0.5);vec3 a0=x-ox;
  m*=1.79284291400159-0.85373472095314*(a0*a0+h*h);
  vec3 g;g.x=a0.x*x0.x+h.x*x0.y;g.yz=a0.yz*x12.xz+h.yz*x12.yw;
  return 130.0*dot(m,g);
}
void main(){
  vec2 uv=gl_FragCoord.xy/r;float ar=r.x/r.y;vec2 p=vec2(uv.x*ar,uv.y);
  float t1=t*0.045;
  float n1=snoise(p*1.1+vec2(t1,t1*0.6));
  float n2=snoise(p*2.3-vec2(t1*0.8,t1*1.3)+n1*0.5);
  float a=smoothstep(0.05,0.95,n1*0.5+0.5);
  float b=smoothstep(0.3,1.0,n2*0.5+0.5);
  vec3 cyan=vec3(0.247,0.827,0.918),violet=vec3(0.561,0.286,0.847),blue=vec3(0.31,0.553,0.91);
  vec3 col=mix(violet,cyan,a);col=mix(col,blue,b*0.6);
  vec2 c=uv-f;c.x*=ar;
  float vig=smoothstep(1.15,0.1,length(c));
  float alpha=(a*0.5+b*0.35)*vig*0.4;
  gl_FragColor=vec4(col*alpha,alpha);
}`;

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const s = gl.createShader(type)!;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || 'shader');
  return s;
}

export class Aurora {
  private gl: WebGLRenderingContext | null = null;
  private raf = 0;
  private t0 = performance.now();
  private last = 0;
  private visible = true;
  private io?: IntersectionObserver;
  private ro?: ResizeObserver;
  private uRes: WebGLUniformLocation | null = null;
  private uTime: WebGLUniformLocation | null = null;
  private uFocus: WebGLUniformLocation | null = null;

  constructor(private canvas: HTMLCanvasElement, private opts: { still?: boolean; focus?: [number, number] } = {}) {}

  start() {
    let gl: WebGLRenderingContext | null = null;
    try {
      gl = this.canvas.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: true, powerPreference: 'low-power' });
    } catch { gl = null; }
    if (!gl) {
      this.canvas.style.background =
        'radial-gradient(60% 50% at 70% 40%, rgba(63,211,234,.12), transparent 70%), radial-gradient(50% 50% at 30% 70%, rgba(143,73,216,.12), transparent 70%)';
      return;
    }
    this.gl = gl;
    try {
      const prog = gl.createProgram()!;
      gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VERT));
      gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FRAG));
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog) || 'link');
      gl.useProgram(prog);
      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(prog, 'p');
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      this.uRes = gl.getUniformLocation(prog, 'r');
      this.uTime = gl.getUniformLocation(prog, 't');
      this.uFocus = gl.getUniformLocation(prog, 'f');
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.clearColor(0, 0, 0, 0);
    } catch (e) {
      console.warn('aurora', e);
      this.gl = null;
      return;
    }
    this.resize();
    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(this.canvas);
    this.io = new IntersectionObserver(([e]) => {
      this.visible = e.isIntersecting;
      if (this.visible) this.loop();
    });
    this.io.observe(this.canvas);
    document.addEventListener('visibilitychange', this.onVis);
    this.loop();
  }

  private onVis = () => { if (!document.hidden) this.loop(); };

  private resize() {
    const scale = Math.min(devicePixelRatio || 1, 1.5) * 0.5;
    const w = Math.max(1, Math.floor(this.canvas.clientWidth * scale));
    const h = Math.max(1, Math.floor(this.canvas.clientHeight * scale));
    if (this.canvas.width !== w || this.canvas.height !== h) {
      this.canvas.width = w;
      this.canvas.height = h;
      this.gl?.viewport(0, 0, w, h);
    }
    this.frame();
  }

  private frame() {
    const gl = this.gl;
    if (!gl) return;
    const [fx, fy] = this.opts.focus ?? [0.68, 0.5];
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(this.uRes, this.canvas.width, this.canvas.height);
    gl.uniform2f(this.uFocus, fx, fy);
    gl.uniform1f(this.uTime, (performance.now() - this.t0) / 1000);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  private loop = () => {
    cancelAnimationFrame(this.raf);
    if (!this.gl || !this.visible || document.hidden) return;
    const now = performance.now();
    if (now - this.last > 30) {
      this.last = now;
      this.frame();
    }
    if (this.opts.still) return;
    this.raf = requestAnimationFrame(this.loop);
  };

  setFocus(focus: [number, number]) {
    this.opts.focus = focus;
  }

  stop() {
    cancelAnimationFrame(this.raf);
    this.ro?.disconnect();
    this.io?.disconnect();
    document.removeEventListener('visibilitychange', this.onVis);
    this.gl?.getExtension('WEBGL_lose_context')?.loseContext();
    this.gl = null;
  }
}
