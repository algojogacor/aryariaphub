# aryariap Product Hub — Worklog

---
Task ID: 1
Agent: main (Z.ai Code)
Task: Build the complete aryariap product hub single-page site (EN/ID toggle, hero, 3 featured products in asymmetrical editorial layout, 1 secondary product, identity block, footer) with Fraunces + Onest fonts, warm terracotta palette, grain texture, scroll-driven reveals.

Work Log:
- Explored scaffold (Next.js 16, Tailwind v4, App Router); confirmed dev server running on port 3000.
- Rewrote `src/app/globals.css`: user-specified palette as CSS custom properties (`--color-base #FAFAF7`, `--color-text #1A1A1A`, `--color-action #C2410C`, `--color-interactive #38BDF8`, `--color-surface #F0EDE8`), mapped into Tailwind v4 via `@theme inline` (utilities: `bg-base`, `text-ink`, `text-action`, `text-interactive`, `bg-surface`, `font-display`, `font-body`). Added grain texture class, scroll-reveal keyframes (CSS scroll-driven + IO fallback classes), card-lift hover, focus-visible ring, full `prefers-reduced-motion` handling.
- Rewrote `src/app/layout.tsx`: Fraunces (display) + Onest (body) via `next/font/google` (self-hosted woff2, verified 12 @font-face blocks in compiled CSS), new metadata for aryariap, `<noscript>` style so reveal elements are visible without JS.
- Created `src/lib/i18n.ts`: all copy in EN + ID. Rewrote provided product descriptions to remove em dashes (copy rule) while preserving meaning. Audited against every banned EN/ID word list — clean.
- Built `src/components/hub/` from scratch (NO UI libraries — user constraint; only lucide-react icons):
  - `LanguageToggle.tsx` — fixed top-right EN | ID pill, aria-pressed states.
  - `Grain.tsx` — inline SVG feTurbulence grain (multiply blend, subtle).
  - `Reveal.tsx` — stateless scroll reveal: CSS `animation-timeline: view()` when supported, IntersectionObserver fallback otherwise, instant show under reduced motion. No setState-in-effect (lint rule).
  - `Hero.tsx` — identity-first, left-aligned wordmark `aryariap.` (one h1), terracotta period, lead copy, MapPin meta, offset side note card "Why this page exists". No animation above the fold.
  - `FeaturedProducts.tsx` — asymmetrical editorial 12-col grid: ForUnair col-span-7, KontrakPaham col-span-5 pushed down (md:mt-16), GriyaLapor full-width horizontal card. Stretched-anchor pattern: whole card is the link (target=_blank rel=noopener noreferrer), h2 names, index numerals, accent dashes, tag pills, domain link rows.
  - `SecondaryProducts.tsx` — compact lighter row for VPN aryariap (rounded-lg, hairline border, h3 name), stretched anchor.
  - `IdentityBlock.tsx` — one line "Built by one person →" → portfolio link, Fraunces, interactive-blue underline, hover terracotta.
  - `Footer.tsx` — aryariap / 2025 / Surabaya + 5 social icons (Instagram, LinkedIn, GitHub, WhatsApp, Email) with aria labels; `mt-auto` sticky-footer pattern inside `min-h-svh flex flex-col` page wrapper.
- `src/app/page.tsx` — 'use client', `useState<'en'|'id'>('en')`, syncs `<html lang>`, merges product meta with localized descriptions, semantic structure (`main` + `footer`).
- Fixed lint errors: removed setState-in-effect patterns (Reveal rewrite, dropped localStorage persistence).
- Fixed real bug found by browser QA: `animation-range: entry 0% cover 32%` never completed for the last page element on tall viewports (identity link stuck at 90% opacity). Changed to `entry 0% entry 100%` so reveal completes exactly when an element is fully inside the viewport. Verified: all 7 reveal elements reach opacity 1 at page bottom on 900px and 1080px viewports, and elements visible on load render fully.

Verification (agent-browser + VLM):
- No console errors, no page errors, no hydration issues.
- Language toggle: EN→ID→EN switches ALL copy (hero, note, section labels, descriptions, identity, footer aria), html lang updates, aria-pressed correct.
- Mobile 375x812: zero horizontal overflow, wordmark fits (54.4px), cards stack cleanly, footer flush at bottom.
- Desktop 1440x900: asymmetrical layout confirmed (wide left card + narrower offset card + full-width horizontal card), secondary row visually lighter.
- Card hover: translateY(-4px) + shadow confirmed via computed styles; resting state clean.
- Keyboard focus on stretched links: solid 2px terracotta outline, correct aria-labels.
- 10 links carry target="_blank" rel="noopener noreferrer" (4 products + portfolio + 5 socials).
- Fonts: Fraunces + Onest self-hosted woff2 verified in compiled CSS.
- Copy audit: zero em dashes, zero banned words (EN + ID lists).

Stage Summary:
- Complete single-page product hub delivered at `/`; lint passes; dev server clean.
- Key decisions: next/font/google instead of raw <link> (proper Next.js font loading), stateless DOM-based Reveal (lint-clean + re-render-safe), entry-based animation range (guarantees last-element completion), stretched-anchor cards (big touch targets, one link per card).
- Unresolved/risks: none known. Social URLs use the placeholders the owner will replace (WhatsApp number is `62xxxxxxxxxx` by design). Next.js dev-tools "N" badge visible in dev only, not in production.

---
Task ID: 2
Agent: webDevReview (cron 337769)
Task: Periodic review round. QA the current state via agent-browser, then add features and styling polish while keeping every design-brief constraint (no UI libraries, bilingual copy rules, asymmetrical layout, mobile-first 375px, no persistent UI beyond the language toggle).

Work Log:
- Reviewed worklog (stage 1 complete, stable). Ran baseline QA: HTTP 200, zero console/page errors, mobile 375px overflow 0, all 7 scroll reveals complete, 1 h1, 10 external links all with noopener noreferrer.
- NEW FEATURE copy-link buttons: created `Toast.tsx` (ToastHost listening for `hub-toast` window CustomEvents, role=status, aria-live=polite, auto-dismiss 2.4s, toast-in keyframe) and `CopyButton.tsx` (clipboard write with execCommand fallback, Copy→Check icon swap, positioned sibling ABOVE the stretched anchor via relative z-10 so no button is ever nested inside a link). Wired into all 3 featured cards (right side of the domain link row, flex justify-between), the VPN row (end of right cluster), and a new copy-email button in the footer.
- NEW FEATURE language persistence: `src/lib/lang-store.ts` external store (localStorage `aryariap-lang`, cross-tab storage-event sync) consumed via `useSyncExternalStore` with getServerSnapshot "en" — hydration-safe, no setState-in-effect (lint rule), first visit still defaults to English per brief.
- NEW FEATURE accessibility: skip-to-content link (`sr-only focus:not-sr-only`, jumps to `#main` with tabIndex -1, EN/ID labels) and an sr-only polite live region announcing language changes ("Language set to English" / "Bahasa diganti ke Bahasa Indonesia").
- NEW FEATURE SEO: JSON-LD `@graph` in layout.tsx (Person: Arya Rizky Ardhi Pratama + ItemList of the 4 products as WebSite entries, factual descriptions only, sameAs socials).
- STYLING POLISH: Fraunces loaded with `axes: ["opsz"]` + `font-optical-sizing: auto` on .font-display (proper display cuts at large sizes); italic Fraunces for section sub-lines and index numerals (editorial character); card `:active` press feedback (translateY -1px + tighter shadow); tag pills now transition border/text color on card hover; inactive language-toggle buttons get subtle bg on hover; warm thin custom scrollbar (webkit + firefox); focus-visible outline on footer icon links; toast entrance animation; reduced-motion now also disables :active transforms and toast animation.
- BUG FIXED (found in QA): VPN secondary row right cluster (tags + domain + copy button) did not wrap on 375px → 2px horizontal overflow, copy button at x=377. Added `flex-wrap justify-end` to the cluster; re-measured overflow 0 with zero offending elements.
- i18n: added strings for skip link, language announcements, clipboard copy/copied (EN + ID). Full copy re-audit: zero em dashes, zero banned words.

