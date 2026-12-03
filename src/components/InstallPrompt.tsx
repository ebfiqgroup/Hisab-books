import { useEffect, useState } from "react";
import { Download, X } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import { setDeferredPrompt, promptInstall } from "@/lib/pwa-install";

const DISMISS_KEY = "amar-hishab-install-dismissed";

export function InstallPrompt() {
  const { t } = useLanguage();
  const [hidden, setHidden] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [formFocus, setFormFocus] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (localStorage.getItem(DISMISS_KEY)) { setHidden(true); return; }
    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      // @ts-expect-error iOS
      window.navigator.standalone === true;
    if (standalone) { setHidden(true); return; }

    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as any);
    };
    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  useEffect(() => {
    const update = () => setDialogOpen(Boolean(
      document.querySelector('[role="dialog"], [role="alertdialog"], .fixed.inset-0.z-50'),
    ));
    update();
    const observer = new MutationObserver(update);
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const isFormField = (target: EventTarget | null) =>
      target instanceof Element && Boolean(target.closest('input, textarea, select, [contenteditable="true"]'));
    const onFocusIn = (event: FocusEvent) => {
      if (!isFormField(event.target)) return;
      if (timer) clearTimeout(timer);
      setFormFocus(true);
    };
    const onFocusOut = () => {
      if (timer) clearTimeout(timer);
      // Keep the prompt hidden long enough for the adjacent Save/Send click.
      timer = setTimeout(() => setFormFocus(false), 250);
    };
    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("focusout", onFocusOut);
    return () => {
      if (timer) clearTimeout(timer);
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("focusout", onFocusOut);
    };
  }, []);

  const install = async () => {
    await promptInstall();
    setHidden(true);
  };

  const dismiss = () => {
    localStorage.setItem(DISMISS_KEY, "1");
    setHidden(true);
  };

  if (hidden || dialogOpen || formFocus) return null;


  return (
    <div className="fixed bottom-[calc(5.25rem+env(safe-area-inset-bottom))] lg:bottom-4 left-3 right-3 sm:left-auto sm:right-4 sm:bottom-4 sm:max-w-sm z-40 bg-white rounded-xl shadow-2xl border border-slate-200 p-2 pl-3 flex items-center gap-2">
      <div className="hidden sm:flex w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 text-white items-center justify-center">
        <Download className="w-5 h-5" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-sm font-semibold text-slate-800 truncate">
          {t("অ্যাপ ইনস্টল করুন", "Install the app")}
        </div>
        <div className="hidden sm:block text-xs text-slate-500">
          {t("অফলাইনেও কাজ করবে", "Works offline too")}
        </div>
      </div>
      <button onClick={install} className="min-h-11 px-4 rounded-lg bg-indigo-600 text-white text-xs font-semibold">
        {t("ইনস্টল", "Install")}
      </button>
      <button onClick={dismiss} aria-label={t("বন্ধ করুন", "Close")} className="h-11 w-11 flex items-center justify-center text-slate-400 hover:text-slate-600">
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}