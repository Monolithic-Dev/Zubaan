# R2 — Premium product experience: mandatory visual redesign

## Intent

Do not keep the current narrow centered-column layout with a few cards and call it a redesign. Create a visually distinctive, coherent product: an editorial marketing site and an efficient voice-first application. Existing screens are functional foundations, not final visual references. Use one wordmark, one icon family and one spacing system. Do not hide workflow behind a diagnostic tool. All components must be connected to actual state. This is a design specification, not a request to merely create mockups.

## Reference audit and component selection

All eleven supplied websites were opened on 29 Nov. Their public page descriptions support the following uses; individual paid templates and rendered interactions were not exhaustively inspected. Agent must open the relevant component previews, check source/license and compatibility before copying; record exact component URL, license, attribution and modifications in `docs/design/COMPONENT_REGISTER.md`. No paid purchase or scraping restricted code. Prefer local implementation if source unavailable. Do not combine eleven UI kits.

| Reference | Adopt / adapt | Avoid |
|---|---|---|
| https://motionsites.ai/ | Editorial hero composition, scroll narrative, premium backgrounds | Paywalled prompt/template copying, heavy 3D |
| https://60fps.design/ | Motion and mobile interaction inspiration; transitions, bottom sheets | Pretending iOS patterns are accessible web controls automatically |
| https://21st.dev/ | Accessible navbar, auth layout, buttons, dropdowns and sidebars; select actual compatible component | Blind registry installs, duplicated primitive stacks |
| https://magicui.design/ | Blur Fade, Border Beam, Animated Beam; concrete links below | Constant animation across every card |
| https://www.rareui.com/ | Fluid Orb concept for visual voice focal point; static/reduced motion equivalent | GPU-heavy orb as mandatory mic status; no fake waveform |
| https://www.beautifului.dev/ | Chat, Approval Card, Diff Table, Records Table, Filter Table, Sidebar Nav | Fake AI tool execution or placeholder data |
| https://kexsio.com/animations | Select one tasteful section transition after preview/license check | Global scroll hijack |
| https://www.footer.design/ | Grid/typographic footer with purposeful links | Endless giant footer, dead links |
| https://www.unsection.com/ | Section-first feature, CTA, FAQ layout | Unverified social proof |
| https://supahero.io/ | Strong hero with a meaningful product preview | Generic SaaS buzzwords |
| https://www.navbar.gallery/ | Static/blurred desktop navbar and mobile menu | Crowded navigation and overflow |

Specific verified catalog entries: https://magicui.design/docs/components/blur-fade ; https://magicui.design/docs/components/border-beam ; https://magicui.design/docs/components/animated-beam ; https://magicui.design/docs/components (Bento Grid, Scroll Progress, Aurora Text). Beautiful UI catalog explicitly lists Chat, Approval Card, Diff Table, Records Table, Filter Table, Sidebar Nav. Rare UI homepage exposes Fluid Orb install example. Do not run a registry command blindly; read imported source and dependencies, pin compatible versions. Use Motion for React (`motion/react`) only after compatibility check, CSS transitions for basic interaction, accessible Radix/shadcn primitives if compatible, Lucide icons or replace existing icon family consistently. Keep Tailwind version from lockfile. No Next.js migration solely for UI.

## Art direction: “The promise, made clear”

Warm human-centred visual identity with deep forest, electric mint, saffron/coral sparingly, and rich but controlled dark surfaces. Marketing page can be expressive; app should be calm and readable. Define semantic tokens in central CSS; do not hard-code theme colors throughout JSX.

| Token | Light | Dark |
|---|---|---|
| canvas | #F6F5EF | #101715 |
| surface | #FFFFFF | #182320 |
| raised | #EEF3ED | #21312B |
| text | #14251E | #F1F6F0 |
| muted | #4D6258 | #ADC0B5 |
| brand | #075C48 | #72E3AE |
| on-brand | #FFFFFF | #10291E |
| border | #CDD9D0 | #3B5146 |
| warning | #92400E | #FBBF83 |
| danger | #B42318 | #FFB4AB |
| hero gradient | #D7F8E7 → #DCE8FF → #F7E9CD | #103B2E → #202D44 → #2C2820 |

