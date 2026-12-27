import React, { useRef, useState } from 'react';
import {
  BookmarkCheck,
  Download,
  Printer,
  RotateCcw,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { ScrapbookBook, ScrapbookCheckpoint } from '../types/scrapbook';

interface BackupModalProps {
  isOpen: boolean;
  book: ScrapbookBook;
  checkpoints: ScrapbookCheckpoint[];
  photoCount: number;
  lastSavedAt: string;
  onClose: () => void;
  onCreateCheckpoint: (label: string) => Promise<void>;
  onRestoreCheckpoint: (checkpoint: ScrapbookCheckpoint) => Promise<void>;
  onDeleteCheckpoint: (id: string) => Promise<void>;
  onDownloadBackup: () => void;
  onImportBackup: (file: File) => Promise<void>;
  onResetDefault: () => Promise<void>;
  onPrintBook: () => void;
}

export const BackupModal: React.FC<BackupModalProps> = ({
  isOpen,
  book,
  checkpoints,
  photoCount,
  lastSavedAt,
  onClose,
  onCreateCheckpoint,
  onRestoreCheckpoint,
  onDeleteCheckpoint,
  onDownloadBackup,
  onImportBackup,
  onResetDefault,
  onPrintBook,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [checkpointLabel, setCheckpointLabel] = useState('');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  if (!isOpen) return null;

  const handleSaveCheckpoint = async () => {
    setErrorMessage(null);
    await onCreateCheckpoint(
      checkpointLabel.trim() || `Checkpoint · ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`
    );
    setCheckpointLabel('');
    setStatusMessage('Saved a local checkpoint in this browser.');
  };

  const handleFileImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMessage(null);
    setStatusMessage(null);
    try {
      await onImportBackup(file);
      setStatusMessage('Backup restored with all spreads and photo attachments.');
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Failed to restore backup file.'
      );
    }
    e.target.value = '';
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="backup-modal-title"
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#1b1814]/55 p-4 backdrop-blur-[2px]"
    >
      <div className="w-full max-w-xl bg-[#fbf8f1] border border-[#cfc3ad] rounded-lg shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#e3d9c6] bg-[#f4eee0]">
          <div>
            <h2
              id="backup-modal-title"
              className="font-display text-xl font-semibold text-[#221f1b]"
            >
              Save &amp; Backup Scrapbook
            </h2>
            <p className="text-xs text-[#695e4f] mt-0.5">
              {book.spreads.length} spreads · {photoCount} attached photos · Auto-saved{' '}
              {new Date(lastSavedAt).toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit',
              })}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close save and backup dialog"
            className="p-2 text-[#5f5547] hover:text-[#221f1b] rounded-md hover:bg-black/5 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          {statusMessage && (
            <div className="px-3.5 py-2.5 text-xs bg-[#e5eee7] border border-[#b6cdb9] text-[#224229] rounded-md">
              {statusMessage}
            </div>
          )}
          {errorMessage && (
            <div className="px-3.5 py-2.5 text-xs bg-[#f7e3e4] border border-[#deb6b9] text-[#6e212a] rounded-md">
              {errorMessage}
            </div>
          )}

          {/* Portable File Backup (Best for App Updates) */}
          <div className="space-y-3">
            <div>
              <h3 className="text-sm font-semibold text-[#221f1b]">
                Portable Backup File
              </h3>
              <p className="text-xs text-[#695e4f] mt-0.5 leading-relaxed">
                Download a single self-contained file with every page, text edit, and photo attachment so you can restore anytime after rendering updates.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  onDownloadBackup();
                  setStatusMessage('Backup file downloaded to your computer.');
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium bg-[#2b3352] text-[#f7f2e7] rounded-sm hover:bg-[#1f253d] transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="w-4 h-4" />
                Download Backup (.json)
              </button>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium bg-white border border-[#cfc3ad] text-[#221f1b] rounded-md hover:bg-[#f3ecde] transition-colors whitespace-nowrap shrink-0"
              >
                <Upload className="w-4 h-4" />
                Restore from Backup
              </button>
              <button
                type="button"
                onClick={onPrintBook}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium bg-white border border-[#cfc3ad] text-[#221f1b] rounded-md hover:bg-[#f3ecde] transition-colors whitespace-nowrap shrink-0"
              >
                <Printer className="w-4 h-4" />
                Print / Save PDF
              </button>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json"
              onChange={handleFileImport}
              className="hidden"
            />
          </div>

          <hr className="border-[#e5dcc9]" />

          {/* Browser Checkpoints */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-[#221f1b]">
              Saved Checkpoints
            </h3>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={checkpointLabel}
                onChange={(e) => setCheckpointLabel(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSaveCheckpoint()}
                placeholder="Optional label (e.g. Before adding dinner photos)"
                className="flex-1 bg-white border border-[#d5cab4] rounded-sm px-3 py-2 text-xs text-[#221f1b] focus:outline-none focus:border-[#3b456b]"
              />
              <button
                type="button"
                onClick={handleSaveCheckpoint}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium bg-[#221f1b] text-[#fbf7ef] rounded-md hover:bg-[#38332c] transition-colors whitespace-nowrap shrink-0"
              >
                <BookmarkCheck className="w-4 h-4" />
                Save Checkpoint
              </button>
            </div>

            {checkpoints.length > 0 ? (
              <ul className="divide-y divide-[#e8decb] border border-[#e3d9c6] rounded-md bg-white/70">
                {checkpoints.map((cp) => (
                  <li
                    key={cp.id}
                    className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-xs"
                  >
                    <div className="min-w-0">
                      <p className="font-medium text-[#221f1b] truncate">
                        {cp.label}
                      </p>
                      <p className="text-[11px] text-[#6f6456] font-mono-tabular">
                        {new Date(cp.savedAt).toLocaleString([], {
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}{' '}
                        · {cp.spreadCount} spreads · {cp.photoCount} photos
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={async () => {
                          await onRestoreCheckpoint(cp);
                          setStatusMessage(`Restored "${cp.label}".`);
                        }}
                        className="px-2.5 py-1.5 text-xs font-medium border border-[#cfc3ad] rounded hover:bg-[#f3ecde] text-[#221f1b] transition-colors"
                      >
                        Restore
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteCheckpoint(cp.id)}
                        title="Delete checkpoint"
                        className="p-1.5 text-[#8a7d6c] hover:text-[#3b456b] rounded"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-[#756a5b]">
                No saved checkpoints yet. Everything you edit auto-saves continuously, and checkpoints let you snapshot milestones.
              </p>
            )}
          </div>

          <hr className="border-[#e5dcc9]" />

          {/* Reset Starter Book */}
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-[#221f1b]">
                Starter Template
              </p>
              <p className="text-[11px] text-[#6f6456]">
                Restore the original 5 themed birthday spreads.
              </p>
            </div>
            {confirmReset ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={async () => {
                    await onResetDefault();
                    setConfirmReset(false);
                    setStatusMessage('Starter template restored.');
                  }}
                  className="px-3 py-1.5 text-xs font-medium bg-[#2b3352] text-[#f7f2e7] rounded-sm"
                >
                  Confirm Reset
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-3 py-1.5 text-xs font-medium border border-[#cfc3ad] rounded-md"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-[#cfc3ad] text-[#4e463b] rounded-md hover:bg-[#f3ecde] transition-colors whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset Template
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
