import {
  siCloudflare,
  siDocker,
  siExpress,
  siFirebase,
  siGit,
  siGithub,
  siLinux,
  siMongodb,
  siNextdotjs,
  siNginx,
  siNodedotjs,
  siPodman,
  siPostgresql,
  siPostman,
  siReact,
  siRedis,
  siShadcnui,
  siTailwindcss,
  siTrpc,
  siTypescript,
  siX,
} from "simple-icons";

const linkedInIcon = {
  hex: "0A66C2",
  path: "M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43A2.06 2.06 0 1 1 5.34 3.3a2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45Z",
};

const BRAND_ICONS = {
  cloudflare: siCloudflare,
  docker: siDocker,
  express: siExpress,
  firebase: siFirebase,
  git: siGit,
  github: siGithub,
  linkedin: linkedInIcon,
  linux: siLinux,
  mongodb: siMongodb,
  nextdotjs: siNextdotjs,
  nginx: siNginx,
  nodedotjs: siNodedotjs,
  podman: siPodman,
  postgresql: siPostgresql,
  postman: siPostman,
  react: siReact,
  redis: siRedis,
  shadcnui: siShadcnui,
  tailwindcss: siTailwindcss,
  trpc: siTrpc,
  typescript: siTypescript,
  x: siX,
} as const;

const NEUTRAL_BRANDS = new Set(["express", "nextdotjs", "shadcnui"]);

export type BrandIconName = keyof typeof BRAND_ICONS;

export function BrandIcon({
  name,
  size = 20,
  className,
  monochrome = false,
}: {
  name: BrandIconName;
  size?: number;
  className?: string;
  monochrome?: boolean;
}) {
  const icon = BRAND_ICONS[name];
  const color = monochrome || NEUTRAL_BRANDS.has(name) ? "currentColor" : `#${icon.hex}`;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={className}
      style={{ color }}
      fill="none"
    >
      <path d={icon.path} fill="currentColor" />
    </svg>
  );
}
