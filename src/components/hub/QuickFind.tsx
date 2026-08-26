"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Check, Link2, Search } from "lucide-react";
import { toast } from "./Toast";
import { copyText } from "@/lib/clipboard";

/** PaletteHint dispatches this to open the finder from anywhere */
export const PALETTE_OPEN_EVENT = "hub-palette-open";

export interface PaletteItem {
  id: string;
  name: string;
  /** shown on the right side, also matched by the filter */
  domain: string;
  /** external url for "open" rows; empty for "copy" rows */
  url: string;
  kind: "open" | "copy";
  /** on-page anchor id; adds a per-row "copy deep link" action when set */
  anchorId?: string;
  /** payload for "copy" rows */
  value?: string;
  /** toast message after a successful copy */
  successMessage?: string;
}

interface QuickFindProps {
  label: string;
  placeholder: string;
  empty: string;
  escKey: string;
  hints: {
    move: string;
    open: string;
    close: string;
  };
  items: PaletteItem[];
  /** aria-label builder for the per-row deep-link copy buttons */
  deepLinkAria?: (name: string) => string;
  /** toast shown after copying a deep link from a row */
  deepLinkCopied?: string;
}

/**
 * Quick finder: a transient command palette for keyboard visitors.
 *
 * Opens with Ctrl K (or Cmd K) and with "/". Arrow keys move, Enter runs
 * the highlighted row (opens the product, or copies the email), Escape
 * closes. It renders nothing until summoned, so the page keeps exactly
 * one persistent UI element: the language toggle.
 *
 * Rows stay real anchors and buttons (middle-click and cmd-click work);
 * Enter simply clicks the highlighted one.
 */
