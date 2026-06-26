import { useSite } from "../../store/SiteContext";
import { useUI } from "../../store/UIContext";
import { PlusIcon, TrashIcon } from "../icons";
import { Btn, Card, Field, ImageInput, TextInput, TextArea } from "./AdminUI";

export default function AdminAbout() {
  const { content, setContent } = useSite();
  const { toast } = useUI();
  const about = content.about;

  const set = (patch: Partial<typeof about>) =>
    setContent((prev) => ({ ...prev, about: { ...prev.about, ...patch } }));

  const setStat = (i: number, patch: Partial<(typeof about.stats)[0]>) =>
    setContent((prev) => ({
      ...prev,
      about: {
        ...prev.about,
        stats: prev.about.stats.map((s, idx) =>
          idx === i ? { ...s, ...patch } : s
        ),
      },
    }));

  const inputCls =
    "w-full rounded-xl border border-gold-400/20 bg-ink-900/60 px-3 py-2 text-sm text-gold-100 outline-none focus:border-gold-400/60";

  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-display text-2xl font-bold text-gold-100">
          قسم "من نحن"
        </h2>
        <p className="text-sm text-gold-100/55">
          عدّل القصة والإحصائيات والصورة التعريفية
        </p>
      </div>

      <Card title="الصورة">
        <ImageInput value={about.image} onChange={(v) => set({ image: v })} />
      </Card>

      <Card title="النص">
        <div className="space-y-4">
          <Field label="العنوان">
            <TextInput
              value={about.title}
              onChange={(e) => set({ title: e.target.value })}
            />
          </Field>
          <Field label="الوصف">
            <TextArea
              rows={5}
              value={about.description}
              onChange={(e) => set({ description: e.target.value })}
            />
          </Field>
        </div>
      </Card>

      <Card
        title="الإحصائيات"
        actions={
          <Btn
            variant="outline"
            onClick={() => {
              set({ stats: [...about.stats, { label: "عنوان", value: "0" }] });
              toast("تمت إضافة إحصائية");
            }}
          >
            <PlusIcon className="h-4 w-4" />
            إضافة
          </Btn>
        }
      >
        <div className="grid gap-3 sm:grid-cols-2">
          {about.stats.map((s, i) => (
            <div key={i} className="flex items-center gap-2">
              <input
                value={s.value}
                onChange={(e) => setStat(i, { value: e.target.value })}
                className={`${inputCls} w-20`}
                dir="ltr"
              />
              <input
                value={s.label}
                onChange={(e) => setStat(i, { label: e.target.value })}
                className={inputCls}
              />
              <button
                onClick={() =>
                  set({
                    stats: about.stats.filter((_, idx) => idx !== i),
                  })
                }
                className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-red-400/70 hover:bg-red-500/10 hover:text-red-400"
              >
                <TrashIcon className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
