import type { Lang } from "@/lib/i18n";

/**
 * A tiny external store for the UI language, backed by localStorage.
 *
 * `useSyncExternalStore` is the sanctioned React 18+ way to read external
 * state without hydration mismatches: the server snapshot is always "en",
 * and the stored value is only picked up after hydration completes.
 * It also keeps the `set-state-in-effect` lint rule quiet.
 */

const STORAGE_KEY = "aryariap-lang";
const listeners = new Set<() => void>();
let cached: string | null = null;

function read(): string {
  if (cached === null) {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      cached = stored === "id" ? "id" : "en";
    } catch {
      cached = "en";
    }
  }
  return cached;
}

export const langStore = {
  subscribe(listener: () => void): () => void {
    listeners.add(listener);

    // Keep other tabs in sync when the choice changes elsewhere.
    function onStorage(event: StorageEvent) {
      if (event.key === STORAGE_KEY) {
        cached = null;
        listener();
      }
    }

    window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(listener);
      window.removeEventListener("storage", onStorage);
    };
  },

  getSnapshot(): string {
    return read();
  },

  getServerSnapshot(): string {
    return "en";
  },

  set(value: Lang): void {
    cached = value;
    try {
      window.localStorage.setItem(STORAGE_KEY, value);
    } catch {
      /* storage unavailable: keep the in-memory choice */
    }
    for (const listener of listeners) listener();
  },
};

export function parseLang(value: string): Lang {
  return value === "id" ? "id" : "en";
}
