/**
 * Bridge to the Android shell (see android/.../MainActivity.kt).
 *
 * The packaged app has no network permission and no download manager, so a
 * generated file is handed to Kotlin, which writes it into the public
 * Downloads collection. In a browser the same bytes go through a normal
 * anchor download.
 */

interface AndroidBridgeShape {
  saveFile(name: string, mimeType: string, base64: string): string;
  setStatusIcons?(dark: boolean): void;
  holdFeedback?(): void;
}

declare global {
  interface Window {
    AndroidBridge?: AndroidBridgeShape;
  }
}

export function isNativeApp(): boolean {
  return typeof window !== 'undefined' && !!window.AndroidBridge;
}

/** Dark status-bar icons over a light page, white ones over the sky. */
export const setStatusIcons = (dark: boolean) => window.AndroidBridge?.setStatusIcons?.(dark);

/** The small tap felt when a finger is kept on something. */
export const holdFeedback = () => window.AndroidBridge?.holdFeedback?.();

/** Strips the `data:<mime>;base64,` prefix. */
function payloadOf(dataUrl: string): string {
  const comma = dataUrl.indexOf(',');
  return comma === -1 ? dataUrl : dataUrl.slice(comma + 1);
}

/**
 * Saves a base64 data URL as `name`. Returns the human-readable destination
 * ("Downloads" in the app, a browser download otherwise).
 */
export function saveDataUrl(name: string, mimeType: string, dataUrl: string): string {
  if (isNativeApp()) {
    return window.AndroidBridge!.saveFile(name, mimeType, payloadOf(dataUrl));
  }

  const a = document.createElement('a');
  a.href = dataUrl;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  return 'your downloads folder';
}

/** Saves raw base64 bytes (no data-URL prefix). */
export function saveBase64(name: string, mimeType: string, base64: string): string {
  return saveDataUrl(name, mimeType, `data:${mimeType};base64,${base64}`);
}
