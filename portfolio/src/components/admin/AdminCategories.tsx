import { useSite } from "../../store/SiteContext";
import { useUI } from "../../store/UIContext";
import { PlusIcon, TrashIcon } from "../icons";
import { Btn } from "./AdminUI";

export default function AdminCategories() {
  const { content, setContent } = useSite();
  const { toast } = useUI();

  const update = (id: string, patch: Partial<(typeof content.categories)[0]>) =>
    setContent((prev) => ({
      ...prev,
      categories: prev.categories.map((c) =>
        c.id === id ? { ...c, ...patch } : c
      ),
    }));

  const add = () => {
    setContent((prev) => ({
      ...prev,
      categories: [
        ...prev.categories,
        {
          id: `c${Date.now()}`,
          name: "فئة جديدة",
          description: "وصف الفئة",
          icon: "🌸",
        },
      ],
    }));
    toast("تمت إضافة فئة جديدة");
  };

  const remove = (id: string) => {
    setContent((prev) => ({
      ...prev,
      categories: prev.categories.filter((c) => c.id !== id),
    }));
    toast("تم حذف الفئة", "info");
  };

  const inputCls =
    "w-full rounded-xl border border-gold-400/20 bg-ink-900/60 px-3 py-2 text-sm text-gold-100 outline-none focus:border-gold-400/60";

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold text-gold-100">
            إدارة الفئات
          </h2>
          <p className="text-sm text-gold-100/55">
            التعديل مباشر وتلقائي — التغييرات تظهر فورًا في الموقع
          </p>
        </div>
        <Btn onClick={add}>
          <PlusIcon className="h-4 w-4" />
          إضافة فئة
        </Btn>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {content.categories.map((c) => (
          <div
            key={c.id}
            className="flex items-start gap-3 rounded-2xl border border-gold-400/15 bg-ink-800/50 p-4"
          >
            <input
              value={c.icon}
              onChange={(e) => update(c.id, { icon: e.target.value })}
              className="h-12 w-12 shrink-0 rounded-xl border border-gold-400/20 bg-ink-900/60 text-center text-2xl outline-none focus:border-gold-400/60"
            />
            <div className="flex-1 space-y-2">
              <input
                value={c.name}
                onChange={(e) => update(c.id, { name: e.target.value })}
                className={inputCls}
                placeholder="اسم الفئة"
              />
              <input
                value={c.description}
                onChange={(e) => update(c.id, { description: e.target.value })}
                className={inputCls}
                placeholder="وصف الفئة"
              />
            </div>
            <button
              onClick={() => remove(c.id)}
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
