import type { ProductGender } from "../types";

export interface GenderDef {
  key: ProductGender;
  label: string;
  icon: string;
}

export const GENDERS: GenderDef[] = [
  { key: "men", label: "للرجال", icon: "👨" },
  { key: "women", label: "للنساء", icon: "👩" },
  { key: "unisex", label: "للجنسين", icon: "✨" },
];

export function genderOf(g?: ProductGender): ProductGender {
  return g ?? "unisex";
}

export function genderLabel(g?: ProductGender): string {
  return GENDERS.find((x) => x.key === genderOf(g))?.label ?? "للجنسين";
}

export function genderIcon(g?: ProductGender): string {
  return GENDERS.find((x) => x.key === genderOf(g))?.icon ?? "✨";
}