Validate actual text/background contrast, including gradient overlays and disabled states, not just tokens. Use self-hosted licensed variable fonts: Manrope for headlines, Inter for body, Noto Sans Devanagari for Hindi fallback; retain OFL licenses and font-display swap. Use tabular numbers for wages. Typography: marketing h1 clamp(2.6rem,5.5vw,5.25rem), leading 1.02; app h1 32–40 desktop / 28 mobile; body 16–18, labels 14–16; avoid excessive uppercase tiny text. 4/8px spacing grid; containers 1200–1320 max marketing, app full width with max content 1440. Controls min 44px high, 12px horizontal gaps, 8–12 radius controls, 16–24 radius cards. One primary CTA per region. Mobile use safe-area insets. Theme persists, follows system by default, no flash on initial render.

## Component architecture (adapt paths to repo, document mapping)

`src/ui/tokens.css`, `src/ui/primitives/{Button,IconButton,Input,Select,Dialog,Drawer,Tooltip,Toast,Avatar,StatusChip,Card}.tsx`, `src/ui/layout/{MarketingHeader,AppShell,Sidebar,MobileNav,Footer}.tsx`, `src/ui/motion/{Reveal,VoiceOrb,RevisionTransition}.tsx`, feature components in `src/features/{agreements,records,settings,auth,voice}`. Keep domain/controller code separate. Button supports variants primary/secondary/ghost/destructive, loading, disabled reason and icon-only accessible label. Never nest interactive elements. Use existing router. Build shared layout rather than repeated headers with different widths.

## Public experience

### Navbar

Sticky top (not covering content), 72px desktop, 64px mobile. Desktop grid columns 1fr auto 1fr, logo aligned left, center links How it works / Trust / FAQ, right aligned theme control, Sign in (only enabled account mode), Get started. Equal heights, gap 12, vertical centering. At <=900 switch to logo + compact theme/menu controls; menu drawer with focus trap and Escape, links close drawer. Active anchor state, scroll margin, no overflow at 320px. Guest demo always prominent. When auth feature disabled, account CTAs absent rather than dead. Header transparent over hero then solid on scroll; maintain contrast. One consistent logo, not double emblem/wordmark clutter.

### Hero

Desktop 55/45 two-column, mobile stacked. Left headline “A clear agreement starts with a conversation.” Subline: “Speak the work terms in your own words. Review the rate, days and payment date together.” Primary Start a work agreement goes directly to guest flow or onboarding; secondary Explore sample opens existing real sample workflow. Right product preview built from actual read-only sample component, with labelled fictional terms and real interaction link; not a fake live app. Rich mesh gradient backdrop, thin texture, controlled animated entrance. Show Hindi/English capabilities accurately. Hero visible at first fold; do not push CTA below fold on 390px. No fake partner logos or usage numbers.

### Scroll narrative

Sections: problem (daily rate vs total visual comparison); how it works (Speak / Understand / Review / Save with actual app screenshots); differentiator bento (clarification, counter-offer, exact revisions, personal option); voice language coverage; trust and limitations; FAQ; final CTA; footer. Use Blur Fade for entrance once per section, 180–350ms, stagger 50ms, no content hidden if JS fails. Animated Beam only in static marketing workflow diagram and pause offscreen. Border Beam only on product preview or CTA, not every card. Scroll progress optional thin bar, no forced scroll/snapping or pinned sections that trap keyboard. Respect reduced motion and stop offscreen loops. No background video downloads on low bandwidth. Footer grid Product / Help / Trust / Source, link to actual routes and verified repo, copyright, language toggle if fully wired.

## Application experience

### Shell

Desktop sidebar 240–256px, collapsible to 72; content flex min-width 0. Topbar breadcrumb, language switch, theme, avatar/menu, primary new agreement action when useful. Sidebar Overview, New agreement, My agreements, Voice studio (secondary), Settings. Mobile bottom nav max 4 items Overview/New/Records/More; More drawer includes settings and diagnostics. Avoid duplicate controls. At mobile widths use single column, no horizontal scroll. Footer marketing only; app has unobtrusive trust notice. Account mode profile avatar reads actual session, guest mode shows local alias or Guest; no fake notifications or sync indicator.

