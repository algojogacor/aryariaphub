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