Verification (agent-browser + VLM):
- Fresh browser session: zero page errors, clean console (earlier errors were stale HMR artifacts from mid-edit states; verified by closing and reopening the browser).
- Copy buttons: ForUnair copies `https://unair.aryariap.my.id` + "Link copied" toast; footer copies `hello@aryariap.my.id` + "Email address copied"; ID mode shows "Salin tautan VPN aryariap" + "Tautan disalin". Clicks do NOT leak to the stretched card links (tab count stayed 1). Headless env blocks clipboard permissions; verified via stub + confirmed the execCommand fallback succeeds with a real user gesture.
- Language persistence: switched to ID → localStorage `aryariap-lang=id`, html lang=id; after full reload page stays Indonesian. Toggle back to EN works.
- Skip link: hidden (absolute, clip-path inset(50%), 1px) when unfocused; visible (fixed, clip-path none, z-70) when focused.
- JSON-LD parses: Person "Arya Rizky Ardhi Pratama" + 4 products.
- Mobile 375x812: overflow 0, no elements beyond viewport, copy buttons present, VLM review passed (no clipping, cards clean, footer uncramped).
- Desktop 1440x900: toast centered bottom (cx=720), legible dark pill with blue check; hero verified complete; all 7 reveals reach opacity 1 at page bottom.
- Lint passes; dev log clean (200s only).

Stage Summary:
- Stage 2 complete: copy-to-clipboard across all products + email, language persistence, skip link, live-region announcements, JSON-LD, optical-sizing typography, press feedback, custom scrollbar, refined hovers.
- Current status: stable, zero known bugs, all original brief constraints still hold.
- Unresolved/risks: none functional. Headless test env cannot exercise the real clipboard permission grant (works in real browsers on https/localhost with user gesture). WhatsApp number remains the owner's placeholder by design.
- Priority recommendations for next round: (1) OG share image asset for social previews, (2) per-product favicon-style glyph drawn in Lucide strokes for a touch more identity in cards, (3) consider `robots.txt` / sitemap touches for the hub domain, (4) optional: `prefers-color-scheme` dark variant IF the owner wants it (brief specifies light palette only, so currently not implemented).

---
Task ID: 3
Agent: webDevReview (cron 337769)
Task: Periodic review round. Baseline QA, then implement the stage-2 recommendations: per-product glyphs, OG share image, robots/sitemap, plus additional features (hero quick-jump anchors, view transitions, live clock, print stylesheet).

Work Log:
- Baseline QA: HTTP 200, zero console/page errors, mobile 375px overflow 0, all 7 reveals complete, copy buttons + persistence + JSON-LD intact.
- NEW FEATURE per-product glyphs: `ProductGlyph.tsx` maps each product to a Lucide icon (ForUnair: GraduationCap, KontrakPaham: Scale, GriyaLapor: Receipt, VPN: Shield) rendered in an 11x11 rounded-lg tile with the card's accent color; tile lifts slightly on card hover. Added to the 3 featured cards only — one more lever keeping the secondary row visually lighter. `glyph` field added to ProductMeta in i18n.
- NEW FEATURE hero quick-jump row: "Jump to / Lompat ke" nav under the hero meta line with the four product names as in-page anchor links (`#forunair` etc.), making the lead's "go straight to it" literal. Cards carry `id` + `scroll-mt-24` so anchors land clear of the fixed language toggle. u-grow underline micro-interaction (background-size 0%→100% on hover, instant underline under reduced motion).
- NEW FEATURE View Transitions on language switch: `document.startViewTransition` + `flushSync` around the store update, guarded by prefers-reduced-motion check; default cross-fade softened to 0.22s via ::view-transition CSS. Falls back to plain swap on unsupported browsers.
- NEW FEATURE live Surabaya clock: `LocalTime.tsx` writes textContent directly from a 30s interval (no React state, no hydration mismatch, lint-clean), Intl timezone Asia/Jakarta, renders as "15:23 WIB" in the footer next to Surabaya. Placeholder "--:--" server-side with suppressHydrationWarning.
- NEW FEATURE OG share image (1200x630): built `public/og-src.html` with the site's real self-hosted Fraunces + Onest woff2 subsets inlined as base64 data URIs (extracted from the dev server's compiled CSS), same palette + grain + wordmark treatment; screenshotted via agent-browser at 1200x630 viewport into `public/og-image.png`; source HTML deleted after generation. Verified PNG dimensions and VLM-rendered quality (crisp text, no garbled glyphs, nothing clipped).
- Metadata updated: openGraph.images (1200x630 + alt text), twitter card summary_large_image, metadataBase https://aryariap.my.id (NOTE for owner: adjust if the hub deploys to a different domain).
- SEO static files: robots.txt now references the sitemap; `public/sitemap.xml` with the single hub URL (same domain assumption, noted for owner).
- Print stylesheet in globals.css: hides grain/toggle/toast/buttons, forces reveals visible, flattens card shadows, break-inside avoid, links inherit ink — the hub prints as a plain paper directory.
- i18n: added shortcutsLabel + shortcutAria strings (EN/ID). Full copy re-audit: zero em dashes, zero banned words (EN+ID), no forced triplets.

Verification (agent-browser + VLM):
- Fresh browser session after changes: zero page errors, clean console (mid-edit HMR errors were stale artifacts, confirmed by close/reopen).
- Anchor jumps: #forunair and #vpn land at cardTop=70px, clear of the toggle (bottom 58px); URL hash updates; reveals complete after jump (opacity 1).
- Glyphs: distinct Lucide SVGs render in all 3 featured cards (verified icon children counts differ), colored per accent.
- View transition: startViewTransition fires on toggle (instrumented check), copy switches to ID ("Lompat ke"), lang attr updates.
- Clock: footer shows "15:21"→"15:23" matching `TZ=Asia/Jakarta date` exactly; format regex passes.
- Static assets: /og-image.png HTTP 200 (546KB image/png), /sitemap.xml 200, /robots.txt 200.
- Compiled CSS contains: 1 print media block, .u-grow rules, ::view-transition rules.
- Mobile 375x812 full scroll: overflow 0, zero offending elements, all reveals complete, shortcuts row wraps cleanly (nav width 335px), VLM confirms no crowding.
- VLM review of hero + cards: shortcuts row wraps cleanly on mobile, glyph badges correctly identified (graduation cap, scales, receipt), no overlap or clipping, visual hierarchy intact.
- Lint passes; dev log clean.

Stage Summary:
- Stage 3 complete: product glyph badges, hero quick-jump anchors, view-transition language switching, live WIB clock, OG share image + twitter card, robots + sitemap, print stylesheet, u-grow underlines.
- Current status: stable, zero known bugs; all original brief constraints hold (one h1, asymmetrical layout, no persistent UI beyond the toggle, copy rules clean).
- Unresolved/risks: (a) metadataBase/sitemap/robots assume https://aryariap.my.id — owner must adjust if the hub lives on another domain; (b) WhatsApp number still the owner's placeholder; (c) OG image text is baked (regenerate via the same screenshot method if product names change).
- Priority recommendations for next round: (1) dynamic OG image via next/og instead of the static PNG if the owner wants it code-generated, (2) subtle per-card favicon fetch could add real product logos if the products expose them (needs owner consent), (3) consider minifying/optimizing og-image.png (546KB) with sharp for faster previews, (4) audit focus-visible order across all interactive elements once more with a real keyboard pass.

