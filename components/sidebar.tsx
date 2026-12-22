"use client";

/**
 * Sidebar Navigation
 *
 * Desktop: a narrow rail of icons, each with a label tooltip on hover/focus.
 * Mobile drawer: icon + label, since there is no hover there.
 */

import { useI18n } from "@/lib/i18n/provider";
import Link from "next/link";
import { usePathname } from "next/navigation";

// Line icons in one style: 24px grid, 1.6 stroke, round caps (paths from Lucide, ISC license).
const icons = {
  dashboard: <><rect x="3" y="3" width="7" height="9" rx="1.5" /><rect x="14" y="3" width="7" height="5" rx="1.5" /><rect x="14" y="12" width="7" height="9" rx="1.5" /><rect x="3" y="16" width="7" height="5" rx="1.5" /></>,
  overview: <><path d="M3 3v18h18" /><path d="m7 15 4-4 3 3 5-6" /></>,
  inbox: <><path d="M22 12h-6l-2 3h-4l-2-3H2" /><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" /></>,
  campaigns: <><path d="m3 11 18-5v12L3 14v-3z" /><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" /></>,
  logs: <><path d="M8 6h13" /><path d="M8 12h13" /><path d="M8 18h13" /><path d="M3 6h.01" /><path d="M3 12h.01" /><path d="M3 18h.01" /></>,
  settings: <><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" /><circle cx="12" cy="12" r="3" /></>,
  integrations: <><path d="m16 18 6-6-6-6" /><path d="m8 6-6 6 6 6" /></>,
  diagnostics: <path d="M22 12h-4l-3 9L9 3l-3 9H2" />,
};

const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: icons.dashboard },
  { label: "Overview", href: "/overview", icon: icons.overview },
  { label: "Inbox", href: "/inbox", icon: icons.inbox },
  { label: "Campaigns", href: "/campaigns", icon: icons.campaigns },
  { label: "DM Logs", href: "/logs", icon: icons.logs },
  { label: "Settings", href: "/settings", icon: icons.settings },
  { label: "API & MCP", href: "/integrations", icon: icons.integrations },
  { label: "Diagnostics", href: "/diagnostics", icon: icons.diagnostics },
] as const;

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  workspaceName: string;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const { t } = useI18n();
  const pathname = usePathname();

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`
          fixed top-0 left-0 z-50 h-dvh w-64 max-w-[85vw] shrink-0 bg-surface border-r border-border flex flex-col
          transition-transform duration-200 ease-out
          lg:h-full lg:w-[88px] lg:translate-x-0 lg:static lg:z-auto
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* Same reason as the top bar: the drawer is full height, so the
            wordmark would otherwise land under the status bar. */}
        <div
          className="flex items-center px-6 lg:px-0 lg:justify-center border-b border-border"
          style={{ height: "calc(4rem + env(safe-area-inset-top))", paddingTop: "env(safe-area-inset-top)" }}
        >
          <Link href="/dashboard" aria-label="ChatFoda" className="foda text-2xl lg:text-[15px]">
            <em>Chat</em><b>Foda</b>
          </Link>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1.5 overflow-y-auto lg:overflow-visible lg:flex lg:flex-col lg:items-center">
          {navItems.map((item) => {
            const isActive =
              pathname === item.href || pathname.startsWith(item.href + "/");
            const label = t(item.label);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                aria-label={label}
                aria-current={isActive ? "page" : undefined}
                className={`
                  group relative flex items-center gap-3 rounded-full px-4 py-2.5 lg:h-11 lg:w-11 lg:justify-center lg:p-0
                  ${isActive ? "bg-foreground text-surface-hover" : "text-muted hover:text-foreground hover:bg-surface-hover"}
                `}
              >
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0">
                  {item.icon}
                </svg>
                <span className="rotulo lg:hidden">{label}</span>
                {/* Desktop tooltip */}
                <span
                  aria-hidden="true"
                  className="rotulo pointer-events-none absolute left-full top-1/2 z-50 ml-3 hidden -translate-y-1/2 whitespace-nowrap rounded-full bg-foreground px-3 py-1.5 text-surface-hover opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 lg:block"
                >
                  {label}
                </span>
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
