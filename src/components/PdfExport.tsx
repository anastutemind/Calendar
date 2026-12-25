import { useState } from 'react';
import { createPortal } from 'react-dom';
import { saveDataUrl } from '../native';

type ExportFormat = 'png' | 'pdf';
type ThemeMode = 'light' | 'dark';

interface ExportResult {
  success: boolean;
  message: string;
}

/** Element the calendar renders into (see App.tsx). */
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
      backgroundColor: theme === 'dark' ? '#080c14' : '#f7f3e8',
      useCORS: false,
      logging: false,
      windowWidth: target.scrollWidth,
      windowHeight: target.scrollHeight,
      // The copy restarts every animation, so without this the days are caught fading in.
      onclone: (copy) => {
        const still = copy.createElement('style');
        still.textContent = '*, *::before, *::after { animation: none !important; transition: none !important; } .other-word { text-overflow: clip !important; }';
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

export function PdfExportButton() {
  const [showModal, setShowModal] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [selectedTheme, setSelectedTheme] = useState<ThemeMode>('light');
  const [selectedFormats, setSelectedFormats] = useState<ExportFormat[]>(['png', 'pdf']);
  const [results, setResults] = useState<ExportResult[]>([]);

  const toggleFormat = (format: ExportFormat) => {
    setSelectedFormats((prev) =>
      prev.includes(format) ? prev.filter((f) => f !== format) : [...prev, format],
    );
  };

  const handleExport = async () => {
    if (selectedFormats.length === 0) return;

    setExporting(true);
    setResults([]);

    try {
      const canvas = await renderCalendar(selectedTheme);
      const stem = fileStem();
      const newResults: ExportResult[] = [];

      for (const format of selectedFormats) {
        try {
          if (format === 'png') {
            const where = saveDataUrl(`${stem}.png`, 'image/png', canvas.toDataURL('image/png'));
            newResults.push({ success: true, message: `${stem}.png saved to ${where}` });
          } else {
            const { jsPDF } = await import('jspdf');
            const where = saveDataUrl(
              `${stem}.pdf`,
              'application/pdf',
              canvasToPdfDataUrl(canvas, jsPDF),
            );
            newResults.push({ success: true, message: `${stem}.pdf saved to ${where}` });
          }
        } catch (err) {
          newResults.push({
            success: false,
            message: `${format.toUpperCase()} export failed: ${(err as Error).message}`,
          });
        }
      }

      setResults(newResults);
    } catch (error) {
      setResults([{ success: false, message: `Export failed: ${(error as Error).message}` }]);
    } finally {
      setExporting(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setShowModal(true)}
        className="w-10 h-10 flex items-center justify-center rounded-xl bg-[var(--bg-glass)] hover:bg-[var(--bg-elevated)] border border-[var(--border-subtle)] transition-all no-print"
        title="Export Calendar"
      >
        <svg className="w-5 h-5 text-[var(--text-secondary)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      </button>

      {showModal && createPortal(
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/50" onClick={() => !exporting && setShowModal(false)}>
          <div
            className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl shadow-2xl p-6 w-full max-w-md"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-xl font-semibold text-[var(--text-primary)] mb-4" style={{ fontFamily: 'var(--font-display)' }}>
              Export Calendar
            </h2>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-[var(--text-secondary)] block mb-2">Theme</label>
                <div className="flex gap-2">
                  <button
                    onClick={() => setSelectedTheme('light')}
                    className={`flex-1 px-4 py-2 rounded-xl text-sm transition-all ${
                      selectedTheme === 'light'
                        ? 'bg-[var(--gold-primary)] text-[var(--bg-deep)]'
                        : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:bg-[var(--bg-glass)]'
                    }`}
                  >
                    Light
                  </button>
                  <button
                    onClick={() => setSelectedTheme('dark')}
                    className={`flex-1 px-4 py-2 rounded-xl text-sm transition-all ${
                      selectedTheme === 'dark'
                        ? 'bg-[var(--gold-primary)] text-[var(--bg-deep)]'
                        : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:bg-[var(--bg-glass)]'
                    }`}
                  >
                    Dark
                  </button>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-[var(--text-secondary)] block mb-2">Formats</label>
                <div className="flex gap-2">
                  {(['png', 'pdf'] as ExportFormat[]).map((format) => (
                    <button
                      key={format}
                      onClick={() => toggleFormat(format)}
                      className={`flex-1 px-4 py-2 rounded-xl text-sm font-mono transition-all ${
                        selectedFormats.includes(format)
                          ? 'bg-[var(--gold-primary)] text-[var(--bg-deep)]'
                          : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:bg-[var(--bg-glass)]'
                      }`}
                    >
                      {format.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-3 rounded-xl bg-[var(--bg-glass)] border border-[var(--border-subtle)] text-sm">
                <p className="text-[var(--text-muted)]">
                  The month on screen: <span className="text-[var(--gold-primary)] break-all">{fileStem()}</span>
                </p>
                <p className="text-[var(--text-muted)] mt-1">Saved to your Downloads folder.</p>
              </div>

              {results.length > 0 && (
                <div className={`p-3 rounded-xl text-sm space-y-1 ${
                  results.some((r) => !r.success)
                    ? 'bg-red-500/10 text-red-400'
                    : 'bg-[var(--gold-primary)]/10 text-[var(--gold-primary)]'
                }`}>
                  {results.map((r, i) => (
                    <p key={i} className="flex items-start gap-2">
                      <span>{r.success ? '✓' : '✗'}</span>
                      <span className="break-all">{r.message}</span>
                    </p>
                  ))}
                </div>
              )}

              <button
                onClick={handleExport}
                disabled={exporting || selectedFormats.length === 0}
                className={`w-full px-4 py-3 rounded-xl font-medium transition-all ${
                  exporting || selectedFormats.length === 0
                    ? 'bg-[var(--bg-elevated)] text-[var(--text-muted)] cursor-not-allowed'
                    : 'bg-[var(--gold-primary)] text-[var(--bg-deep)] hover:brightness-110'
                }`}
              >
                {exporting
                  ? 'Exporting...'
                  : `Export ${selectedFormats.length} format${selectedFormats.length !== 1 ? 's' : ''}`}
              </button>
            </div>

            <div className="mt-4">
              <button
                onClick={() => !exporting && setShowModal(false)}
                disabled={exporting}
                className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:bg-[var(--bg-glass)] transition-colors disabled:opacity-50"
              >
                Close
              </button>
            </div>
          </div>
        </div>,
        document.body,
      )}
    </>
  );
}
