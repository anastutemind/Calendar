import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';

const EXPORT_SERVER_URL = 'http://localhost:3001';

type ExportFormat = 'png' | 'pdf' | 'svg';
type ThemeMode = 'light' | 'dark';

interface ExportResult {
  success: boolean;
  filename?: string;
  error?: string;
}

export function PdfExportButton() {
  const [showModal, setShowModal] = useState(false);
  const [serverAvailable, setServerAvailable] = useState<boolean | null>(null);
  const [exporting, setExporting] = useState(false);
  const [exportStatus, setExportStatus] = useState<string>('');
  const [results, setResults] = useState<ExportResult[]>([]);

  // Selected options
  const [selectedTheme, setSelectedTheme] = useState<ThemeMode>('light');
  const [selectedFormats, setSelectedFormats] = useState<ExportFormat[]>(['png', 'pdf', 'svg']);

  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  // Check if export server is running
  useEffect(() => {
    if (showModal) {
      fetch(`${EXPORT_SERVER_URL}/api/health`)
        .then(res => res.json())
        .then(() => setServerAvailable(true))
        .catch(() => setServerAvailable(false));
    }
  }, [showModal]);

  const toggleFormat = (format: ExportFormat) => {
    setSelectedFormats(prev =>
      prev.includes(format)
        ? prev.filter(f => f !== format)
        : [...prev, format]
    );
  };

  const handleExport = async () => {
    if (selectedFormats.length === 0) return;

    setExporting(true);
    setResults([]);
    setExportStatus('Starting export...');

    try {
      const newResults: ExportResult[] = [];

      for (const format of selectedFormats) {
        setExportStatus(`Exporting ${format.toUpperCase()}...`);

        const res = await fetch(`${EXPORT_SERVER_URL}/api/export`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            theme: selectedTheme,
            format,
            month: currentMonth,
            year: currentYear,
          }),
        });

        const data = await res.json();

        if (data.success) {
          newResults.push({ success: true, filename: data.filename });
        } else {
          newResults.push({ success: false, error: data.error });
        }
      }

      setResults(newResults);
      setExportStatus('Export complete!');
    } catch (error) {
      setExportStatus('Export failed - is the server running?');
      setResults([{ success: false, error: 'Server connection failed' }]);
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

            {serverAvailable === null ? (
              <div className="text-sm text-[var(--text-muted)] py-4 text-center">
                Checking export server...
              </div>
            ) : serverAvailable ? (
              <div className="space-y-4">
                {/* Theme Selection */}
                <div>
                  <label className="text-sm font-medium text-[var(--text-secondary)] block mb-2">Theme</label>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setSelectedTheme('light')}
                      className={`flex-1 px-4 py-2 rounded-xl text-sm transition-all ${
                        selectedTheme === 'light'
                          ? 'bg-[var(--gold-primary)] text-[var(--bg-primary)]'
                          : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:bg-[var(--bg-glass)]'
                      }`}
                    >
                      Light
                    </button>
                    <button
                      onClick={() => setSelectedTheme('dark')}
                      className={`flex-1 px-4 py-2 rounded-xl text-sm transition-all ${
                        selectedTheme === 'dark'
                          ? 'bg-[var(--gold-primary)] text-[var(--bg-primary)]'
                          : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:bg-[var(--bg-glass)]'
                      }`}
                    >
                      Dark
                    </button>
                  </div>
                </div>

                {/* Format Selection */}
                <div>
                  <label className="text-sm font-medium text-[var(--text-secondary)] block mb-2">Formats</label>
                  <div className="flex gap-2">
                    {(['png', 'pdf', 'svg'] as ExportFormat[]).map((format) => (
                      <button
                        key={format}
                        onClick={() => toggleFormat(format)}
                        className={`flex-1 px-4 py-2 rounded-xl text-sm font-mono transition-all ${
                          selectedFormats.includes(format)
                            ? 'bg-[var(--gold-primary)] text-[var(--bg-primary)]'
                            : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:bg-[var(--bg-glass)]'
                        }`}
                      >
                        {format.toUpperCase()}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Export Info */}
                <div className="p-3 rounded-xl bg-[var(--bg-glass)] border border-[var(--border-subtle)] text-sm">
                  <p className="text-[var(--text-muted)]">
                    Exporting <span className="text-[var(--gold-primary)]">{new Date(currentYear, currentMonth).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span>
                  </p>
                  <p className="text-[var(--text-muted)] mt-1">
                    Output: <code className="text-[var(--gold-primary)]">./exports/</code>
                  </p>
                </div>

                {/* Export Status */}
                {exportStatus && (
                  <div className={`p-3 rounded-xl text-sm ${
                    results.some(r => !r.success)
                      ? 'bg-red-500/10 text-red-400'
                      : 'bg-[var(--gold-primary)]/10 text-[var(--gold-primary)]'
                  }`}>
                    {exportStatus}
                    {results.length > 0 && (
                      <ul className="mt-2 space-y-1">
                        {results.map((r, i) => (
                          <li key={i} className="flex items-center gap-2">
                            {r.success ? (
                              <>
                                <span className="text-green-400">✓</span>
                                <span className="font-mono text-xs">{r.filename}</span>
                              </>
                            ) : (
                              <>
                                <span className="text-red-400">✗</span>
                                <span>{r.error}</span>
                              </>
                            )}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}

                {/* Export Button */}
                <button
                  onClick={handleExport}
                  disabled={exporting || selectedFormats.length === 0}
                  className={`w-full px-4 py-3 rounded-xl font-medium transition-all ${
                    exporting || selectedFormats.length === 0
                      ? 'bg-[var(--bg-elevated)] text-[var(--text-muted)] cursor-not-allowed'
                      : 'bg-[var(--gold-primary)] text-[var(--bg-primary)] hover:brightness-110'
                  }`}
                >
                  {exporting ? 'Exporting...' : `Export ${selectedFormats.length} format${selectedFormats.length !== 1 ? 's' : ''}`}
                </button>
              </div>
            ) : (
              <div className="text-sm text-[var(--text-secondary)] space-y-4">
                <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400">
                  Export server not running
                </div>

                <p>Start the export server in a separate terminal:</p>

                <div className="p-3 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] font-mono text-xs">
                  <p className="text-[var(--gold-primary)]">npm run export:server</p>
                </div>

                <p className="text-[var(--text-muted)]">
                  Or use command-line export:
                </p>

                <div className="p-3 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] font-mono text-xs space-y-2">
                  <p className="text-[var(--text-muted)]"># Light theme (PNG, PDF, SVG)</p>
                  <p className="text-[var(--gold-primary)]">npm run export:light</p>

                  <p className="text-[var(--text-muted)] mt-2"># Dark theme</p>
                  <p className="text-[var(--gold-primary)]">npm run export:dark</p>
                </div>

                <button
                  onClick={() => {
                    setServerAvailable(null);
                    fetch(`${EXPORT_SERVER_URL}/api/health`)
                      .then(res => res.json())
                      .then(() => setServerAvailable(true))
                      .catch(() => setServerAvailable(false));
                  }}
                  className="w-full px-4 py-2 rounded-xl bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:bg-[var(--bg-glass)] transition-colors text-sm"
                >
                  Check Again
                </button>
              </div>
            )}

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
        document.body
      )}
    </>
  );
}