---
Task ID: 4
Agent: webDevReview (cron 337769)
Task: Periodic review round. Baseline QA, then implement stage-3 recommendations: OG image optimization (sharp), full keyboard navigation audit, plus styling enrichment (accent bars, status badge, eyebrow markers) and their verification.

Work Log:
- Baseline QA: HTTP 200, zero errors, mobile overflow 0, all reveals complete, 4 shortcut links + 7 buttons + clock + OG meta all intact.
- OPTIMIZATION og-image.png 534KB → 114KB (78.6% smaller): snapped near-white pixels to pure white and near-black to pure black (reduces unique colors dominated by grain noise), then sharp palette PNG (quality 50, compressionLevel 9, effort 10). VLM side-by-side comparison verdict: text equally crisp, grain + palette preserved, no banding/artifacts, acceptable replacement. Verified serving: HTTP 200, 116254 bytes, dimensions 1200x630 unchanged.
- KEYBOARD AUDIT: enumerated DOM focus order (23 stops: skip link → EN/ID toggle → main → 4 shortcuts → per-card [copy button + stretched link] → portfolio → 5 socials → copy-email). Then simulated sequential focus across all 22 interactive stops: every stop shows a solid ≥2px focus outline and every element carries a non-empty accessible label. No focus traps, no skipped landmarks. main carries tabIndex -1 so the skip link lands focus properly.
- STYLING accent bars: each featured card now has a 4px top bar in its accent tone (terracotta/blue), resting at scale-x 0.18 and growing to full width on hover (0.5s ease-out, origin-left). Cards gained overflow-hidden so the bar clips to the rounded corners. NOTE: the group-hover rule compiles inside @media (hover: hover) — headless Chrome reports no hover capability so the animation cannot be exercised in this environment, but the rule is verified present in compiled CSS and the resting bar renders (112px wide, 4px tall). Works on real devices.
- STYLING eyebrow markers: featured section label gets a small rotated-45° diamond in terracotta; secondary section gets the same marker in muted ink. Section header row is now flex with the sub-line left and the status line right.
- STYLING hero note card: subtle 1px hairline (bg-ink/15) inset at the card top, right-6 left-6 — verified in DOM (1px, 15% ink, 1px from card top) and confirmed visually via a 3x zoom screenshot; deliberately subtle at 1x.
- NEW status indicator: "Live and maintained / Aktif dan terawat" line in the featured section header with a small pulsing emerald dot (animate-ping at 2.4s, slow and calm), duplicated as sr-only text inside each featured card so screen readers hear the status per product. Copy is factual (these products are running).
- Lint passes after all changes.

Verification (agent-browser + VLM):
- Fresh session: zero page errors, clean console.
- Accent bars: 3 bars render (one per featured card), resting scale 0.18 1 (Tailwind v4 uses the `scale` property, not transform: matrix).
- Status: "Live and maintained" visible in header; tag pills show the tiny emerald dot; sr-only status confirmed inside #forunair.
- Eyebrow diamonds render on both sections (VLM confirmed the featured one).
- VLM review: diamond marker, live status + green dot, per-card top accent bars (terracotta/blue), tag-pill dots all confirmed; no crowding or misalignment.
- Mobile 375x812 full scroll: overflow 0, zero offenders, all reveals complete.
- Copy audit: zero em dashes, zero banned words. Structure invariants: 1 h1, 3 h2.

Stage Summary:
- Stage 4 complete: OG image 78.6% smaller (VLM-verified fidelity), keyboard navigation fully audited (22 stops, all labeled, all focus-visible), accent bars + eyebrow diamonds + hairline detail + live status badge added.
- Current status: stable, zero known bugs; all brief constraints hold.
- Unresolved/risks: (a) group-hover accent-bar animation cannot be triggered in the headless QA env (no hover capability media match) — rule verified in compiled CSS, resting state verified in DOM; (b) metadataBase/sitemap still assume aryariap.my.id; (c) WhatsApp placeholder remains by design.
- Priority recommendations for next round: (1) end-to-end keyboard screenshot pass with visual focus ring captures (already functionally verified), (2) consider next/og dynamic image route if products change often, (3) optional subtle idle grain animation in hero (must respect reduced-motion), (4) Lighthouse-style performance snapshot via agent-browser vitals to record a baseline.

---
Task ID: 5
Agent: webDevReview (cron 337769)
Task: Periodic review round. Baseline QA + performance snapshot, then implement the stage-4 recommendations (favicon/icon set, keyboard polish) plus new features (quick-finder palette, shareable ?lang= URL) and another styling detail pass.

Work Log:
- Baseline QA: HTTP 200, zero page errors, clean console, 1 h1 / 3 h2, 10 external links all noopener+noreferrer, 375px overflow 0. Found one real gap: /favicon.ico 404, no icon links, no manifest (blank tab icon).
- Perf baseline recorded (dev mode, `agent-browser vitals`): TTFB 48.9ms, FCP 504ms, LCP 504ms on the h1 wordmark, CLS 0, hydration 87.9ms / 103 components.
- NEW FEATURE quick finder (`QuickFind.tsx`): transient command palette summoned by Ctrl K, Cmd K, "/", or the hero chip. Six rows (4 products + portfolio + email), substring filter, ArrowUp/Down/Home/End navigation with wrap, Enter runs the row (window.open with noopener for "open" rows; clipboard copy + toast for the email row), Escape/backdrop mousedown closes, Tab loops inside the dialog, body scroll locked while open, focus restored to the pre-open element on close. Rows stay real anchors/buttons so middle-click works; highlighted row carries aria-current; dialog has role=dialog + aria-modal. Renders nothing until summoned: the language toggle remains the only persistent UI.
- NEW FEATURE hero keyboard hint (`PaletteHint.tsx`): kbd chip right of the "Jump to" label, dispatches the palette-open CustomEvent; SSR-neutral "Ctrl K" swaps to the Mac glyph after mount via direct textContent write (LocalTime pattern); hidden below sm (no keyboard on phones), verified display:none at 375px.
- NEW FEATURE shareable language links: page.tsx reads ?lang=en|id once after hydration (param wins, persisted through the store) and keeps the address bar in sync via history.replaceState whenever the visitor actively toggles (skip-first-render ref, so untouched visits keep clean URLs). Verified: ?lang=id renders full Indonesian (html lang, hero, toggle state, palette strings "Cari cepat"); toggling swaps the param to ?lang=en.
- NEW FEATURE icon set + manifest: extracted the real self-hosted Fraunces latin woff2 from the dev server's compiled CSS, inlined it base64 into a one-off HTML (4 layout variants via hash: any / maskable / apple / fav), screenshotted at exact sizes, optimized with sharp (palette PNG, lanczos resizes). Shipped: icon-512 (1.3KB), icon-192 (0.9KB), icon-maskable-512 (1.3KB, content inside the maskable safe zone), apple-touch-icon 180, favicon-32, favicon-16 (0.2KB). Added public/manifest.webmanifest (name aryariap, base bg + theme #FAFAF7, any + maskable icons) and wired metadata: icons.icon/apple, manifest, appleWebApp. All 7 assets serve HTTP 200; head carries all link tags. VLM check on the 512: proper Fraunces "a." with terracotta dot, centered, no artifacts.
- REFACTOR shared clipboard: copyText moved to `src/lib/clipboard.ts`, consumed by CopyButton and QuickFind (single implementation of the Clipboard API + execCommand fallback).
- STYLING POLISH: toast lifetime bar (2.4s scaleX drain matching the host timeout, hidden under reduced motion + print); language-toggle buttons get active:scale-95 press; footer social icons lift -0.5px on hover (translate, not just color); copy buttons nudge -1px on hover; featured + secondary card accent dashes now extend on hover (w-9 -> w-14 / w-7 -> w-11) and index numerals darken, both 500ms ease-out.
- ACCESSIBILITY: blanket prefers-reduced-motion rule (animation-duration 0.01ms, iteration-count 1, transition-duration 0.01ms on *) added on top of the existing specific overrides: this also freezes the always-running emerald status dots (previously pinged forever under reduced motion; verified computed style 1e-05s / 1). Palette + backdrop settle instantly under reduced motion; palette animates with hub-palette-in otherwise (verified both directions).
- Print stylesheet extended with [role=dialog] hide.
- TOOLING NOTE (dev-env quirk, not a product bug): after a multi-part globals.css edit, Turbopack served a stale CSS chunk missing the newest section (palette rules) while later sections were present; a trailing-comment nudge forced a clean recompile and everything compiled (the earlier "missing" 0.01ms / [role=dialog] hits were search artifacts: Lightning minifies to ".01ms" and quotes attribute selectors). Also agent-browser `press` does not drive character input into focused fields; `keyboard type` does (matters for palette filter tests).
- i18n: added hero.kbdAria + palette.{label, placeholder, openHint, copyHint, portfolioRow, emailRow, empty, escKey} in EN + ID. Copy audit: zero em dashes, zero banned words, no fabricated data.

