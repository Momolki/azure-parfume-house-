import { useRef } from "react";
import { useUI } from "../store/UIContext";

/**
 * يتيح فتح لوحة التحكم بعد الضغط على العنصر عددًا محددًا من المرات.
 * يعيد دالة تُرجع true عند الوصول إلى العتبة (فتح اللوحة).
 */
export function useSecretAdmin(threshold = 10, windowMs = 1500) {
  const { toast } = useUI();
  const clicks = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  return function trigger(): boolean {
    clicks.current += 1;
    if (timer.current) clearTimeout(timer.current);

    if (clicks.current >= threshold) {
      clicks.current = 0;
      window.location.hash = "#admin";
      toast("🔓 تم فتح لوحة التحكم", "success");
      return true;
    }

    // إعادة الضبط إذا توقّف المستخدم عن النقر
    timer.current = setTimeout(() => {
      clicks.current = 0;
    }, windowMs);
    return false;
  };
}
