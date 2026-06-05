import type { BrandLanguageProfile } from "./types";

export type MaterialType = "website" | "poster" | "banner" | "h5" | "social_post" | "offline_print";

export type GenerationPromptPack = {
  material_type: MaterialType;
  positive_prompt: string;
  negative_prompt: string;
  layout_prompt: string;
  typography_prompt: string;
  image_prompt: string;
  copy_prompt: string;
  final_combined_prompt: string;
};

const MATERIAL_TYPE_PROMPTS: Record<MaterialType, string> = {
  website: "Adapt the design for a responsive website or landing page with clear sections, scannable hierarchy, and conversion-oriented CTA placement.",
  poster: "Adapt the design for a single poster with a strong hero visual, concise headline, clear selling points, and immediate visual impact.",
  banner: "Adapt the design for a wide banner with short copy, strong subject focus, and high readability at small display sizes.",
  h5: "Adapt the design for a mobile H5 long page with vertical rhythm, compact sections, and touch-friendly CTA placement.",
  social_post: "Adapt the design for a social post with a clear square or vertical composition, quick recognition, and shareable copy.",
  offline_print: "Adapt the design for offline print with high contrast, print-safe spacing, clear hierarchy, and no tiny legal text.",
};

export function buildGenerationPromptPack(
  brandLanguage: BrandLanguageProfile,
  materialType: MaterialType,
): GenerationPromptPack {
  const promptPack = brandLanguage.ai_generation_pack;
  // Prefer brand-specific adaptation prompts, then fall back to generic material guidance.
  const adaptationPrompt = findAdaptationPrompt(brandLanguage, materialType);
  const materialPrompt = adaptationPrompt || MATERIAL_TYPE_PROMPTS[materialType];

  const positive_prompt = joinPromptParts([
    promptPack.positive_prompt.value,
    `Material type: ${materialType}.`,
    materialPrompt,
  ]);
  const negative_prompt = promptPack.negative_prompt.value;
  const layout_prompt = joinPromptParts([promptPack.layout_prompt.value, materialPrompt]);
  const typography_prompt = promptPack.typography_prompt.value;
  const image_prompt = promptPack.image_prompt.value;
  const copy_prompt = promptPack.copy_prompt.value;

  return {
    material_type: materialType,
    positive_prompt,
    negative_prompt,
    layout_prompt,
    typography_prompt,
    image_prompt,
    copy_prompt,
    final_combined_prompt: buildFinalCombinedPrompt({
      brandName: brandLanguage.meta.brand_name,
      materialType,
      positive_prompt,
      negative_prompt,
      layout_prompt,
      typography_prompt,
      image_prompt,
      copy_prompt,
    }),
  };
}

function findAdaptationPrompt(brandLanguage: BrandLanguageProfile, materialType: MaterialType): string | undefined {
  const directMatch = brandLanguage.ai_generation_pack.adaptation_prompts.find((item) => {
    return item.target_channel === materialType;
  });

  if (directMatch) return directMatch.prompt;

  if (materialType === "h5") {
    return brandLanguage.ai_generation_pack.adaptation_prompts.find((item) => {
      return item.target_channel === "mobile_long_page";
    })?.prompt;
  }

  return undefined;
}

function buildFinalCombinedPrompt(input: {
  brandName: string;
  materialType: MaterialType;
  positive_prompt: string;
  negative_prompt: string;
  layout_prompt: string;
  typography_prompt: string;
  image_prompt: string;
  copy_prompt: string;
}): string {
  return [
    `Brand: ${input.brandName}`,
    `Material type: ${input.materialType}`,
    "",
    "Positive prompt:",
    input.positive_prompt,
    "",
    "Layout prompt:",
    input.layout_prompt,
    "",
    "Typography prompt:",
    input.typography_prompt,
    "",
    "Image prompt:",
    input.image_prompt,
    "",
    "Copy prompt:",
    input.copy_prompt,
    "",
    "Negative prompt:",
    input.negative_prompt,
  ].join("\n");
}

function joinPromptParts(parts: Array<string | undefined>): string {
  return parts
    .map((part) => part?.trim())
    .filter((part): part is string => Boolean(part))
    .join(" ");
}
