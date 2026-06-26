import { useSite } from "../../store/SiteContext";
import { useUI } from "../../store/UIContext";
import { Card, Field, TextInput, TextArea } from "./AdminUI";

export default function AdminContact() {
  const { content, setContent } = useSite();
  const { toast } = useUI();
  const contact = content.contact;

  const set = (patch: Partial<typeof contact>) => {
    setContent((prev) => ({
      ...prev,
      contact: { ...prev.contact, ...patch },
    }));
    toast("تم الحفظ تلقائيًا", "info");
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-display text-2xl font-bold text-gold-100">
          معلومات التواصل
        </h2>
        <p className="text-sm text-gold-100/55">
          عدّل بيانات الاتصال الظاهرة في قسم "تواصل معنا" والتذييل
        </p>
      </div>

      <Card title="النصوص">
        <div className="space-y-4">
          <Field label="العنوان">
            <TextInput
              value={contact.title}
              onChange={(e) => set({ title: e.target.value })}
            />
          </Field>
          <Field label="الوصف">
            <TextArea
              rows={2}
              value={contact.description}
              onChange={(e) => set({ description: e.target.value })}
            />
          </Field>
        </div>
      </Card>

      <Card title="بيانات الاتصال">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="رقم الهاتف">
            <TextInput
              dir="ltr"
              value={contact.phone}
              onChange={(e) => set({ phone: e.target.value })}
            />
          </Field>
          <Field label="البريد الإلكتروني">
            <TextInput
              dir="ltr"
              value={contact.email}
              onChange={(e) => set({ email: e.target.value })}
            />
          </Field>
          <Field label="رقم واتساب" hint="بالصيغة الدولية بدون + أو مسافات">
            <TextInput
              dir="ltr"
              value={contact.whatsapp}
              onChange={(e) => set({ whatsapp: e.target.value })}
            />
          </Field>
          <Field label="حساب إنستغرام" hint="ألصق الرابط الكامل أو اسم المستخدم">
            <TextInput
              dir="ltr"
              value={contact.instagram}
              onChange={(e) => set({ instagram: e.target.value })}
            />
          </Field>
          <Field label="ساعات العمل">
            <TextInput
              value={contact.hours}
              onChange={(e) => set({ hours: e.target.value })}
            />
          </Field>
          <Field label="العنوان">
            <TextInput
              value={contact.address}
              onChange={(e) => set({ address: e.target.value })}
            />
          </Field>
        </div>
      </Card>
    </div>
  );
}
