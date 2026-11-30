import { useEffect, useRef, useState, type ReactNode } from "react";
import { Icon } from "./Icon";
import { VernacularExplainerModal } from "./VernacularExplainerModal";

function BrandMark() {
  return (
    <svg
      className="brand-mark"
      viewBox="0 0 40 40"
      role="img"
      aria-labelledby="brand-title"
    >
      <title id="brand-title">Zubaan</title>
      <defs>
        <linearGradient id="brand-gradient" x1="4" y1="4" x2="36" y2="36">
          <stop stopColor="#a5efc6" />
          <stop offset="1" stopColor="#75b8da" />
        </linearGradient>
      </defs>
      <rect
        x="1"
        y="1"
        width="38"
        height="38"
        rx="14"
        fill="url(#brand-gradient)"
      />
      <path
        d="M12 13.5h16L12 26.5h16"
        fill="none"
        stroke="#10372b"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="29.5" cy="10" r="2" fill="#10372b" />
    </svg>
  );
}

const navItems = [
  { label: "Overview", href: "/app", icon: "grid" },
  { label: "New agreement", href: "/app/new", icon: "file-plus" },
  { label: "My agreements", href: "/app/records", icon: "folder" },
  { label: "Voice studio", href: "/app/voice", icon: "audio" },
  { label: "Settings", href: "/app/settings", icon: "settings" },
] as const;

function isCurrentRoute(path: string, href: string) {
  if (href === "/app") return path === "/app";
  if (href === "/app/records") return path.startsWith("/app/records");
  return path === href || path.startsWith(`${href}/`);
}

