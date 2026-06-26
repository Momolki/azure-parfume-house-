import { useSite } from "../../store/SiteContext";
import { useUI } from "../../store/UIContext";
import { PlusIcon, TrashIcon } from "../icons";
import { Btn } from "./AdminUI";

export default function AdminFeatures() {
  const { content, setContent } = useSite();
  const { toast } = useUI();

  const update = (id: string, patch: Partial<(typeof content.features)[0]>) =>
    setContent((prev) => ({
      ...prev,
      features: prev.features.map((f) => (f.id === id ? { ...f, ...patch } : f)),
    }));

  const add = () => {
    setContent((prev) => ({
      ...prev,
      features: [
        ...prev.features,
        {
          id: `f${Date.now()}`,
          icon: "✨",
          title: "ميزة جديدة",
          description: "وصف الميزة",
        },
      ],
    }));
    toast("تمت إضافة ميزة");
  };

  const remove = (id: string) =>
    setContent((prev) => ({
      ...prev,
      features: prev.features.filter((f) => f.id !== id),
    }));

  const inputCls =
    "w-full rounded-xl border border-gold-400/20 bg-ink-900/60 px-3 py-2 text-sm text-gold-100 outline-none focus:border-gold-400/60";

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold text-gold-100">
            إدارة المميزات
          </h2>
          <p className="text-sm text-gold-100/55">
            المميزات الظاهرة تحت القسم الرئيسي
          </p>
        </div>
        <Btn onClick={add}>
          <PlusIcon className="h-4 w-4" />
          إضافة ميزة
        </Btn>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {content.features.map((f) => (
          <div
            key={f.id}
            className="flex items-start gap-3 rounded-2xl border border-gold-400/15 bg-ink-800/50 p-4"
          >
            <input
              value={f.icon}
              onChange={(e) => update(f.id, { icon: e.target.value })}
              className="h-12 w-12 shrink-0 rounded-xl border border-gold-400/20 bg-ink-900/60 text-center text-2xl outline-none focus:border-gold-400/60"
            />
            <div className="flex-1 space-y-2">
              <input
                value={f.title}
                onChange={(e) => update(f.id, { title: e.target.value })}
                className={inputCls}
              />
              <input
                value={f.description}
                onChange={(e) => update(f.id, { description: e.target.value })}
                className={inputCls}
              />
            </div>
            <button
              onClick={() => remove(f.id)}
              className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-red-400/70 transition hover:bg-red-500/10 hover:text-red-400"
            >
              <TrashIcon className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
