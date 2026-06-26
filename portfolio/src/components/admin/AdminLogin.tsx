import { useState } from "react";
import { useSite } from "../../store/SiteContext";
import { useUI } from "../../store/UIContext";
import { LockIcon, ArrowLeftIcon } from "../icons";
import { Btn } from "./AdminUI";

export default function AdminLogin() {
  const { login } = useSite();
  const { toast, setView } = useUI();
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (login(password)) {
      toast("مرحبًا بك في لوحة التحكم");
    } else {
      setError(true);
      toast("كلمة المرور غير صحيحة", "error");
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-ink-900 px-4">
      <div className="pointer-events-none absolute -top-20 right-1/4 h-72 w-72 rounded-full bg-gold-500/15 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-1/4 h-72 w-72 rounded-full bg-gold-400/10 blur-3xl" />

      <div className="animate-scale-in relative w-full max-w-md">
        <button
          onClick={() => setView("site")}
          className="mb-6 inline-flex items-center gap-2 text-sm text-gold-200/70 transition hover:text-gold-200"
        >
          <ArrowLeftIcon className="h-4 w-4 rotate-180" />
          العودة إلى الموقع
        </button>

        <div className="rounded-3xl border border-gold-400/20 bg-ink-800/60 p-8 backdrop-blur">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-gold-400 to-gold-500 text-ink-900">
            <LockIcon className="h-8 w-8" />
          </div>
          <h1 className="mt-5 text-center font-display text-2xl font-bold text-gold-gradient">
            لوحة التحكم
          </h1>
          <p className="mt-1 text-center text-sm text-gold-100/55">
            أدخل كلمة المرور للوصول إلى أدوات التعديل
          </p>

          <form onSubmit={submit} className="mt-6 space-y-4">
            <input
              type="password"
              value={password}
              autoFocus
              onChange={(e) => {
                setPassword(e.target.value);
                setError(false);
              }}
              placeholder="كلمة المرور"
              className={`w-full rounded-xl border bg-ink-900/60 px-4 py-3.5 text-center text-sm text-gold-100 outline-none transition placeholder:text-gold-100/40 ${
                error
                  ? "border-red-500/60"
                  : "border-gold-400/20 focus:border-gold-400/60"
              }`}
            />
            <Btn type="submit" className="w-full py-3.5">
              دخول
            </Btn>
          </form>

          <div className="mt-5 rounded-xl border border-gold-400/15 bg-ink-900/40 p-3 text-center text-xs text-gold-100/50">
            كلمة المرور التجريبية:{" "}
            <span className="font-bold text-gold-300">admin123</span>
          </div>
        </div>
      </div>
    </div>
  );
}
