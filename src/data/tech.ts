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
  siBun,
  siDrizzle,
  siDart,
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

// Marks that appear on project pages but not in the marquee.
const more = [siBun, siDrizzle, siDart].map((i) => ({ title: i.title, path: i.path }));

export const techByTitle = (title: string) =>
  [...tech, ...more].find((t) => t.title.toLowerCase() === title.toLowerCase());
