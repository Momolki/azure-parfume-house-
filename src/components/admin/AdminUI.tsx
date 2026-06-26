import { useRef, type ReactNode } from "react";

export function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold text-gold-200/80">
        {label}
      </span>
      {children}
      {hint && <span className="mt-1 block text-[11px] text-gold-100/40">{hint}</span>}
    </label>
  );
}

const inputCls =
  "w-full rounded-xl border border-gold-400/20 bg-ink-900/60 px-3.5 py-2.5 text-sm text-gold-100 outline-none transition placeholder:text-gold-100/40 focus:border-gold-400/60";

export function TextInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={`${inputCls} ${props.className ?? ""}`} />;
}

export function TextArea(
  props: React.TextareaHTMLAttributes<HTMLTextAreaElement>
) {
  return (
    <textarea
      {...props}
      className={`${inputCls} resize-none ${props.className ?? ""}`}
    />
  );
}

export function ImageInput({
  value,
  onChange,
  label = "الصورة",
}: {
  value: string;
  onChange: (v: string) => void;
  label?: string;
}) {
  const fileRef = useRef<HTMLInputElement>(null);

  const onFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => onChange(reader.result as string);
    reader.readAsDataURL(file);
  };

  return (
    <Field label={label} hint="ألصق رابط صورة أو ارفع صورة من جهازك">
      <div className="flex gap-3">
        <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-gold-400/20 bg-ink-900">
          {value ? (
            <img src={value} alt="" className="h-full w-full object-cover" />
          ) : (
            <div className="grid h-full w-full place-items-center text-gold-100/30">
              🖼️
            </div>
          )}
        </div>
        <div className="flex flex-1 flex-col gap-2">
          <TextInput
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="https://..."
            dir="ltr"
          />
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="rounded-lg border border-gold-400/25 px-3 py-1.5 text-xs font-medium text-gold-200 transition hover:bg-gold-400/10"
            >
              رفع صورة
            </button>
            {value && (
              <button
                type="button"
                onClick={() => onChange("")}
                className="rounded-lg px-3 py-1.5 text-xs font-medium text-red-400/80 transition hover:text-red-400"
              >
                إزالة
              </button>
            )}
          </div>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            onChange={onFile}
            className="hidden"
          />
        </div>
      </div>
    </Field>
  );
}

export function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className="flex items-center justify-between gap-3 rounded-xl border border-gold-400/20 bg-ink-900/60 px-3.5 py-2.5"
    >
      <span className="text-sm text-gold-100">{label}</span>
      <span
        className={`relative h-6 w-11 shrink-0 rounded-full transition ${
          checked ? "bg-gold-400" : "bg-ink-700"
        }`}
      >
        <span
          className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all ${
            checked ? "right-0.5" : "right-[22px]"
          }`}
        />
      </span>
    </button>
  );
}

export function Card({
  title,
  children,
  actions,
}: {
  title?: string;
  children: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-gold-400/15 bg-ink-800/50 p-5 sm:p-6">
      {(title || actions) && (
        <div className="mb-4 flex items-center justify-between gap-3">
          {title && (
            <h3 className="font-display text-lg font-bold text-gold-100">
              {title}
            </h3>
          )}
          {actions}
        </div>
      )}
      {children}
    </div>
  );
}

export function Btn({
  children,
  variant = "primary",
  className = "",
  ...props
}: {
  children: ReactNode;
  variant?: "primary" | "ghost" | "danger" | "outline";
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const variants = {
    primary:
      "bg-gradient-to-l from-gold-400 to-gold-500 text-ink-900 hover:shadow-lg hover:shadow-gold-500/30",
    ghost: "text-gold-200/80 hover:bg-gold-400/10",
    outline: "border border-gold-400/25 text-gold-200 hover:bg-gold-400/10",
    danger: "bg-red-500/90 text-white hover:bg-red-500",
  };
  return (
    <button
      {...props}
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition disabled:opacity-50 ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
}
