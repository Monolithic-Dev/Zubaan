# Zubaan component and asset register

Review date: 2026-11-29. This register documents visual and interaction patterns used in the local redesign. The reference sites informed composition and usability; no paid templates, restricted source code, or copied component implementation was added.

## Selected assets

| Asset / pattern | Source and license | Use in Zubaan | Adaptation |
|---|---|---|---|
| Lucide React icons | [Lucide](https://lucide.dev/) / [ISC license](https://github.com/lucide-icons/lucide/blob/main/LICENSE) | One consistent stroke icon family in navigation, status, and actions | Imported from `lucide-react`; centralized accessible icon-name map in `src/ui/Icon.tsx`; decorative SVGs are hidden from assistive technology |
| Manrope Variable | [Fontsource package](https://fontsource.org/fonts/manrope) / SIL OFL 1.1 | Display headings and large numerical terms | Self-hosted through Vite from the pinned npm dependency |
| Inter Variable | [Fontsource package](https://fontsource.org/fonts/inter) / SIL OFL 1.1 | Interface and supporting text | Self-hosted through Vite from the pinned npm dependency |
| Noto Sans Devanagari | [Fontsource package](https://fontsource.org/fonts/noto-sans-devanagari) / SIL OFL 1.1 | Hindi fallback and Devanagari content | Self-hosted weight files imported by `src/main.tsx` |

## Reference patterns considered

| Reference | Decision |
|---|---|
| [Motion Sites](https://motionsites.ai/) | Editorial story flow and a useful live product preview informed the marketing composition. No template copied. |
| [60fps Design](https://60fps.design/) | Motion and mobile interaction references; adapted as restrained CSS transitions and a responsive bottom navigation. |
| [21st.dev](https://21st.dev/) | Considered for compatible accessible components; its component source/license/compatibility were not verified in this work, so none were installed or copied. |
| [Magic UI Blur Fade](https://magicui.design/docs/components/blur-fade) | Inspiration for a one-time, reduced-motion-aware section reveal implemented locally with `IntersectionObserver` and CSS in `src/ui/Reveal.tsx`. |
| [Magic UI Border Beam](https://magicui.design/docs/components/border-beam) and [Animated Beam](https://magicui.design/docs/components/animated-beam) | Not installed. The current interface has no beam effects; avoiding decorative complexity keeps the reviewed term UI calm. |
| [Beautiful UI](https://www.beautifului.dev/) | Approval, diff, records, filter, and sidebar patterns informed actual term review, local record cards, and navigation. No registry component or copied source. |
| [Rare UI](https://www.rareui.com/) | Fluid Orb considered for voice status; not used because a simulated audio visualization would imply live voice activity. |
| [Kexio animations](https://kexsio.com/animations) | No copied animation. Local transitions are short and disabled for reduced motion. |
| [Footer.design](https://www.footer.design/), [Unsection](https://www.unsection.com/), [Supahero](https://supahero.io/), [Navbar Gallery](https://www.navbar.gallery/) | Informed a compact linked footer, section narrative, product preview, sticky header, and mobile drawer. No source copied. |

## Constraints and verification

- Lucide and Fontsource packages are pinned in `package.json` and `package-lock.json`; third-party source is not vendored.
- Font files are bundled and served by the application. The logo is a small original inline SVG in `src/ui/AppShell.tsx`.
- The visual system is implemented in `src/styles.css`; the design deliberately does not add a second component framework or animation runtime.
- The new reveals display content immediately when reduced motion is enabled or `IntersectionObserver` is unavailable.
- Review of public catalog descriptions does not establish source-level review of each reference component. No license or compatibility claim is made for the references themselves.
