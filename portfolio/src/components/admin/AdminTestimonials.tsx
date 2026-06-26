import { useSite } from "../../store/SiteContext";
import { useUI } from "../../store/UIContext";
import { PlusIcon, TrashIcon, StarIcon } from "../icons";
import { Btn } from "./AdminUI";

export default function AdminTestimonials() {
  const { content, setContent } = useSite();
  const { toast } = useUI();

  const update = (id: string, patch: Partial<(typeof content.testimonials)[0]>) =>
    setContent((prev) => ({
      ...prev,
      testimonials: prev.testimonials.map((t) =>
        t.id === id ? { ...t, ...patch } : t
      ),
    }));

  const add = () => {
    setContent((prev) => ({
      ...prev,
      testimonials: [
        ...prev.testimonials,
        {
          id: `t${Date.now()}`,
          name: "اسم العميل",
          role: "عميل",
          text: "رأي العميل هنا...",
          rating: 5,
        },
      ],
    }));
    toast("تمت إضافة رأي");
  };

  const remove = (id: string) =>
    setContent((prev) => ({
      ...prev,
      testimonials: prev.testimonials.filter((t) => t.id !== id),
    }));

  const inputCls =
    "w-full rounded-xl border border-gold-400/20 bg-ink-900/60 px-3 py-2 text-sm text-gold-100 outline-none focus:border-gold-400/60";

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold text-gold-100">
            آراء العملاء
          </h2>
          <p className="text-sm text-gold-100/55">إدارة شهادات وتقييمات العملاء</p>
        </div>
        <Btn onClick={add}>
          <PlusIcon className="h-4 w-4" />
          إضافة رأي
        </Btn>
      </div>

      <div className="grid gap-3">
        {content.testimonials.map((t) => (
          <div
            key={t.id}
            className="rounded-2xl border border-gold-400/15 bg-ink-800/50 p-4"
          >
            <div className="flex flex-wrap gap-2">
              <input
                value={t.name}
                onChange={(e) => update(t.id, { name: e.target.value })}
                className={`${inputCls} flex-1`}
                placeholder="الاسم"
              />
              <input
                value={t.role}
                onChange={(e) => update(t.id, { role: e.target.value })}
                className={`${inputCls} w-40`}
                placeholder="الصفة"
              />
              <div className="flex items-center gap-1 rounded-xl border border-gold-400/20 bg-ink-900/60 px-2">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    onClick={() => update(t.id, { rating: n })}
                    className="p-1"
                  >
                    <StarIcon
                      className={`h-4 w-4 ${
                        n <= t.rating ? "text-gold-400" : "text-gold-100/20"
                      }`}
                    />
                  </button>
                ))}
              </div>
              <button
                onClick={() => remove(t.id)}
                className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-red-400/70 hover:bg-red-500/10 hover:text-red-400"
              >
                <TrashIcon className="h-4 w-4" />
              </button>
            </div>
            <textarea
              value={t.text}
              onChange={(e) => update(t.id, { text: e.target.value })}
              rows={2}
              className={`${inputCls} mt-2 resize-none`}
              placeholder="نص الرأي"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