export function AppShell({ children }: { children: ReactNode }) {
  const path = window.location.pathname.replace(/\/$/, "") || "/";
  const isMarketing = path === "/";
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    const saved = localStorage.getItem("zubaan-theme");
    return saved === "light" || saved === "dark"
      ? saved
      : matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
  });
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [glossaryOpen, setGlossaryOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const drawerTriggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    localStorage.setItem("zubaan-theme", theme);
  }, [theme]);

  useEffect(() => {
    if (!drawerOpen) return;
    const previous = document.activeElement as HTMLElement | null;
    const focusable = () =>
      drawerRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ) ?? [];
    focusable()[0]?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDrawerOpen(false);
        return;
      }
      if (event.key !== "Tab") return;
      const items = [...focusable()];
      const first = items[0];
      const last = items.at(-1);
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      previous?.focus();
    };
  }, [drawerOpen]);

  const toggleTheme = () =>
    setTheme((value) => (value === "dark" ? "light" : "dark"));
  const mobileMenu = (
    <div
      className="mobile-drawer-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) setDrawerOpen(false);
      }}
    >
      <div
        aria-label={isMarketing ? "Site menu" : "More navigation"}
        aria-modal="true"
        className="mobile-drawer"
        ref={drawerRef}
        role="dialog"
      >
        <div className="mobile-drawer-heading">
          <strong>{isMarketing ? "Explore Zubaan" : "More"}</strong>
          <button
            aria-label="Close menu"
            className="icon-button"
            onClick={() => setDrawerOpen(false)}
            type="button"
          >
            <Icon name="x" />
          </button>
        </div>
        {isMarketing ? (
          <nav aria-label="Mobile site navigation" className="drawer-links">
            <a href="#experience" onClick={() => setDrawerOpen(false)}>
              <Icon name="grid" />
              How it works
            </a>
            <a href="#trust" onClick={() => setDrawerOpen(false)}>
              <Icon name="shield" />
              Trust and privacy
            </a>
            <a href="#faq" onClick={() => setDrawerOpen(false)}>
              <Icon name="help" />
              Questions
            </a>
            <a href="/pitch" onClick={() => setDrawerOpen(false)}>
              <Icon name="presentation" /> Pitch deck
            </a>
            <a href="/help" onClick={() => setDrawerOpen(false)}>
              <Icon name="help" /> Product guide
            </a>
            <a href="/app/new?demo=1" onClick={() => setDrawerOpen(false)}>
              <Icon name="audio" /> Try the fictional demo
            </a>
            <a href="/app/new" onClick={() => setDrawerOpen(false)}>
              <Icon name="file-plus" /> Start a conversation
            </a>
            <button
              className="drawer-action-btn secondary"
              onClick={() => {
                setDrawerOpen(false);
                setGlossaryOpen(true);
              }}
              type="button"
            >
              <Icon name="book" /> Vernacular terms
            </button>
          </nav>
        ) : (
          <nav aria-label="More app navigation" className="drawer-links">
            <a href="/app/settings">
              <Icon name="settings" /> Settings
            </a>
            <a href="/app/voice">
              <Icon name="audio" /> Voice studio
            </a>
            <a href="/app/settings/voice">
              <Icon name="mic" /> Voice diagnostics
            </a>
            <a href="/help">
              <Icon name="help" /> Help and limits
            </a>
            <a href="/pitch">
              <Icon name="presentation" /> Pitch deck
            </a>
            <button
              className="drawer-action-btn secondary"
              onClick={() => {
                setDrawerOpen(false);
                setGlossaryOpen(true);
              }}
              type="button"
            >
              <Icon name="book" /> Vernacular terms
            </button>
          </nav>
        )}
        <button
          className="secondary drawer-theme"
          onClick={toggleTheme}
          type="button"
        >
          <Icon name={theme === "dark" ? "sun" : "moon"} />
          Switch to {theme === "dark" ? "light" : "dark"} theme
        </button>
      </div>
    </div>
  );

  return (
    <div
      className={
        isMarketing
          ? "site-frame marketing-frame"
          : "site-frame application-frame"
      }
    >
      <a className="skip" href="#main">
        Skip to main content
      </a>
      <header className="site-header">
        <div className="header-inner">
          <a aria-label="Zubaan home" className="wordmark" href="/">
            <BrandMark />
            <span>Zubaan</span>
          </a>

          {isMarketing && (
            <nav aria-label="Main navigation" className="marketing-nav">
              <a href="#experience">How it works</a>
              <a href="#trust">Trust</a>
              <a href="#faq">FAQ</a>
              <a href="/pitch">
                <Icon name="presentation" size={16} /> Pitch deck
              </a>
            </nav>
          )}

          <div className="header-actions actions">
            <button
              aria-label="Open Hindi and English glossary"
              className="icon-button header-icon-action glossary-header-btn"
              onClick={() => setGlossaryOpen(true)}
              type="button"
              title="Hindi and English glossary"
            >
              <Icon name="book" size={19} />
            </button>
            {!isMarketing && (
              <span className="guest-state">
                <Icon name="shield" size={16} /> Guest · on this device
              </span>
            )}
            <button
              aria-label={
                theme === "dark"
                  ? "Switch to light theme"
                  : "Switch to dark theme"
              }
              className="theme-toggle secondary"
              onClick={toggleTheme}
              type="button"
              title={
                theme === "dark"
                  ? "Switch to light theme"
                  : "Switch to dark theme"
              }
            >
              <Icon name={theme === "dark" ? "sun" : "moon"} size={17} />
              <span>{theme === "dark" ? "Light" : "Dark"}</span>
            </button>
            {isMarketing ? (
              <>
                <a className="header-demo" href="/app/new?demo=1">
                  Try the demo
                </a>
                <a className="header-cta" href="/app/new">
                  Start a conversation <Icon name="arrow-right" size={17} />
                </a>
                <button
                  aria-expanded={drawerOpen}
                  aria-label="Open site menu"
                  className="icon-button mobile-menu-trigger"
                  onClick={() => setDrawerOpen(true)}
                  ref={drawerTriggerRef}
                  type="button"
                >
                  <Icon name={drawerOpen ? "x" : "menu"} />
                </button>
              </>
            ) : (
              <a className="header-cta header-new" href="/app/new">
                <Icon name="file-plus" size={17} /> New agreement
              </a>
            )}
          </div>
        </div>
      </header>

      {isMarketing ? (
        <main className="marketing-main" id="main">
          {children}
        </main>
      ) : (
        <div
          className={
            sidebarCollapsed ? "app-layout sidebar-collapsed" : "app-layout"
          }
        >
          <aside aria-label="Application navigation" className="app-sidebar">
            <div className="sidebar-section-label">Workspace</div>
            <nav className="sidebar-links">
              {navItems.map((item) => (
                <a
                  aria-current={
                    isCurrentRoute(path, item.href) ? "page" : undefined
                  }
                  className="sidebar-link"
                  href={item.href}
                  key={item.href}
                  title={sidebarCollapsed ? item.label : undefined}
                >
                  <Icon name={item.icon} size={19} />
                  <span>{item.label}</span>
                  {item.href === "/app/new" && (
                    <Icon
                      className="sidebar-chevron"
                      name="chevron"
                      size={16}
                    />
                  )}
                </a>
              ))}
            </nav>
            <div className="sidebar-spacer" />
            <div className="sidebar-trust">
              <Icon name="shield" size={17} />
              <span>
                Fictional demo
                <br />
                Local records only
              </span>
            </div>
            <button
              aria-label={
                sidebarCollapsed ? "Expand navigation" : "Collapse navigation"
              }
              className="sidebar-collapse"
              onClick={() => setSidebarCollapsed((value) => !value)}
              type="button"
            >
              <Icon name="arrow-left" size={17} />
              <span>{sidebarCollapsed ? "Expand" : "Collapse"}</span>
            </button>
          </aside>
          <main className="app-main" id="main">
            {children}
          </main>
          <nav aria-label="Mobile navigation" className="mobile-bottom-nav">
            <a aria-current={path === "/app" ? "page" : undefined} href="/app">
              <Icon name="grid" size={20} />
              <span>Home</span>
            </a>
            <a
              aria-current={path === "/app/new" ? "page" : undefined}
              href="/app/new"
            >
              <Icon name="file-plus" size={20} />
              <span>New</span>
            </a>
            <a
              aria-current={
                path.startsWith("/app/records") ? "page" : undefined
              }
              href="/app/records"
            >
              <Icon name="folder" size={20} />
              <span>Records</span>
            </a>
            <button
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen(true)}
              ref={drawerTriggerRef}
              type="button"
            >
              <Icon name="menu" size={20} />
              <span>More</span>
            </button>
          </nav>
          <p className="app-trust-note">
            <Icon name="shield" size={14} /> Fictional terms · Local to this
            browser · No identity or payment verification
          </p>
        </div>
      )}

      {isMarketing && (
        <footer className="site-footer">
          <div className="footer-brand">
            <a className="wordmark" href="/" aria-label="Zubaan home">
              <BrandMark />
              <span>Zubaan</span>
            </a>
            <p>Make the important terms clear, together.</p>
          </div>
          <div className="footer-links">
            <div>
              <strong>Product</strong>
              <a href="/app/new">Start a conversation</a>
              <a href="/app/new?demo=1">Fictional demo</a>
              <a href="/app/voice">Voice studio</a>
            </div>
            <div>
              <strong>Learn</strong>
              <a href="#experience">How it works</a>
              <a href="/help">Help and limits</a>
              <a href="#trust">Privacy boundaries</a>
            </div>
            <div>
              <strong>Project</strong>
              <a href="https://github.com/Monolithic-Dev/Zubaan">
                Source on GitHub
              </a>
              <span>Prototype · Fictional examples only</span>
            </div>
          </div>
          <p className="footer-bottom">
            © 2026 Zubaan · A synthetic product demonstration
          </p>
        </footer>
      )}
      <VernacularExplainerModal
        isOpen={glossaryOpen}
        onClose={() => setGlossaryOpen(false)}
      />
      {drawerOpen && mobileMenu}
    </div>
  );
}
