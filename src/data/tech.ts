import {
  siReact,
  siNextdotjs,
  siAstro,
  siTypescript,
  siNodedotjs,
  siLaravel,
  siPhp,
  siVuedotjs,
  siFlutter,
  siKotlin,
  siSwift,
  siPostgresql,
  siMysql,
  siDocker,
  siCloudflare,
  siFigma,
  siTailwindcss,
  siGithub,
} from 'simple-icons';

// Brand marks from simple-icons, drawn once at build time. Order is the order in the marquee.
export const tech = [
  siReact,
  siNextdotjs,
  siTypescript,
  siNodedotjs,
  siLaravel,
  siPhp,
  siVuedotjs,
  siAstro,
  siFlutter,
  siKotlin,
  siSwift,
  siPostgresql,
  siMysql,
  siDocker,
  siCloudflare,
  siTailwindcss,
  siFigma,
  siGithub,
].map((i) => ({ title: i.title, path: i.path }));

export const techByTitle = (title: string) => tech.find((t) => t.title.toLowerCase() === title.toLowerCase());