### Workspace /app

Greeting based on actual alias/profile. Primary action “Start a conversation”, secondary labelled fictional walkthrough. Real derived counts: saved records, personal/shared types, last saved date; if empty use onboarding instead of fake charts. Recent record cards and one clear help panel. Show device-local vs account mode explicitly. No payment totals if ledger absent. Optional load example button creates sample through existing flow after explicit consent; no automatically seeded fake records presented as user activity.

### Conversation /app/new — highest priority

Desktop 2-column: conversation panel ~60%, live terms/review panel ~40% (sticky within available height); mobile single column with collapsible terms and bottom primary control. Role, step progress, language, source and provider status in compact header. Main conversation uses alternating assistant/user messages tied to real turns, not a fake chatbot. VoiceOrb uses CSS/SVG with state-specific appearance: idle solid, recording pulse and real audio level if available from same stream, processing spinner, speaking animation driven by actual playback events, failure static red. Decorative waveform must be explicitly illustrative or omitted; no fake live amplitudes. Start/Finish/Cancel buttons clearly distinct, loading prevents duplicates. Mic consent appears before capture, readable plain Hindi/English. Transcript editable as proposed correction with provenance, not silently altered live evidence. Show structured term cards, unresolved fields, dynamic prompt, exact spoken readback, rate-unit teach-back, correction and counter-offer diff, role handoff, independent decisions, save or discard. Use Diff Table pattern for old/new term; highlight only changed values. Progress must reflect actual reducer state. Confirmation never automatic. Never mark ready if required fields missing. Keep keyboard and typed fallback reachable. Do not use generic dashboard animations during a critical decision.

### Records /app/records and details

Responsive table desktop/cards mobile, real search work label/date/status, sort newest/oldest, count based on filtered data, clear filters, empty state with CTA. No fake draft persistence; show statuses only present in domain model. Detail heading work title + saved date, structured terms, revision timeline with current revision marked, decision provenance, export/print/digest verify, delete with confirmation. Export feedback reflects real result. At 100 cap provide export/delete guidance. Server account mode uses server-backed repository; local records remain separate unless explicitly imported. No automatic private record sync.

### Voice studio /app/voice

Retain but demote to Tools. Two panels responsive; choose language, real recording control, transcript and playback; provider error with retry. Never imply extra locales parse agreements. No raw audio saved. Dynamic provider availability/last result. Settings diagnostics link not main navigation focus.

### Profile/settings/auth

Settings grouped Profile, Language & voice, Appearance & accessibility, Privacy & data. Editable alias, preferred language, playback speed if supported, theme, reduced motion, font size; persist and actually apply on next route/reload. Profile editing account mode includes display name, initials avatar (no file upload required), verified account email state, locale, role preference not authorization; saving shows actual success/error. Guest settings labelled local. Real sign in/up route specs in 03. Auth layout split editorial visual and form desktop, form first mobile, password visibility toggle, validation, loading, server errors, guest link. No Google/phone buttons unless configured and tested.

## Visual verification and gate

Capture baseline and after screenshots for every route, at minimum desktop 1440 and mobile 390, both themes; additionally inspect 320/360/768/1024 layout and keyboard, reduced motion. Agent must open screenshots and identify defects, not just store them. Assertions: no document horizontal overflow; no overlapping header/CTA or clipped labels; all buttons >=44px target in critical path; active nav correct; menu closes; theme/locale persists; fonts loaded from local assets; error/empty/loading states visually distinct; no dead links. Use axe automated check plus manual contrast/focus/screen-reader review. Playwright snapshots after human review, never auto-update baseline to hide regressions. Target warm core start <3s and measure; motion frame rate inspect on low-end/mobile simulation, no large blocking JS. Use transforms/opacity; avoid perpetual layout animation. No fake aesthetic score. PR must include actual before/after images and review checklist. Commits `feat(ui): introduce unified Zubaan design tokens and shell`, `feat(marketing): rebuild animated product story`, `feat(agreements): redesign voice review workspace`, `feat(records): improve discovery and revision details`, `test(ui): cover responsive navigation and theme`. Rollback by reverting UI branch without changing data schema.
