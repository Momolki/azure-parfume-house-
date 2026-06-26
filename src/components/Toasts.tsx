import { useUI } from "../store/UIContext";
import { CheckIcon, CloseIcon } from "./icons";

export default function Toasts() {
  const { toasts, dismissToast } = useUI();

  return (
    <div className="pointer-events-none fixed bottom-6 right-1/2 z-[100] flex translate-x-1/2 flex-col items-center gap-2 sm:right-6 sm:translate-x-0">
      {toasts.map((t) => (
        <div
          key={t.id}
          onClick={() => dismissToast(t.id)}
          className="animate-fade-up pointer-events-auto flex cursor-pointer items-center gap-3 rounded-full border border-gold-400/25 bg-ink-800/95 px-5 py-3 shadow-2xl backdrop-blur transition hover:border-gold-400/50"
        >
          <span
            className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-xs ${
              t.type === "error"
                ? "bg-red-500/20 text-red-400"
                : t.type === "info"
                  ? "bg-blue-500/20 text-blue-400"
                  : "bg-green-500/20 text-green-400"
            }`}
          >
            {t.type === "error" ? (
              <CloseIcon className="h-3.5 w-3.5" />
            ) : (
              <CheckIcon className="h-3.5 w-3.5" />
            )}
          </span>
          <span className="text-sm font-medium text-gold-100">{t.message}</span>
        </div>
      ))}
    </div>
  );
}