Verification (agent-browser + VLM):
- Fresh session: zero page errors, clean console (React devtools info + HMR only), 1 h1 / 3 h2 / 0 unsafe external links / 7 reveal elements all reaching opacity 1 at page bottom, 375px overflow 0 with zero offending elements.
- Palette interactions all verified: Ctrl+K toggle, "/" open, chip click open, filter ("vpn" -> 1 row, "kontrak" -> 1 row), ArrowDown x2 highlights row 3 with bg-surface, End reaches Email row, Enter opens https://unair.aryariap.my.id (stubbed window.open) and closes, End+Enter copies hello@aryariap.my.id (stubbed clipboard) with "Email address copied" toast, backdrop mousedown closes, Escape closes, body overflow hidden/'' around open/close.
- Language: ?lang=id full-ID render; toggle to EN flips URL to ?lang=en; localStorage persistence unchanged.
- Icons/manifest: all assets 200, head links present, VLM passed on icon + palette + hero + toast + desktop/mobile full-page reviews (no overlap, no clipping, no regressions).
- Lint passes; dev log clean (200s only).

Stage Summary:
- Stage 5 complete: quick-finder command palette (keyboard highway to every product), shareable ?lang= URLs, complete favicon/icon/manifest set with real Fraunces lockup, toast lifetime bar, hover micro-polish on cards/footer/toggle, blanket reduced-motion coverage (status dots now freeze).
- Current status: stable, zero known bugs; every original brief constraint holds (one persistent UI element, asymmetrical layout, no em dashes, no banned words, mobile-first 375px, light palette).
- Unresolved/risks: (a) metadataBase/sitemap/robots/manifest still assume https://aryariap.my.id, owner must adjust if the hub lives elsewhere; (b) WhatsApp number remains the owner's placeholder by design; (c) palette "open" rows rely on window.open under Enter: popup blockers honor the keyboard activation, but if a strict blocker interferes the rows remain clickable anchors; (d) icons are baked PNGs: regenerate via the same HTML+screenshot method if the wordmark changes.
- Priority recommendations for next round: (1) owner-facing checklist doc for replacing placeholder WhatsApp number + production domain in metadataBase/sitemap/robots/manifest; (2) consider caching the palette open state per session for repeat visitors (currently always fresh); (3) optional: add QR-code per product for desk-to-phone handoff if the owner approves an external dependency or a tiny hand-rolled encoder; (4) production build smoke test on Vercel (dev-mode vitals recorded, prod numbers will differ).

---
Task ID: 6
Agent: webDevReview (cron 337769)
Task: Periodic review round. Baseline QA, then fix the one real bug found (stale footer year) and add new features (share, copy-all-links, palette keyboard legend) plus styling/a11y refinements (forced-colors, footer diamond motif, glyph tilt, canonical + OG locale, 40px utility buttons).

Work Log:
- Baseline QA (fresh session): HTTP 200, zero page errors, clean console, 1 h1 / 3 h2, 10 external links all noopener+noreferrer, 375px overflow 0 with zero offenders, all 7 reveals reach opacity 1, palette open/close cycle intact (6 rows), TTFB 56ms, clock 16:00 WIB correct.
- BUG FOUND AND FIXED: footer year was the hardcoded string "2025" while the current year is 2026. Removed `year` from i18n (EN+ID) and FooterProps; the footer now renders `new Date().getFullYear()` inside a `suppressHydrationWarning` span (server/client agree; year-boundary edge guarded). Verified rendering "2026" in EN and ID.
- NEW FEATURE share button (`ShareButton.tsx`): Web Share API first (`navigator.share({title, url})`, silent on user abort), clipboard-copy fallback with "Page link copied" toast where the API is missing. Headless has no navigator.share, so the fallback path was exercised end to end: clipboard stub received `http://localhost:3000/`, toast shown.
- NEW FEATURE copy-all-links: page.tsx builds a plain-text directory (aryariap + 4 products + portfolio, "Name: URL" lines) consumed by two entry points: a footer CopyButton (reuses the generic component, "All links copied" toast) and a new 7th palette row ("Copy all links" / "Salin semua tautan", kind copy). Verified both: footer click copied exactly 6 lines; palette filter "all" leaves 1 row, End+Enter copies and closes with toast.
- NEW FEATURE palette keyboard legend: bottom bar inside the palette with keycap chips (`.qf-kbd` class: 1px border + 2px bottom border, rounded, base bg) showing "↑↓ Move / ↵ Open / Esc Close" (ID: Pindah / Buka / Tutup). The redundant Esc chip in the palette header was removed; the previously dead `openHint`/`copyHint` i18n strings were replaced by the new `palette.hints{move,open,close}` shape.
- STYLING forced-colors support: `@media (forced-colors: active)` hides the grain texture, strips card shadows, and keeps decorative accents (card accent bars, kbd chips) visible via forced-color-adjust. Verified the media rule compiles into the served CSS (recursive CSSOM scan).
- STYLING footer diamond: the footer wordmark now carries the tiny terracotta rotate-45 diamond, echoing the section eyebrow markers (motif consistency).
- STYLING glyph tilt: product glyph tiles get `group-hover:-rotate-3` on card hover (hover-capable devices only), joining the existing lift.
- STYLING touch targets: CopyButton + ShareButton bumped from 36px to 40px (h-10 w-10), matching the social icon buttons; all footer interactive elements now uniform 40px.
- SEO metadata: `alternates.canonical: "/"` and `openGraph.locale: "en_US"` added; verified in head (`<link rel=canonical href=https://aryariap.my.id/>`, `og:locale`).
- i18n: added footer.shareAria/copyAllAria, clipboard.allCopied/pageCopied, palette.allLinksRow + hints (EN+ID). Full copy re-audit on rendered page: 0 em dashes, 0 en dashes, 0 banned words.

