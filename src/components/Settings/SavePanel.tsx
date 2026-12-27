import { useState } from 'react';
import { useSettings } from '../../context/SettingsContext';
import { ButtonGroup, FormRow } from '../ui';
import { saveDataUrl } from '../../native';

type ExportFormat = 'png' | 'pdf';
type Choice = ExportFormat | 'both';
type ThemeMode = 'light' | 'dark';

interface ExportResult {
  success: boolean;
  message: string;
}

/** The month, which stays on the page while settings are open. */
const EXPORT_TARGET_ID = 'calendar-export-root';

/** The month on screen, which is not always this month. */
const fileStem = () =>
  `celestial-calendar-${document.querySelector<HTMLElement>('[data-export-name]')?.dataset.exportName ?? 'month'}`;

/**
 * Renders the on-screen calendar to a canvas.
 *
 * The theme is switched on `document.documentElement` first, exactly the way
 * SettingsContext does it, so the light export is the real light theme rather
 * than an inverted dark one - then restored.
 */
async function renderCalendar(theme: ThemeMode): Promise<HTMLCanvasElement> {
  const target = document.getElementById(EXPORT_TARGET_ID);
  if (!target) throw new Error('Calendar not found');

  const root = document.documentElement;
  const previousTheme = root.getAttribute('data-theme') ?? 'dark';
  root.setAttribute('data-theme', theme);

  try {
    // Two frames: one for CSS to settle, one for the paint.
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    await document.fonts?.ready;

    // Loaded on demand: the renderer is ~200 KB and only export needs it.
    const { default: html2canvas } = await import('html2canvas-pro');

    return await html2canvas(target, {
      scale: 2,
      backgroundColor: theme === 'dark' ? '#22262e' : '#e3e7ee',
      useCORS: false,
      logging: false,
      windowWidth: target.scrollWidth,
      windowHeight: target.scrollHeight,
      // The copy restarts every animation, so without this the days are caught fading in.
      onclone: (copy) => {
        const still = copy.createElement('style');
        still.textContent = '*, *::before, *::after { animation: none !important; transition: none !important; } .other-word { text-overflow: clip !important; } .today-button, .nav-button, .calendars-button { visibility: hidden; } .export-title { display: block !important; } .puck { display: none !important; } .track-week { height: calc(var(--row) + var(--caps) * 17px) !important; padding-top: calc(var(--caps) * 17px) !important; opacity: 1 !important; overflow: visible !important; } .track-days.week .phone-other small, .track-days.week .month-lines { display: none; }';
        copy.head.append(still);
      },
    });
  } finally {
    root.setAttribute('data-theme', previousTheme);
  }
}

function canvasToPdfDataUrl(canvas: HTMLCanvasElement, jsPDFCtor: typeof import('jspdf').jsPDF): string {
  const widthPt = (canvas.width / 2) * 0.75;
  const heightPt = (canvas.height / 2) * 0.75;
  const pdf = new jsPDFCtor({
    orientation: widthPt >= heightPt ? 'landscape' : 'portrait',
    unit: 'pt',
    format: [widthPt, heightPt],
    compress: true,
  });
  pdf.addImage(canvas.toDataURL('image/png'), 'PNG', 0, 0, widthPt, heightPt);
  return pdf.output('datauristring');
}

export function SavePanel() {
  const { settings } = useSettings();
  const [theme, setTheme] = useState<ThemeMode>(settings.theme);
  const [choice, setChoice] = useState<Choice>('png');
  const [busy, setBusy] = useState(false);
  const [results, setResults] = useState<ExportResult[]>([]);

  const save = async () => {
    setBusy(true);
    setResults([]);
    const done: ExportResult[] = [];
    try {
      const canvas = await renderCalendar(theme), stem = fileStem();
      for (const format of (choice === 'both' ? ['png', 'pdf'] : [choice]) as ExportFormat[]) {
        const name = `${stem}.${format}`;
        try {
          const where = format === 'png'
            ? saveDataUrl(name, 'image/png', canvas.toDataURL('image/png'))
            : saveDataUrl(name, 'application/pdf', canvasToPdfDataUrl(canvas, (await import('jspdf')).jsPDF));
          done.push({ success: true, message: `${name} saved to ${where}` });
        } catch (error) {
          done.push({ success: false, message: `${name} was not saved: ${(error as Error).message}` });
        }
      }
    } catch (error) {
      done.push({ success: false, message: `Nothing was saved: ${(error as Error).message}` });
    }
    setResults(done);
    setBusy(false);
  };

  return (
    <div className="settings-card">
      <p className="form-hint">Saves the month that is open in the calendar, just as it looks there. To save another month, open it first.</p>
      <FormRow label="Save as"><ButtonGroup options={['png', 'pdf', 'both'] as const} value={choice} onChange={setChoice} labels={{ png: 'Picture', pdf: 'PDF', both: 'Both' }} /></FormRow>
      <FormRow label="Colours"><ButtonGroup options={['light', 'dark'] as const} value={theme} onChange={setTheme} labels={{ light: 'Light', dark: 'Dark' }} /></FormRow>
      <button type="button" className="main-button w-full" onClick={save} disabled={busy}>{busy ? 'Saving…' : 'Save this month'}</button>
      <div role="status">{results.map((r) => <p key={r.message} className={`save-result ${r.success ? '' : 'failed'}`}>{r.message}</p>)}</div>
    </div>
  );
}
