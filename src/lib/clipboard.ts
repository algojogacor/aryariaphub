/**
 * Clipboard helper shared by every copy action on the page
 * (card copy buttons, footer email, quick finder).
 *
 * Tries the async Clipboard API first, then falls back to the legacy
 * execCommand path so a copy still works where permissions are tight.
 */
export async function copyText(value: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch {
    /* clipboard API blocked: fall back to the legacy path below */
  }

  try {
    const area = document.createElement("textarea");
    area.value = value;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}
