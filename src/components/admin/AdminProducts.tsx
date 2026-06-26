import { useState } from "react";
import type { Product } from "../../types";
import { useSite } from "../../store/SiteContext";
import { useUI } from "../../store/UIContext";
import { CloseIcon, EditIcon, PlusIcon, StarIcon, TrashIcon } from "../icons";
import { Btn, Field, ImageInput, TextInput, TextArea, Toggle } from "./AdminUI";
import { GENDERS, genderOf, genderIcon, genderLabel } from "../../data/genderConfig";

const emptyProduct = (categories: string[]): Product => ({
  id: `p${Date.now()}`,
  name: "",
  brand: "Azure Parfums House",
  description: "",
  price: 0,
  oldPrice: undefined,
  image: "",
  category: categories[0] ?? "",
  gender: "unisex",
  rating: 5,
  volume: "100 مل",
  featured: false,
  notes: [],
  inStock: true,
});

export default function AdminProducts() {
  const { content, setContent, money } = useSite();
  const { toast } = useUI();
  const [editing, setEditing] = useState<Product | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [notesText, setNotesText] = useState("");

  const openNew = () => {
    setEditing(emptyProduct(content.categories.map((c) => c.name)));
    setNotesText("");
    setIsNew(true);
  };

  const openEdit = (p: Product) => {
    setEditing({ ...p });
    setNotesText(p.notes.join("، "));
    setIsNew(false);
  };

  const save = () => {
    if (!editing) return;
    if (!editing.name.trim()) {
      toast("يرجى إدخال اسم العطر", "error");
      return;
    }
    const finalProduct: Product = {
      ...editing,
      notes: notesText
        .split(/[،,]/)
        .map((n) => n.trim())
        .filter(Boolean),
    };
    setContent((prev) => ({
      ...prev,
      products: isNew
        ? [finalProduct, ...prev.products]
        : prev.products.map((p) => (p.id === finalProduct.id ? finalProduct : p)),
    }));
    toast(isNew ? "تمت إضافة العطر بنجاح" : "تم تحديث العطر بنجاح");
    setEditing(null);
  };

  const remove = (id: string) => {
    if (!confirm("هل أنت متأكد من حذف هذا العطر؟")) return;
    setContent((prev) => ({
      ...prev,
      products: prev.products.filter((p) => p.id !== id),
    }));
    toast("تم حذف العطر", "info");
  };

  const set = (patch: Partial<Product>) =>
    setEditing((p) => (p ? { ...p, ...patch } : p));

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold text-gold-100">
            إدارة العطور
          </h2>
          <p className="text-sm text-gold-100/55">
            {content.products.length} عطر في المجموعة
          </p>
        </div>
        <Btn onClick={openNew}>
          <PlusIcon className="h-4 w-4" />
          إضافة عطر
        </Btn>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {content.products.map((p) => (
          <div
            key={p.id}
            className="flex gap-3 rounded-2xl border border-gold-400/15 bg-ink-800/50 p-3"
          >
            <img
              src={p.image}
              alt={p.name}
              className="h-20 w-20 shrink-0 rounded-xl object-cover"
            />
            <div className="flex min-w-0 flex-1 flex-col">
              <div className="flex items-start justify-between gap-2">
                <h4 className="truncate font-display font-bold text-gold-100">
                  {p.name}
                </h4>
                <div className="flex gap-1">
                  <button
                    onClick={() => openEdit(p)}
                    className="grid h-7 w-7 place-items-center rounded-lg text-gold-200 transition hover:bg-gold-400/10"
                  >
                    <EditIcon className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => remove(p.id)}
                    className="grid h-7 w-7 place-items-center rounded-lg text-red-400/70 transition hover:bg-red-500/10 hover:text-red-400"
                  >
                    <TrashIcon className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-1.5 text-xs text-gold-100/50">
                <span>{p.category}</span>
                <span className="flex items-center gap-0.5 text-gold-300">
                  <StarIcon className="h-3 w-3" />
                  {p.rating}
                </span>
                <span className="rounded-full bg-gold-400/15 px-2 py-0.5 text-[10px] font-bold text-gold-300">
                  {genderIcon(p.gender)} {genderLabel(p.gender)}
                </span>
              </div>
              <div className="mt-auto flex items-center justify-between pt-1">
                <span className="font-display font-bold text-gold-300">
                  {money(p.price)}
                </span>
                <div className="flex gap-1">
                  {p.featured && (
                    <span className="rounded-full bg-gold-400/15 px-2 py-0.5 text-[10px] text-gold-300">
                      مميّز
                    </span>
                  )}
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] ${
                      p.inStock
                        ? "bg-green-500/15 text-green-400"
                        : "bg-red-500/15 text-red-400"
                    }`}
                  >
                    {p.inStock ? "متوفر" : "نافد"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Editor modal */}
      {editing && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center p-4">
          <div
            className="animate-fade-in absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => setEditing(null)}
          />
          <div className="animate-scale-in hide-scrollbar relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-gold-400/20 bg-ink-900 p-6 sm:p-8">
            <div className="mb-5 flex items-center justify-between">
              <h3 className="font-display text-xl font-bold text-gold-100">
                {isNew ? "إضافة عطر جديد" : "تعديل العطر"}
              </h3>
              <button
                onClick={() => setEditing(null)}
                className="grid h-9 w-9 place-items-center rounded-full text-gold-200 hover:bg-gold-400/10"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4">
              <ImageInput
                value={editing.image}
                onChange={(v) => set({ image: v })}
              />
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="اسم العطر">
                  <TextInput
                    value={editing.name}
                    onChange={(e) => set({ name: e.target.value })}
                    placeholder="مثال: ميساء الذهبية"
                  />
                </Field>
                <Field label="العلامة التجارية">
                  <TextInput
                    value={editing.brand}
                    onChange={(e) => set({ brand: e.target.value })}
                  />
                </Field>
              </div>

              <Field label="الوصف">
                <TextArea
                  rows={2}
                  value={editing.description}
                  onChange={(e) => set({ description: e.target.value })}
                  placeholder="وصف موجز للعطر ونفحاته..."
                />
              </Field>

              <div className="grid gap-4 sm:grid-cols-3">
                <Field label={`السعر (${content.currency.code})`}>
                  <TextInput
                    type="number"
                    value={editing.price}
                    onChange={(e) => set({ price: Number(e.target.value) })}
                  />
                </Field>
                <Field label="السعر قبل الخصم" hint="اتركه فارغًا إن لم يوجد">
                  <TextInput
                    type="number"
                    value={editing.oldPrice ?? ""}
                    onChange={(e) =>
                      set({
                        oldPrice: e.target.value
                          ? Number(e.target.value)
                          : undefined,
                      })
                    }
                  />
                </Field>
                <Field label="الحجم">
                  <TextInput
                    value={editing.volume}
                    onChange={(e) => set({ volume: e.target.value })}
                  />
                </Field>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="الفئة">
                  <select
                    value={editing.category}
                    onChange={(e) => set({ category: e.target.value })}
                    className="w-full rounded-xl border border-gold-400/20 bg-ink-900/60 px-3.5 py-2.5 text-sm text-gold-100 outline-none focus:border-gold-400/60"
                  >
                    {content.categories.map((c) => (
                      <option key={c.id} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label="التقييم (1-5)">
                  <TextInput
                    type="number"
                    min={1}
                    max={5}
                    value={editing.rating}
                    onChange={(e) =>
                      set({
                        rating: Math.max(
                          1,
                          Math.min(5, Number(e.target.value))
                        ),
                      })
                    }
                  />
                </Field>
              </div>

              <Field label="جهة العطر (رجال / نساء)">
                <div className="grid grid-cols-3 gap-2">
                  {GENDERS.map((g) => (
                    <button
                      key={g.key}
                      type="button"
                      onClick={() => set({ gender: g.key })}
                      className={`flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-bold transition ${
                        genderOf(editing.gender) === g.key
                          ? "border-gold-400 bg-gold-400/15 text-gold-100"
                          : "border-gold-400/20 text-gold-100/60 hover:bg-gold-400/5"
                      }`}
                    >
                      <span className="text-base">{g.icon}</span>
                      {g.label}
                    </button>
                  ))}
                </div>
              </Field>

              <Field label="النفحات العطرية" hint="افصل بينها بفاصلة">
                <TextInput
                  value={notesText}
                  onChange={(e) => setNotesText(e.target.value)}
                  placeholder="عود كمبودي، ورد طائفي، مسك"
                />
              </Field>

              <div className="grid gap-3 sm:grid-cols-2">
                <Toggle
                  label="عطر مميّز (يظهر في المقدمة)"
                  checked={editing.featured}
                  onChange={(v) => set({ featured: v })}
                />
                <Toggle
                  label="متوفر في المخزون"
                  checked={editing.inStock}
                  onChange={(v) => set({ inStock: v })}
                />
              </div>

              <div className="flex gap-3 pt-2">
                <Btn onClick={save} className="flex-1">
                  حفظ العطر
                </Btn>
                <Btn variant="outline" onClick={() => setEditing(null)}>
                  إلغاء
                </Btn>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
