import { useSite } from "../../store/SiteContext";
import { useUI } from "../../store/UIContext";
import { Btn, Card, Field, TextInput } from "./AdminUI";
import { TrashIcon } from "../icons";

const SWATCHES = [
  "#c8a45e",
  "#d4af37",
  "#b76e79",
  "#9b6a4e",
  "#7c8a4f",
  "#5b7a8c",
  "#8c6bb1",
  "#c0556b",
  "#3f8f7a",
];

export default function AdminSettings() {
  const { content, setContent, resetContent } = useSite();
  const { toast } = useUI();

  const setBrand = (patch: Partial<typeof content.brand>) =>
    setContent((prev) => ({ ...prev, brand: { ...prev.brand, ...patch } }));

  const setTheme = (patch: Partial<typeof content.theme>) =>
    setContent((prev) => ({ ...prev, theme: { ...prev.theme, ...patch } }));

  const exportData = () => {
    const blob = new Blob([JSON.stringify(content, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "dar-alabeer-content.json";
    a.click();
    URL.revokeObjectURL(url);
    toast("تم تصدير البيانات بنجاح");
  };

  const importData = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result as string);
        setContent(data);
        toast("تم استيراد البيانات بنجاح");
      } catch {
        toast("ملف غير صالح", "error");
      }
    };
    reader.readAsText(file);
  };

  const reset = () => {
    if (confirm("سيتم إرجاع كل المحتوى إلى الإعدادات الافتراضية. متابعة؟")) {
      resetContent();
      toast("تمت إعادة الضبط", "info");
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-display text-2xl font-bold text-gold-100">
          الإعدادات العامة
        </h2>
        <p className="text-sm text-gold-100/55">
          هوية المتجر، الألوان، الأمان، والنسخ الاحتياطي
        </p>
      </div>

      <Card title="هوية المتجر">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="اسم المتجر">
            <TextInput
              value={content.brand.name}
              onChange={(e) => setBrand({ name: e.target.value })}
            />
          </Field>
          <Field label="الشعار النصي / رمز">
            <TextInput
              value={content.brand.logo}
              onChange={(e) => setBrand({ logo: e.target.value })}
            />
          </Field>
          <Field label="الوصف (Tagline)">
            <TextInput
              value={content.brand.tagline}
              onChange={(e) => setBrand({ tagline: e.target.value })}
            />
          </Field>
        </div>
      </Card>

      <Card title="العملة">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="رمز العملة" hint="مثل د.م. أو DH أو €">
            <TextInput
              value={content.currency.symbol}
              onChange={(e) =>
                setContent((prev) => ({
                  ...prev,
                  currency: { ...prev.currency, symbol: e.target.value },
                }))
              }
            />
          </Field>
          <Field label="الرمز الدولي" hint="مثل MAD أو USD أو EUR">
            <TextInput
              dir="ltr"
              value={content.currency.code}
              onChange={(e) =>
                setContent((prev) => ({
                  ...prev,
                  currency: { ...prev.currency, code: e.target.value },
                }))
              }
            />
          </Field>
        </div>
        <Field label="موضع الرمز">
          <div className="flex gap-3">
            {(["after", "before"] as const).map((pos) => (
              <button
                key={pos}
                onClick={() =>
                  setContent((prev) => ({
                    ...prev,
                    currency: { ...prev.currency, position: pos },
                  }))
                }
                className={`flex-1 rounded-xl border px-4 py-2.5 text-sm font-medium transition ${
                  content.currency.position === pos
                    ? "border-gold-400 bg-gold-400/15 text-gold-100"
                    : "border-gold-400/20 text-gold-100/60 hover:bg-gold-400/5"
                }`}
              >
                {pos === "after" ? "بعد الرقم (480 د.م.)" : "قبل الرقم (د.م. 480)"}
              </button>
            ))}
          </div>
        </Field>
        <div className="mt-3 rounded-xl border border-gold-400/15 bg-ink-900/40 p-3 text-center text-sm text-gold-100/60">
          معاينة:{" "}
          <span className="font-display font-bold text-gold-300">
            {content.currency.position === "after"
              ? `480 ${content.currency.symbol}`
              : `${content.currency.symbol} 480`}
          </span>
        </div>
      </Card>

      <Card title="اللون الأساسي">
        <div className="flex flex-wrap items-center gap-3">
          {SWATCHES.map((c) => (
            <button
              key={c}
              onClick={() => setTheme({ primary: c })}
              style={{ backgroundColor: c }}
              className={`h-10 w-10 rounded-full border-2 transition ${
                content.theme.primary === c
                  ? "border-white scale-110"
                  : "border-transparent hover:scale-105"
              }`}
            />
          ))}
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={content.theme.primary}
              onChange={(e) => setTheme({ primary: e.target.value })}
              className="h-10 w-12 cursor-pointer rounded-lg border border-gold-400/20 bg-transparent"
            />
            <TextInput
              dir="ltr"
              value={content.theme.primary}
              onChange={(e) => setTheme({ primary: e.target.value })}
              className="w-28"
            />
          </div>
        </div>
        <p className="mt-3 text-[11px] text-gold-100/40">
          ملاحظة: اللون الافتراضي الذهبي يضمن أفضل تجربة بصرية.
        </p>
      </Card>

      <Card title="الأمان">
        <Field label="كلمة مرور لوحة التحكم">
          <TextInput
            value={content.adminPassword}
            onChange={(e) =>
              setContent((prev) => ({ ...prev, adminPassword: e.target.value }))
            }
          />
        </Field>
      </Card>

      <Card title="النسخ الاحتياطي والاستعادة">
        <div className="flex flex-wrap gap-3">
          <Btn variant="outline" onClick={exportData}>
            تصدير المحتوى (JSON)
          </Btn>
          <label className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-gold-400/25 px-4 py-2.5 text-sm font-bold text-gold-200 transition hover:bg-gold-400/10">
            استيراد محتوى
            <input
              type="file"
              accept="application/json"
              onChange={importData}
              className="hidden"
            />
          </label>
          <Btn variant="danger" onClick={reset}>
            <TrashIcon className="h-4 w-4" />
            إعادة الضبط الافتراضي
          </Btn>
        </div>
      </Card>
    </div>
  );
}