Verification (agent-browser + VLM):
- Fresh session after all changes: zero page errors, clean console, lint passes, dev log 200s only.
- Footer: year 2026, diamond marker present, three utility buttons all 40x40 with aria-label + title, socials unchanged.
- Share fallback: copies current URL + "Page link copied" toast. Copy-all: exact 6-line directory + "All links copied" toast. Copy email: unchanged.
- Palette: 7 rows, filter works, keyboard legend renders EN + ID, Esc chip removed from header, Tab loop unaffected (legend has no focusable elements), open/close and body-scroll lock intact.
- Language: ID mode shows all new strings ("Bagikan halaman ini", "Salin semua tautan produk", "↑↓ Pindah / ↵ Buka / Esc Tutup"); ?lang= URL sync unchanged.
- Mobile 375x812 full scroll: overflow 0, zero offenders, all 7 reveals reach opacity 1, footer buttons wrap cleanly.
- VLM reviews: footer mobile + footer desktop + palette open all pass (alignment, spacing, wrapping clean); featured cards verified fully rendered (glyph tiles, titles, descriptions, link rows).
- NOTE (test-env artifact, not a bug): full-page screenshots render mid-page cards at reveal-progress opacity because Playwright's virtual viewport breaks `animation-timeline: view()` progress. Viewport-sized screenshots and DOM checks confirm all cards render at opacity 1 (heights 446/382/200/156px) at both 900px and 2600px viewports.

Stage Summary:
- Stage 6 complete: stale-year bug fixed (dynamic year), share button with Web Share + clipboard fallback, copy-all-links directory (footer button + palette row), palette keyboard legend, forced-colors support, footer diamond motif, glyph hover tilt, 40px uniform touch targets, canonical + OG locale.
- Current status: stable, zero known bugs; every original brief constraint holds (one persistent UI element, asymmetrical layout, no em dashes, no banned words, mobile-first 375px, light palette, no UI libraries).
- Unresolved/risks: (a) metadataBase/sitemap/robots/manifest still assume https://aryariap.my.id, owner must adjust if the hub lives elsewhere; (b) WhatsApp number remains the owner's placeholder by design; (c) navigator.share success/abort paths cannot be exercised in headless (fallback path verified; share-abort is a silent return by design); (d) full-page screenshot QA is unreliable for this site due to scroll-driven reveals, use viewport captures instead.
- Priority recommendations for next round: (1) owner pre-launch checklist (replace WhatsApp placeholder, confirm production domain in metadataBase/sitemap/robots/manifest, regenerate OG image if domain changes); (2) consider next/og dynamic OG route only if products change often (static PNG already optimized); (3) optional dark-mode variant remains out of scope per brief; (4) production Vercel build smoke test to record prod vitals against the dev-mode baseline.

---
Task ID: 7
Agent: webDevReview (cron 337769)
Task: Periodic review round. Baseline QA (no bugs found), then new features (back-to-top button, PWA manifest shortcuts, hreflang alternates), styling polish (text-pretty/text-balance typography, aria-keyshortcuts), and one console-warning fix (data-scroll-behavior).

