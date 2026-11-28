import { useEffect, useRef, useState, type ReactNode } from "react";

function BrandMark() {
  return (
    <svg
      className="brand-mark"
      viewBox="0 0 40 40"
      role="img"
      aria-labelledby="brand-title"
    >
      <title id="brand-title">Zubaan mark</title>
      <defs>
        <linearGradient
          id="brand-gradient"
          x1="5"
          y1="4"
          x2="35"
          y2="36"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#A6E6C8" />
          <stop offset="1" stopColor="#7B8CE8" />
        </linearGradient>
      </defs>
      <rect
        x="1"
        y="1"
        width="38"
        height="38"
        rx="13"
        fill="url(#brand-gradient)"
      />
      <path
        d="M12 13.5h16L12 26.5h16"
        fill="none"
        stroke="#102B27"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="29.5" cy="10" r="2" fill="#102B27" />
    </svg>
  );
}

function ThemeIcon({ theme }: { theme: "light" | "dark" }) {
  return theme === "dark" ? (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.8 15.2A8.7 8.7 0 0 1 8.8 3.2 8.8 8.8 0 1 0 20.8 15.2Z" />
    </svg>
  );
}
export function AppShell({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    const saved = localStorage.getItem("zubaan-theme");
    return saved === "light" || saved === "dark"
      ? saved
      : matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
  });
  const [accountMode, setAccountMode] = useState<"Log in" | "Sign up">(
    "Log in",
  );
  const account = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("zubaan-theme", theme);
  }, [theme]);
  const openAccount = (mode: typeof accountMode) => {
    setAccountMode(mode);
    account.current?.showModal();
  };
  return (
    <>
      <a className="skip" href="#main">
        Skip to main content
      </a>
      <header className="site-header">
        <a href="./" className="wordmark">
          <BrandMark />
          <span>Zubaan</span>
        </a>
        <nav className="actions" aria-label="Main navigation">
          <button
            type="button"
            className="theme-toggle secondary"
            aria-label={
              theme === "dark"
                ? "Switch to light theme"
                : "Switch to dark theme"
            }
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          >
            <ThemeIcon theme={theme} />
            <span>{theme === "dark" ? "Light" : "Dark"}</span>
          </button>
          <button className="secondary" onClick={() => openAccount("Log in")}>
            Log in
          </button>
          <button onClick={() => openAccount("Sign up")}>Sign up</button>
        </nav>
      </header>
      <main id="main">{children}</main>
      <footer className="site-footer">
        <strong>Zubaan</strong>
        <p>A fictional demo for clearer daily-rate work conversations.</p>
        <a href="https://github.com/Monolithic-Dev/Zubaan">Source on GitHub</a>
      </footer>
      <dialog
        ref={account}
        aria-labelledby="account-title"
        className="account-dialog"
      >
        <p className="eyebrow">Account preview</p>
        <h2 id="account-title">{accountMode}</h2>
        <p>
          Accounts are unavailable in this demo. You can explore the voice
          experience as a guest.
        </p>
        <form method="dialog">
          <button>Continue as guest</button>
        </form>
      </dialog>
    </>
  );
}