export function QuickFind({
  label,
  placeholder,
  empty,
  escKey,
  hints,
  items,
  deepLinkAria,
  deepLinkCopied,
}: QuickFindProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const lastFocusRef = useRef<HTMLElement | null>(null);

  const openPalette = useCallback(() => {
    lastFocusRef.current = document.activeElement as HTMLElement | null;
    setOpen(true);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActiveIdx(0);
  }, []);

  /* Global shortcuts: Ctrl/Cmd K toggles, "/" opens, Escape closes.
     Capture phase so the page never sees the keystroke twice. */
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        if (open) close();
        else openPalette();
        return;
      }

      if (event.key === "Escape" && open) {
        event.preventDefault();
        close();
        return;
      }

      if (event.key === "/" && !open && !event.metaKey && !event.ctrlKey && !event.altKey) {
        const target = event.target as HTMLElement | null;
        const typing =
          target &&
          (target.tagName === "INPUT" ||
            target.tagName === "TEXTAREA" ||
            target.isContentEditable);
        if (typing) return;
        event.preventDefault();
        openPalette();
      }
    }

    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [open, openPalette, close]);

  /* Opened by the hero hint chip */
  useEffect(() => {
    function onOpen() {
      openPalette();
    }
    window.addEventListener(PALETTE_OPEN_EVENT, onOpen);
    return () => window.removeEventListener(PALETTE_OPEN_EVENT, onOpen);
  }, [openPalette]);

  /* While open: focus the field, lock page scroll; on close: restore both */
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    inputRef.current?.focus();

    return () => {
      document.body.style.overflow = prevOverflow;
      lastFocusRef.current?.focus?.({ preventScroll: true });
      lastFocusRef.current = null;
    };
  }, [open]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((item) =>
      `${item.name} ${item.domain}`.toLowerCase().includes(q)
    );
  }, [items, query]);

  const active = Math.min(activeIdx, Math.max(filtered.length - 1, 0));

  /* Keep the highlighted row in view while arrowing through the list */
  useEffect(() => {
    if (!open || filtered.length === 0) return;
    document
      .getElementById(`qf-row-${filtered[active].id}`)
      ?.scrollIntoView({ block: "nearest" });
  }, [open, active, filtered]);

  function runItem(item: PaletteItem) {
    if (item.kind === "open" && item.url) {
      window.open(item.url, "_blank", "noopener,noreferrer");
      close();
      return;
    }
    if (item.kind === "copy" && item.value) {
      copyText(item.value).then((ok) => {
        if (ok && item.successMessage) toast(item.successMessage);
      });
      close();
    }
  }

  /* Per-row deep-link copy: same URL the cards' deep-link buttons copy
     (origin + #anchor), computed on click so it is correct on every
     domain. Closes the palette afterwards, like the other copy rows. */
  function copyDeepLink(anchorId: string) {
    const url = `${window.location.origin}/#${anchorId}`;
    copyText(url).then((ok) => {
      if (ok) {
        if (deepLinkCopied) toast(deepLinkCopied);
        close();
      }
    });
  }

  function onInputKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (filtered.length === 0) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIdx((active + 1) % filtered.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIdx((active - 1 + filtered.length) % filtered.length);
    } else if (event.key === "Home") {
      event.preventDefault();
      setActiveIdx(0);
    } else if (event.key === "End") {
      event.preventDefault();
      setActiveIdx(filtered.length - 1);
    } else if (event.key === "Enter") {
      event.preventDefault();
      runItem(filtered[active]);
    }
  }

  /* Small Tab loop so focus stays inside the dialog */
  function onPanelKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "Tab" || !inputRef.current) return;
    const rows = Array.from(
      panelRef.current?.querySelectorAll<HTMLAnchorElement | HTMLButtonElement>(
        "a, button"
      ) ?? []
    ).filter((el) => el !== inputRef.current);
    if (rows.length === 0) return;

    const first = inputRef.current;
    const last = rows[rows.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[80] flex items-start justify-center px-5 pt-[12vh]">
      {/* Backdrop: click anywhere outside closes */}
      <div
        aria-hidden="true"
        onMouseDown={close}
        className="palette-backdrop-in absolute inset-0 bg-ink/25 backdrop-blur-[2px]"
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        onKeyDown={onPanelKeyDown}
        onMouseDown={(event) => event.stopPropagation()}
        className="palette-in relative flex max-h-[70vh] w-full max-w-md flex-col overflow-hidden rounded-2xl border border-ink/10 bg-base shadow-[0_24px_60px_-20px_rgb(26_26_26/0.4)]"
      >
        {/* Header: label only; the full keyboard legend lives in the footer bar */}
        <div className="flex items-center justify-between gap-3 border-b border-ink/10 px-4 pt-3 pb-2.5">
          <p
            id="qf-title"
            className="flex items-center gap-2 text-[0.65rem] font-semibold tracking-[0.2em] text-ink/45 uppercase"
          >
            <Search size={11} strokeWidth={2.25} aria-hidden="true" className="text-action" />
            {label}
          </p>
        </div>

        {/* Filter field */}
        <input
          ref={inputRef}
          type="text"
          role="searchbox"
          aria-label={label}
          placeholder={placeholder}
          autoComplete="off"
          spellCheck={false}
          enterKeyHint="go"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setActiveIdx(0);
          }}
          onKeyDown={onInputKeyDown}
          className="w-full border-b border-ink/10 bg-transparent px-4 py-3 text-[0.95rem] font-medium text-ink outline-none placeholder:text-ink/35"
        />

        {/* Rows */}
        {filtered.length === 0 ? (
          <p className="px-4 py-6 text-center text-sm text-ink/45">{empty}</p>
        ) : (
          <ul className="overscroll-contain p-2" style={{ maxHeight: "17rem", overflowY: "auto" }}>
            {filtered.map((item, index) => {
              const isActive = index === active;
              const rowClass = `flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2 text-left transition-colors duration-100 ${
                isActive ? "bg-surface" : ""
              }`;
              const common = {
                id: `qf-row-${item.id}`,
                "aria-current": isActive ? ("true" as const) : undefined,
                onMouseEnter: () => setActiveIdx(index),
                onFocus: () => setActiveIdx(index),
              };

              return (
                <li key={item.id} className="flex items-center gap-1">
                  {item.kind === "open" ? (
                    <>
                      <a
                        {...common}
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={close}
                        className={`${rowClass} min-w-0 flex-1 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-action`}
                      >
                        <span className="min-w-0 flex-1 truncate font-display text-[1.02rem] font-semibold tracking-tight text-ink">
                          {item.name}
                        </span>
                        <span className="flex shrink-0 items-center gap-1.5 text-xs text-ink/45">
                          <span className="hidden sm:inline">{item.domain}</span>
                          <ArrowUpRight
                            size={13}
                            strokeWidth={2.25}
                            aria-hidden="true"
                            className={isActive ? "text-action" : "text-interactive"}
                          />
                        </span>
                      </a>
                      {item.anchorId && deepLinkAria && deepLinkCopied ? (
                        <button
                          type="button"
                          aria-label={deepLinkAria(item.name)}
                          title={deepLinkAria(item.name)}
                          onFocus={() => setActiveIdx(index)}
                          onClick={() => copyDeepLink(item.anchorId as string)}
                          className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-md text-ink/35 transition-colors duration-150 hover:bg-surface hover:text-action focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-action active:scale-90"
                        >
                          <Link2 size={14} strokeWidth={2} aria-hidden="true" />
                        </button>
                      ) : null}
                    </>
                  ) : (
                    <button
                      {...common}
                      type="button"
                      onClick={() => runItem(item)}
                      className={`${rowClass} w-full focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-action`}
                    >
                      <span className="min-w-0 flex-1 truncate font-display text-[1.02rem] font-semibold tracking-tight text-ink">
                        {item.name}
                      </span>
                      <span className="flex shrink-0 items-center gap-1.5 text-xs text-ink/45">
                        <span className="hidden sm:inline">{item.domain}</span>
                        <Check
                          size={13}
                          strokeWidth={2.25}
                          aria-hidden="true"
                          className={isActive ? "text-action" : "text-interactive"}
                        />
                      </span>
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        )}

        {/* Keyboard legend: matches what the palette actually understands */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-ink/10 bg-surface/60 px-4 py-2.5">
          <span className="flex items-center gap-1.5 text-[0.65rem] font-medium text-ink/45">
            <kbd className="qf-kbd" aria-hidden="true">&#8593;&#8595;</kbd>
            {hints.move}
          </span>
          <span className="flex items-center gap-1.5 text-[0.65rem] font-medium text-ink/45">
            <kbd className="qf-kbd" aria-hidden="true">&#8629;</kbd>
            {hints.open}
          </span>
          <span className="flex items-center gap-1.5 text-[0.65rem] font-medium text-ink/45">
            <kbd className="qf-kbd" aria-hidden="true">{escKey}</kbd>
            {hints.close}
          </span>
        </div>
      </div>
    </div>
  );
}
