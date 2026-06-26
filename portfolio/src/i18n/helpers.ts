import type { ProductGender } from "../types";

/** تطبيع قيمة الجهة إلى مفتاح صالح للترجمة */
export function genderOfKey(g?: ProductGender): "men" | "women" | "unisex" {
  return g ?? "unisex";
}
