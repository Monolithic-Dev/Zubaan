import type { ReactNode } from "react";
export function AppShell({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip" href="#main">
        Skip to main content
      </a>
      <header className="site-header">
        <strong>Zubaan</strong>
        <span>Synthetic only · Phase 01</span>
      </header>
      <main id="main">{children}</main>
      <footer>Fictional demonstration · No agreements saved</footer>
    </>
  );
}
