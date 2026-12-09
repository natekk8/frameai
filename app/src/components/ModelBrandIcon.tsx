import { BrandIcon } from "@/components/BrandIcon";
import { cn } from "@/lib/utils";

export type BrandFamily = "claude" | "gemini" | "openai";

interface ModelBrandIconProps {
  family: BrandFamily;
  className?: string;
}

/**
 * Official full-colour / studio-calibrated brand icon for Claude, Gemini, and OpenAI.
 */
export function ModelBrandIcon({ family, className }: ModelBrandIconProps) {
  return <BrandIcon brand={family} className={cn("size-4", className)} />;
}