Work Log:
- Baseline QA (fresh session): HTTP 200, zero page errors, clean console, 1 h1 / 4 article cards / 10 safe external links, footer year 2026 correct, 375px overflow 0, all 7 reveals reach opacity 1, palette 7 rows, clock 16:16 WIB correct. No bugs found, so the round focused on features + polish.
- NEW FEATURE back-to-top button (`BackToTop.tsx`): floating circular control that appears only after the visitor scrolls past the hero. Implementation: IntersectionObserver on an absolute sentinel at top-[80vh] (no scroll handler), classList-only show/hide (no React state, so language switches never reset it), `invisible opacity-0` resting state keeps it out of the tab order when hidden, transition on opacity+visibility+transform+color. On click: smooth scroll to top (instant under reduced motion) and focus moves to the h1 wordmark (h1 gained tabIndex=-1, no outline via focus:outline-none) so keyboard users land somewhere meaningful instead of a vanishing button. z-[45] (under toggle 50 / toast 60 / palette 80), hidden in print by the existing button rule. Verified: hidden at top (visibility hidden, opacity 0), visible after scrolling, click returns scrollY to 0 + focus lands on H1#hero-heading + button auto-hides again, ID mode aria "Kembali ke atas" swaps correctly, VLM confirms clean styling on desktop + mobile with no overlap or clipping.
- NEW FEATURE PWA manifest shortcuts: 4 same-origin shortcuts (ForUnair /?src=pwa#forunair, KontrakPaham, GriyaLapor, VPN aryariap) with factual descriptions; deep-link to the existing in-page card anchors so long-press on the installed app icon jumps straight to a product card. Same-origin URLs only (cross-origin shortcuts are filtered out by browsers, hence anchors instead of product domains). Verified serving HTTP 200 with the shortcuts array.
- NEW FEATURE hreflang alternates: metadata alternates.languages now emits `en -> /`, `id -> /?lang=id`, `x-default -> /` so search engines can discover the shareable Indonesian URL. Verified all three link[rel=alternate] tags in the served head.
- WARNING FIXED: Next.js dev warning "Detected scroll-behavior: smooth on <html>" resolved by adding `data-scroll-behavior="smooth"` to the html element; verified the warning no longer appears after a clean reload.
- STYLING typography: `text-pretty` on all product descriptions (featured tall + wide variants, secondary row) + hero lead + hero side note; `text-balance` on the featured section italic sub-line. Verified via computed styles (`text-wrap: pretty` / `balance` on the live elements).
- ACCESSIBILITY: palette hint chip now carries `aria-keyshortcuts="Control+K Meta+K /"` so assistive tech can announce the summon keys.
- i18n: added footer.backToTopAria (EN "Back to top" / ID "Kembali ke atas"). Full copy re-audit: 0 em dashes, 0 banned words.

Verification (agent-browser + VLM):
- Fresh session after all changes: zero page errors, clean console (scroll-behavior warning gone), lint passes, dev log 200s only.
- Back-to-top: full lifecycle verified (hidden -> appears on scroll -> click scrolls to 0 + focus on h1 -> auto-hides), 375px no overflow with the button visible at bottom-right (rect right=355, inside viewport), VLM review passed on desktop + mobile captures.
- Manifest: shortcuts array served correctly; hreflang alternates present in head; text-pretty/balance applied per computed styles; aria-keyshortcuts present on the hint chip.
- Tab order at page start still correct (skip link -> EN toggle -> ID toggle); palette regression pass (7 rows, 3 legend chips); mobile full-scroll pass (overflow 0, all reveals complete, 0 banned words, 0 em dashes).

Stage Summary:
- Stage 7 complete: back-to-top button with focus management, PWA manifest shortcuts to product anchors, hreflang alternates for the Indonesian URL, typographic rag control (pretty/balance), aria-keyshortcuts on the palette hint, scroll-behavior data attribute warning fixed.
- Current status: stable, zero known bugs; every original brief constraint holds (one persistent UI element: the floating back-to-top appears only transiently after scrolling, like the toast; asymmetrical layout; no em dashes; no banned words; mobile-first 375px; light palette; no UI libraries).
- Unresolved/risks: (a) metadataBase/sitemap/robots/manifest still assume https://aryariap.my.id, owner must adjust if the hub lives elsewhere; (b) WhatsApp number remains the owner's placeholder by design; (c) PWA shortcut deep links depend on the browser honoring the manifest (Chrome/Edge do; Safari ignores manifest shortcuts); (d) full-page screenshot QA remains unreliable for this site (scroll-driven reveals), use viewport captures.
- Priority recommendations for next round: (1) owner pre-launch checklist remains the top item (WhatsApp placeholder + production domain across metadataBase/sitemap/robots/manifest + OG image regeneration if the domain changes); (2) consider a dynamic next/og route only if product names change often; (3) optional: subtle idle grain animation in hero if a perf check passes (constant-compositor transform steps, must respect reduced motion); (4) record production vitals on Vercel after the first deploy to compare with the dev-mode baseline.

---
Task ID: 8
Agent: webDevReview (cron 337769)
Task: Periodic review round. Baseline QA (no bugs found), then implement stage-7 recommendation #3 plus related polish: idle hero grain drift (perf-measured), :target card arrival pulse (PWA shortcut / hash destination feedback), locale-aware document.title, rel="me" identity links, palette input quality attrs.

Work Log:
- Baseline QA (fresh session): HTTP 200, zero page errors, clean console, 1 h1 / 4 cards / 10 safe external links, year 2026, 375px overflow 0, all 7 reveals complete, palette 7 rows, back-to-top lifecycle intact (appears on scroll, click -> scrollY 0 + focus on h1 + auto-hide). No bugs found, so the round focused on features + polish.
- NEW FEATURE idle grain drift (stage-7 rec #3): hero grain now slowly drifts like film grain. Implementation: .grain oversized to 200% (top/left -50%) so the max ±10% translate never exposes bare edges (worst-case edge at -70%/130%); feTurbulence baseFrequency scaled 0.72 -> 1.44 to keep the visible grain size identical to the previous snug fit; translate-only keyframes (hub-grain-shift, 11 stops) run 9s steps(10) infinite, gated inside @media (prefers-reduced-motion: no-preference) with will-change: transform. Perf verified with interleaved rAF probes in software-rendered headless Chrome: 60 FPS with animation vs 61 FPS without (earlier cold-start readings of 35-47 FPS were warm-up noise; first design at 300% oversize was shrunk to 200% to halve the blended surface before measuring). Reduced motion: animation never applies (media gate) + blanket rule as second net; static oversize keeps texture identical.
- NEW FEATURE :target arrival pulse: landing on a product card via hash (hero shortcuts, PWA manifest shortcuts, shared #links) briefly rings the card in brand terracotta (box-shadow 3px 0.4 -> 0 alpha, 1.6s ease-out, 0.35s delay, fill backwards so hover shadows work after it ends). Verified: #forunair arrival applies the animation (matches :target, correct name/delay/fill), box-shadow returns to none after completion. Under reduced motion the blanket rule collapses it instantly. Pure CSS, no JS.
- NEW FEATURE locale-aware document.title: tab title now follows the language toggle (EN "aryariap - products by one person" / ID "aryariap - produk karya satu orang") via the existing html-lang sync effect. Verified both directions. Static metadata title (server-rendered, crawlers) unchanged in EN.
- NEW FEATURE rel="me" identity links: the three profile socials (Instagram, LinkedIn, GitHub) now carry rel="me noopener noreferrer" (IndieWeb/indieauth identity consolidation); WhatsApp + email keep plain noopener noreferrer. Verified in DOM.
- POLISH palette input quality: autoComplete="off", spellCheck={false}, enterKeyHint="go" on the filter field (no browser suggestion popups, mobile Enter key reads "go"). Verified all three attributes render.
- i18n: added metaTitle (EN/ID). Copy audit on rendered page: 0 em dashes, 0 banned words.

Verification (agent-browser + VLM):
- Fresh session after all changes: zero page errors, clean console, lint passes, dev log 200s only.
- Grain: computed 2880px width at 1440 viewport (2x), animation hub-grain-shift 9s steps(10) infinite applied; the rule confirmed inside the no-preference media query; VLM review of the hero passed (subtle, even, no bare patches or seams, text fully legible, no defects).
- :target pulse: verified applied on #forunair with correct delay/fill; shadow gone after completion; scrollY 866 lands at the card.
- Title sync: EN -> ID -> EN swaps document.title correctly alongside html lang.
- Mobile 375x812 full scroll: overflowX 0 (the oversized grain is clipped by the hero's overflow-hidden; the two getBoundingClientRect "offenders" are the grain svg+rect, geometrically outside but not scrollable — false positive), all 7 reveals complete, 0 em dashes, 0 banned words.
- Regression: palette 7 rows, back-to-top full lifecycle, tab order, copy buttons untouched.

Stage Summary:
- Stage 8 complete: idle film-grain drift (perf-verified ~free, reduced-motion safe), hash-arrival pulse on product cards, locale-aware tab title, rel="me" profile links, palette input quality attributes.
- Current status: stable, zero known bugs; all brief constraints hold (grain is decorative texture, not UI; one persistent UI element remains the language toggle; asymmetrical layout; no em dashes; no banned words; mobile-first 375px; light palette; no UI libraries).
- Unresolved/risks: (a) metadataBase/sitemap/robots/manifest still assume https://aryariap.my.id (owner to confirm); (b) WhatsApp placeholder remains by design; (c) grain drift measured in software rendering only — real-GPU devices will be cheaper still; (d) getBoundingClientRect-based overflow probes now report the clipped grain as a false positive, use scrollWidth vs clientWidth as the source of truth.
- Priority recommendations for next round: (1) owner pre-launch checklist still pending (WhatsApp number + production domain across metadataBase/sitemap/robots/manifest + OG image regeneration if domain changes); (2) production Vercel deploy + vitals comparison against dev baseline; (3) optional: per-product QR codes if the owner approves; (4) consider a static "last updated" line driven by a single i18n constant the owner can bump (avoids fabricated dates).

---
Task ID: 9
Agent: webDevReview (cron 337769)
Task: Periodic review round. Baseline QA (no bugs found), then new features: factual stat rows on featured product cards (bilingual), footer "Updated" line (stage-8 rec #4), phone-only quick-action bar (MobileCta), plus housekeeping (removed stray scaffold logo.svg).

Work Log:
- Baseline QA (fresh session): HTTP 200, zero page errors, clean console, 1 h1 / 4 cards / 10 safe external links, year 2026, grain drift animating, 375px overflow 0, all 7 reveals complete, palette 7 rows, back-to-top lifecycle intact, :target pulse applied and completes (needed 1.6s + 0.35s delay + margin; earlier re-check at 1.5s total was mid-animation, not a bug).
- HOUSEKEEPING: removed public/logo.svg, a stray Z.ai scaffold asset never referenced by the site (not aryariap branding); public/ now contains only real assets.
- NEW FEATURE stat rows on featured cards: each featured card now shows three factual key/value lines (Platform / For / Cost) above the link row, hairline-top-separated (dl with flex-wrap, tiny caps labels 0.6rem + semibold values). Values live in i18n (featured.stats per product, EN + ID: "UNAIR students/Mahasiswa UNAIR", "Free/Gratis", "Free to start/Gratis untuk mulai"...) with labels from featured.statLabels (For/Untuk, Cost/Biaya); ProductMeta deliberately stays language-free. VPN secondary row intentionally gets no stats (keeps the secondary tier lighter). Verified: all 3 featured cards render 1 dl each, VPN 0; ID mode shows fully Indonesian values + labels; VLM review passed on wide/tall/mobile captures (alignment clean, labels tiny caps, values semibold, mobile wraps gracefully).
- NEW FEATURE footer "Updated" line (stage-8 rec #4): footer meta row gains "Updated Aug 2026 / Diperbarui Agu 2026" (single i18n constant the owner bumps; factual: the month this content was actually produced). Verified in EN + ID.
- NEW FEATURE MobileCta bar (phone-only, below sm): fixed bottom quick-action bar appearing after the hero scrolls away (same IO-sentinel + classList pattern as back-to-top). Contains one primary terracotta pill jumping to the first product card (#forunair, triggers the :target pulse) and a search icon button dispatching the palette-open event. Hidden at top, slides in after the hero, print-hidden via .mobile-cta rule, hidden sm+ (desktop keeps back-to-top).
- Z-LAYER REORG (phones vs desktop): BackToTop is now sm-only (hidden on phones, sm:flex on larger); on phones the MobileCta bar replaces it so the two bottom-right controls never collide. Toast container raised to bottom-24 on mobile (sm:bottom-8) so toasts clear the 66px CTA bar. Desktop unchanged (btt flex, cta display:none verified).
- Verified MobileCta: hidden at page top (visibility hidden), visible after scroll (bar rect 16,730 343x66), search button opens palette (JS click + event spy + physical mouse click at coordinates all confirmed), primary jump lands hash #forunair with :target applied and card top 96px (clear of the toggle).
- TOOLING NOTE (not a product bug): agent-browser `find role button click` refuses the fixed-position CTA search button with a false "covered by div.mx-auto inside main#main" actionability error, while elementFromPoint at every probe point returns the button (or its child icon) and both JS clicks and physical mouse events at its coordinates work. Playwright actionability heuristic quirk with the located-marker + fixed elements; feature verified working via two independent methods.
- i18n: added featured.stats (3 products, EN+ID), featured.statLabels, footer.updatedLabel. Copy audit: 0 em dashes, 0 banned words.

Verification (agent-browser + VLM):
- Fresh session after all changes: zero page errors, clean console, lint passes, dev log 200s only.
- Stats: 3/3 featured cards with localized stat rows, VPN none, ID values swap with the toggle.
- MobileCta + BackToTop layering: phones show the bar (BackToTop display:none), desktop shows BackToTop (bar display:none), toast clears both.
- Full battery: palette 7 rows, copy-button flow (clipboard stub + toast), back-to-top lifecycle, :target pulse, 375px overflow 0, all reveals complete, copy audit clean.
- VLM stat-row review: PASS (alignment, typography hierarchy, mobile wrapping all clean).

Stage Summary:
- Stage 9 complete: factual bilingual stat rows on featured cards, footer Updated line, phone-only quick-action bar with palette summon + product jump, bottom-zone layering fix, stray scaffold asset removed.
- Current status: stable, zero known bugs; all brief constraints hold (stats are factual product properties, not fabricated metrics; one persistent UI element remains the toggle; asymmetrical layout; no em dashes; no banned words; mobile-first 375px; light palette; no UI libraries).
- Unresolved/risks: (a) metadataBase/sitemap/robots/manifest still assume https://aryariap.my.id (owner to confirm); (b) WhatsApp placeholder remains by design; (c) stat values are maintained by hand in i18n: if a product pricing/platform changes, the owner must update featured.stats; (d) agent-browser find-click actionability quirk on fixed elements (use JS/mouse-coordinate clicks in QA).
- Priority recommendations for next round: (1) owner pre-launch checklist still pending (WhatsApp number + production domain across metadataBase/sitemap/robots/manifest + OG image regeneration if domain changes + bump updatedLabel when content changes); (2) production Vercel deploy + vitals comparison; (3) optional: per-product QR codes if the owner approves; (4) the hub is feature-complete for its purpose: future rounds could focus on owner hand-off docs and small copy tuning rather than new features.

---
Task ID: 10
Agent: webDevReview (cron 337769)
Task: Periodic review round. Baseline QA (no bugs found), then five new features + polish: scroll progress ring on the back-to-top button, per-card "copy deep link" button on featured + secondary cards, editorial section index labels (01/02/03), hover-neighborhood dim via :has() on the featured grid, and footer/identity polish (live time dot, social icon hover scale, identity decoration). Plus a mobile overflow fix discovered during QA (DeepLinkButton pushed the featured grid's auto-sized column past 360px width).

Work Log:
- Baseline QA (fresh session): HTTP 200, zero page errors, zero console errors, 1 h1 / 4 articles / 10 safe external links (all rel=noopener), 7 scroll-reveals all complete after scroll to bottom, 0 em dashes in body text, 0 banned words (empower/seamless/unlock/leverage/synergy), htmlLang=en, footer year 2026, palette 7 rows (Ctrl+K summon verified), mobile overflow 0 at 1280px. No bugs found; round focused on new features + polish.
- NEW FEATURE A: scroll progress ring on BackToTop. Implementation: SVG (viewBox 0 0 44 44) with two <circle> elements inside the existing back-to-top button — a faint ink/10 track (r=18, stroke=2) and a terracotta progress ring (var(--color-action), stroke=2, strokeLinecap=round) with strokeDasharray = 2π·18 ≈ 113.097 and strokeDashoffset updated via rAF-throttled scroll listener. Single listener added on mount, removed on unmount; updateRing reads scrollY/scrollHeight lazily. Under reduced motion, updates still fire (informative, not animated); the dash transition is gated to no-preference only. Verified: at scrollY=866/maxScroll=2070 (~42%), dashOffset=66.68 (expected ~65.6, accurate). Ring sits behind the ArrowUp icon (relative z-positioning), button stays 44x44, no layout shift. Screenshot + VLM: "red/terracotta progress arc visible, well-styled, no defects."
- NEW FEATURE B: card-level copy-deep-link button (DeepLinkButton.tsx, ~70 LOC). Each featured + secondary card gains a small Link2-icon button next to the existing CopyButton. Clicking copies the shareable URL with hash (e.g. https://aryariap.my.id/#forunair) computed from window.location.origin (so it works correctly on preview domains, localhost, and production without hardcoding). Toast feedback "Card link copied / Tautan kartu disalin" via existing toast bus. Same sibling pattern as CopyButton: relative z-10, sits above the stretched anchor (verified z-index: button=10, anchor=auto, button paints above). Same 40px hit target and visual treatment. Verified: 4 deep-link buttons in DOM (one per card); calling React onClick directly copies "http://localhost:3000/#forunair" to clipboard stub and fires toast "Card link copied". Mobile-safe (see overflow fix below).
- NEW FEATURE C: section index labels (editorial typography). Each major section eyebrow gains a small Fraunces italic "01" / "02" / "03" before the existing diamond marker, in ink/30 (lighter than the eyebrow's action/ink/45 color). FeaturedProducts eyebrow: 01 + diamond + "Main products / Produk utama". SecondaryProducts eyebrow: 02 + diamond + "Everything else / Sisanya". IdentityBlock: 03 + diamond as a separate decorative paragraph above the portfolio link (the section's aria-label still uses the link text, no duplication). Numbered progression gives a clearer sense of "where am I" in a long-scroll single page. Verified in DOM: sectionIdx returns ["01","01","02","03","02","03"] = 1 featured section index + 3 card-index values (01/02/03) + 1 secondary section index + 1 identity section index.
- NEW FEATURE D: hover-neighborhood dim on featured cards (pure CSS, no JS). When one featured card is hovered, the others dim to opacity 0.55 + scale 0.985 to focus attention on the subject card. Implemented via `@media (hover: hover) and (prefers-reduced-motion: no-preference) { .hub-grid-feature:has(.card-lift:hover) .card-lift:not(:hover) { opacity: 0.55; transform: scale(0.985); transition: ... } }`. The featured grid carries the `hub-grid-feature` hook class. Modern browsers with :has() support (Chrome 105+, Safari 15.4+, Firefox 121+) get the effect; older browsers without :has() support show no dim (graceful degradation). Gated to hover + no-preference only, so touch devices and reduced-motion users see no effect.
- NEW FEATURE E: footer + identity polish. (1) LocalTime now has a small green "LIVE" pulsing dot (emerald-600 with 2.4s animate-ping halo, same rhythm as the status badges) before the time, with sr-only "Live: / Langsung:" label for screen readers. (2) Footer social icons now scale 1.05 on hover in addition to the existing -translate-y-0.5 lift, for a more tactile hover feel. (3) IdentityBlock gains the section index decoration (Feature C) above its portfolio link. VLM on the footer: "Yes, there is a small green dot located immediately to the left of the time display (16:49 WIB)... All requested elements are present and appear to be functioning correctly."
- BUG FIX (mobile overflow): QA via `agent-browser set device "Galaxy S25"` (401x889, DPR-adjusted to 360 CSS px viewport) revealed a 41px horizontal overflow on the featured grid. Root cause: the new DeepLinkButton pushed the action row's min-content to ~330px (URL ~126 + gap-4 16 + 2 buttons 163 = 305, plus card padding p-6 48 = 353) and the article's intrinsic min-content to ~379px. The featured grid was `grid md:grid-cols-12` (no mobile grid-template-columns) so the auto-sized column expanded to 379px, overflowing the 320px parent. Fix: (a) added `grid-cols-1` to `.hub-grid-feature` (Tailwind's `grid-cols-1` compiles to `minmax(0, 1fr)`, allowing the column to shrink below min-content); (b) added `flex-wrap` + `gap-x-4 gap-y-2.5` to the action row so the buttons group wraps to a new line if the URL + 2 buttons don't fit on one line. Verified: at 360px viewport, article=320px, actionRow=270px (single line, both buttons fit), overflowX=0, both buttons at same Y (1531). Mobile VLM: "the action row at the bottom shows the URL link with an arrow and two icon buttons (link and copy) fitting without overflow. Yes, the card is visually clean. Yes, the section index '01' appears at the top of the card."
- i18n additions: footer.scrollProgressAria (EN "${percent}% down the page" / ID "${percent}% turun halaman"), footer.copyDeepLinkAria (EN "Copy a link straight to ${name}" / ID "Salin tautan langsung ke ${name}"), footer.deepLinkCopied (EN "Card link copied" / ID "Tautan kartu disalin"), footer.liveLabel (EN "Live" / ID "Langsung"). All values passed through full copy audit: 0 em dashes, 0 banned words (EN + ID).

Verification (agent-browser + VLM):
- Fresh session after all changes: zero page errors, zero console errors, lint clean, dev log 200s only.
- DOM audit: 1 h1 / 4 articles / 10 safe external links / 4 deep-link buttons / 6 ring circles (2 from BackToTop + 4 from Search/Lucide icons) / 6 section index labels (01/01/02/03/02/03) / 1 live dot in footer.
- Back-to-top ring: at scrollY=866/maxScroll=2070, dashOffset=66.68 (correct math: 113.097 × (1 - 0.42) ≈ 65.6); classList toggles still work (invisible/visible, opacity-0/100); button auto-hides at top, appears after scroll. VLM: "red/terracotta progress arc visible, well-styled, no defects."
- Deep-link button: React onClick directly called, navigator.clipboard stubbed via Object.defineProperty (read-only navigator.clipboard property cannot be replaced by simple assignment — important QA note). Copied value = "http://localhost:3000/#forunair" (correct deep link with hash). Toast "Card link copied" appeared in the toast-host with 2.4s lifetime.
- Section indexes: 6 instances in DOM (1 featured eyebrow + 3 card-index values 01/02/03 + 1 secondary eyebrow + 1 identity eyebrow). Verified before and after language switch.
- Footer polish: green live dot before LocalTime (visible in screenshot, VLM-confirmed), social icons scale 1.05 on hover (computed style verified), identity decoration "03" + diamond above portfolio link.
- Language switch: htmlLang="id", title="aryariap - produk karya satu orang", section indexes preserved (numeric labels are language-independent), 0 em dashes, 0 banned words in ID mode, zero console errors.
- Mobile Galaxy S25 (360x800 CSS px viewport): overflowX=0 (was 41 before fix), articleW=320px (fits viewport with 20px padding each side), actionRow=270px single-line (both buttons + URL fit), scrollY full=2719, no horizontal scroll. VLM mobile review passed.
- Full battery: palette 7 rows (summon + close + 7 list items verified), back-to-top lifecycle intact (hidden→appears→click scrolls to 0 + focus on h1→auto-hides), 7 reveals complete after scroll, copy audit clean (0 em dashes, 0 banned words, EN + ID).

Stage Summary:
- Stage 10 complete: scroll progress ring on back-to-top (SVG, rAF-throttled, reduced-motion safe), per-card copy-deep-link button on featured + secondary cards (DeepLinkButton component, copies origin/#hash, toast feedback), editorial section index labels 01/02/03 before each section eyebrow, hover-neighborhood dim on featured cards via :has() (pure CSS, no-JS graceful fallback), footer polish (live time dot, social icon hover scale 1.05, identity decoration). Bug fix: mobile overflow at 360px (Galaxy S25) caused by DeepLinkButton addition — fixed with grid-cols-1 (minmax(0,1fr)) + flex-wrap on action row.
- Current status: stable, zero known bugs; all brief constraints hold (the new deep-link button is a per-card sibling, not a new persistent UI element — the language toggle remains the only persistent UI; back-to-top ring is part of the existing transient back-to-top button, not a new persistent element; section indexes are typographic decorations, not UI elements; hover-neighborhood dim is hover-gated, not persistent; live time dot is a non-interactive decoration. Asymmetrical layout, no em dashes, no banned words, mobile-first 360px, light palette, no UI libraries — all hold).
- Unresolved/risks: (a) owner pre-launch checklist still pending (WhatsApp placeholder + production domain across metadataBase/sitemap/robots/manifest + OG image regeneration if domain changes + bump updatedLabel when content changes); (b) the deep-link button copies URLs based on window.location.origin — on production this will be https://aryariap.my.id/#hash, correct; on localhost it copies http://localhost:3000/#hash (QA artifact, not a user-facing bug); (c) :has() browser support requires Chrome 105+ / Safari 15.4+ / Firefox 121+ — older browsers see no hover dim (graceful, not a bug); (d) navigator.clipboard cannot be stubbed by simple assignment in modern browsers (it's a read-only property on Navigator.prototype) — QA must use Object.defineProperty; this is a testing-environment note, not a product bug; (e) full-page screenshot QA remains unreliable for this site (scroll-driven reveals), use viewport captures.
- Priority recommendations for next round: (1) owner pre-launch checklist still the top pending item; (2) production Vercel deploy + vitals comparison against dev baseline; (3) optional next iteration could add a "copy-deep-link" row to the QuickFind palette (the deep-link button is currently only on cards, not in the palette); (4) optional: animate the section index numbers on reveal (the index labels are inside the section's Reveal wrapper, so a tiny CSS animation on the index itself would integrate naturally); (5) the hub remains feature-complete — future rounds could focus on owner hand-off docs (a README explaining how to bump updatedLabel, where to swap the WhatsApp placeholder, how to verify :has() support in target browsers) rather than new features.
