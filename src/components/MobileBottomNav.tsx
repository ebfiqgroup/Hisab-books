import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowLeftRight, Home, Menu, TrendingDown, Wallet } from "lucide-react";
import { useLanguage, type TKey } from "@/hooks/useLanguage";

const items: { to: string; key: TKey; icon: typeof Home }[] = [
  { to: "/app", key: "nav.dashboard", icon: Home },
  { to: "/income", key: "nav.income", icon: Wallet },
  { to: "/expense", key: "nav.expense", icon: TrendingDown },
  { to: "/transactions", key: "nav.transactions", icon: ArrowLeftRight },
];

export function MobileBottomNav({ onMore }: { onMore: () => void }) {
  const path = useRouterState({ select: (state) => state.location.pathname });
  const { t } = useLanguage();
  const moreActive = !items.some((item) => item.to === path);

  return (
    <nav
      aria-label={t("প্রধান নেভিগেশন", "Primary navigation")}
      className="mobile-bottom-nav fixed inset-x-0 bottom-0 z-40 border-t bg-card/95 px-1.5 backdrop-blur-xl lg:hidden"
      style={{
        borderColor: "var(--brand-line)",
        paddingBottom: "max(0.375rem, env(safe-area-inset-bottom))",
        boxShadow: "0 -8px 30px -18px color-mix(in oklab, var(--brand-emerald-900) 35%, transparent)",
      }}
    >
      <div className="mx-auto grid h-16 max-w-lg grid-cols-5 items-stretch">
        {items.map((item) => {
          const active = path === item.to;
          const Icon = item.icon;
          return (
            <Link
              key={item.to}
              to={item.to}
              aria-current={active ? "page" : undefined}
              className="flex min-h-11 min-w-0 flex-col items-center justify-center gap-0.5 rounded-xl px-1 text-[11px] font-medium active:scale-95"
              style={{ color: active ? "var(--brand-emerald-700)" : "var(--brand-ink-soft)" }}
            >
              <span
                className="flex h-8 w-11 items-center justify-center rounded-full"
                style={{
                  background: active
                    ? "color-mix(in oklab, var(--brand-emerald-500) 14%, transparent)"
                    : "transparent",
                }}
              >
                <Icon className="h-5 w-5" strokeWidth={active ? 2.4 : 1.9} />
              </span>
              <span className="max-w-full truncate leading-none">{t(item.key)}</span>
            </Link>
          );
        })}
        <button
          type="button"
          onClick={onMore}
          aria-label={t("সব মেনু খুলুন", "Open all menus")}
          className="flex min-h-11 min-w-0 flex-col items-center justify-center gap-0.5 rounded-xl px-1 text-[11px] font-medium active:scale-95"
          style={{ color: moreActive ? "var(--brand-emerald-700)" : "var(--brand-ink-soft)" }}
        >
          <span
            className="flex h-8 w-11 items-center justify-center rounded-full"
            style={{
              background: moreActive
                ? "color-mix(in oklab, var(--brand-emerald-500) 14%, transparent)"
                : "transparent",
            }}
          >
            <Menu className="h-5 w-5" strokeWidth={moreActive ? 2.4 : 1.9} />
          </span>
          <span className="leading-none">{t("আরও", "More")}</span>
        </button>
      </div>
    </nav>
  );
}
