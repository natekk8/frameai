import { cn } from "@/lib/utils";

export type OfficialBrandId =
  | "claude"
  | "gemini"
  | "openai"
  | "ollama"
  | "react"
  | "nextjs"
  | "html-5"
  | "apple"
  | "nvidia";

const BRAND_META: Record<
  OfficialBrandId,
  {
    src: string;
    alt: string;
    adaptiveInk?: boolean;
    darkBadgeRing?: boolean;
    wide?: boolean;
  }
> = {
  claude: { src: "/icons/claude.svg", alt: "Claude" },
  gemini: { src: "/icons/gemini.svg", alt: "Gemini" },
  openai: { src: "/icons/openai.svg", alt: "OpenAI", adaptiveInk: true },
  ollama: { src: "/icons/ollama.svg", alt: "Ollama", adaptiveInk: true },
  react: { src: "/icons/react.svg", alt: "React" },
  nextjs: { src: "/icons/nextjs.svg", alt: "Next.js", darkBadgeRing: true },
  "html-5": { src: "/icons/html-5.svg", alt: "HTML5" },
  apple: { src: "/icons/apple.svg", alt: "Apple", adaptiveInk: true },
  nvidia: { src: "/icons/nvidia.svg", alt: "NVIDIA", wide: true },
};

interface BrandIconProps {
  brand: OfficialBrandId;
  className?: string;
}

/**
 * Renders the genuine official brand SVG mark, calibrated for both Light and Dark mode.
 */
export function BrandIcon({ brand, className }: BrandIconProps) {
  const meta = BRAND_META[brand];
  return (
    <img
      src={meta.src}
      alt={meta.alt}
      draggable={false}
      className={cn(
        "shrink-0 object-contain",
        meta.wide ? "h-3.5 w-auto" : "size-4",
        meta.adaptiveInk && "brand-ink-adaptive",
        meta.darkBadgeRing && "rounded-full dark:ring-1 dark:ring-white/25",
        className
      )}
    />
  );
}
