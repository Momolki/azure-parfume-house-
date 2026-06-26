import { useSite } from "../../store/SiteContext";
import { useUI } from "../../store/UIContext";
import { Card, Field, ImageInput, TextInput, TextArea } from "./AdminUI";

export default function AdminHero() {
  const { content, setContent } = useSite();
  const { toast } = useUI();
  const hero = content.hero;

  const set = (patch: Partial<typeof hero>) => {
    setContent((prev) => ({ ...prev, hero: { ...prev.hero, ...patch } }));
    toast("تم الحفظ تلقائيًا", "info");
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-display text-2xl font-bold text-gold-100">
          القسم الرئيسي (Hero)
        </h2>
        <p className="text-sm text-gold-100/55">
          عدّل النصوص والصورة الظاهرة في أعلى الصفحة الرئيسية
        </p>
      </div>

      <Card title="صورة الخلفية">
        <ImageInput
          value={hero.image}
          onChange={(v) => set({ image: v })}
          label="صورة الخلفية"
        />
      </Card>

      <Card title="النصوص">
        <div className="space-y-4">
          <Field label="الشارة العلوية">
            <TextInput
              value={hero.badge}
              onChange={(e) => set({ badge: e.target.value })}
            />
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="العنوان الرئيسي">
              <TextInput
                value={hero.title}
                onChange={(e) => set({ title: e.target.value })}
              />
            </Field>
            <Field label="العنوان الفرعي">
              <TextInput
                value={hero.subtitle}
                onChange={(e) => set({ subtitle: e.target.value })}
              />
            </Field>
          </div>
          <Field label="الوصف">
            <TextArea
              rows={3}
              value={hero.description}
              onChange={(e) => set({ description: e.target.value })}
            />
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="زر رئيسي">
              <TextInput
                value={hero.ctaPrimary}
                onChange={(e) => set({ ctaPrimary: e.target.value })}
              />
            </Field>
            <Field label="زر ثانوي">
              <TextInput
                value={hero.ctaSecondary}
                onChange={(e) => set({ ctaSecondary: e.target.value })}
              />
            </Field>
          </div>
        </div>
      </Card>
    </div>
  );
}
