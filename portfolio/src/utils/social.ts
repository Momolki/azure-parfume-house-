/** يبني رابط إنستغرام سواء أُدخل رابطًا كاملًا أو اسم مستخدم فقط */
export function buildInstagramUrl(value: string): string {
  const v = (value ?? "").trim();
  if (!v) return "https://instagram.com";
  // إذا كان رابطًا كاملًا (مع أو بدون معامل igsh) نستخدمه كما هو
  if (/^https?:\/\//i.test(v)) return v;
  // وإلا نعتبره اسم مستخدم ونبني الرابط
  return `https://instagram.com/${v.replace(/^@/, "")}`;
}
