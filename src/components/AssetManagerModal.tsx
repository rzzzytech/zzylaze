import React, { useEffect, useState } from 'react';
import { Download, Trash2, Upload, X } from 'lucide-react';
import {
  MediaPlacementMode,
  PortfolioProject,
  ProjectMediaItem,
} from '../types/portfolio';
import {
  compressImageFile,
  isSafeImageSrc,
} from '../utils/portfolioHelpers';

interface AssetManagerModalProps {
  isOpen: boolean;
  projects: PortfolioProject[];
  targetProjectId: string;
  activeMedia: ProjectMediaItem[];
  onSelectProject: (id: string) => void;
  onClose: () => void;
  onAttachMedia: (items: ProjectMediaItem[], mode: MediaPlacementMode) => void;
  onDeleteMediaItem: (index: number) => void;
  onResetProject: () => void;
  onResetAll: () => void;
  onExportHtml: () => Promise<void>;
  onExportJson: () => void;
  onNotify: (msg: string) => void;
}

export const AssetManagerModal: React.FC<AssetManagerModalProps> = ({
  isOpen,
  projects,
  targetProjectId,
  activeMedia,
  onSelectProject,
  onClose,
  onAttachMedia,
  onDeleteMediaItem,
  onResetProject,
  onResetAll,
  onExportHtml,
  onExportJson,
  onNotify,
}) => {
  const [mode, setMode] = useState<MediaPlacementMode>('append');
  const [urlInput, setUrlInput] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const processFiles = async (fileList: FileList | null) => {
    const validFiles = Array.from(fileList || []).filter((f) =>
      f.type.startsWith('image/')
    );
    if (validFiles.length === 0) {
      onNotify('Pilih file gambar JPG, PNG, atau WEBP.');
      return;
    }

    onNotify(`Memproses ${validFiles.length} gambar...`);
    const results = await Promise.all(validFiles.map((f) => compressImageFile(f)));
    const items = results.filter((it): it is ProjectMediaItem => Boolean(it && it.src));
    if (items.length > 0) {
      onAttachMedia(items, mode);
    } else {
      onNotify('Gagal membaca file gambar yang dipilih.');
    }
  };

  const handleAddUrl = () => {
    const trimmed = urlInput.trim();
    if (!trimmed) {
      onNotify('Masukkan path atau URL gambar terlebih dahulu.');
      return;
    }
    if (!isSafeImageSrc(trimmed)) {
      onNotify('Format URL atau path gambar tidak valid.');
      return;
    }
    onAttachMedia(
      [
        {
          id: `url-${Date.now()}`,
          src: trimmed,
          caption: 'Lampiran Visual Proyek',
        },
      ],
      mode
    );
    setUrlInput('');
  };

  const handleExportHtmlClick = async () => {
    setIsExporting(true);
    try {
      await onExportHtml();
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="amModalTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
    >
      <div className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-emeraldTech/35 bg-slateCard p-6 shadow-2xl sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-borderTech pb-4">
          <div>
            <span className="font-mono text-xs text-emeraldTech">Local Asset Studio</span>
            <h3 id="amModalTitle" className="mt-1 text-xl font-bold text-textPrimary">
              Asset Manager &amp; Media Uploader
            </h3>
            <p className="mt-0.5 text-xs text-textSecondary">
              Unggah file JPG/PNG/WEBP ke kartu proyek mana pun, lalu klik{' '}
              <strong className="text-textPrimary">Export Updated HTML</strong> untuk menyimpan file portabelnya.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup Asset Manager"
            className="rounded-lg border border-borderTech bg-obsidian p-2 text-textSecondary hover:border-emeraldTech hover:text-textPrimary transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="amProjectSelect"
              className="block font-mono text-xs text-textSecondary"
            >
              1. Pilih Proyek Target
            </label>
            <select
              id="amProjectSelect"
              value={targetProjectId}
              onChange={(e) => onSelectProject(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-borderTech bg-obsidian px-3.5 py-2.5 text-xs text-textPrimary focus:border-emeraldTech focus:outline-none"
            >
              {projects.map((proj) => (
                <option key={proj.id} value={proj.id}>
                  {proj.code} — {proj.title} ({proj.location})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="amModeSelect"
              className="block font-mono text-xs text-textSecondary"
            >
              2. Mode Penempatan Gambar
            </label>
            <select
              id="amModeSelect"
              value={mode}
              onChange={(e) => setMode(e.target.value as MediaPlacementMode)}
              className="mt-1.5 w-full rounded-lg border border-borderTech bg-obsidian px-3.5 py-2.5 text-xs text-textPrimary focus:border-emeraldTech focus:outline-none"
            >
              <option value="append">Tambahkan ke Galeri Proyek</option>
              <option value="cover">Jadikan Foto Utama (Cover Card)</option>
              <option value="replace">Ganti Seluruh Gambar Proyek Ini</option>
            </select>
          </div>
        </div>

        <div className="mt-4">
          <label
            htmlFor="amFileInput"
            onDragEnter={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={(e) => {
              e.preventDefault();
              setIsDragging(false);
            }}
            onDrop={(e) => {
              e.preventDefault();
              setIsDragging(false);
              if (e.dataTransfer?.files) {
                void processFiles(e.dataTransfer.files);
              }
            }}
            className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-4 py-7 text-center transition-colors ${
              isDragging
                ? 'border-emeraldTech bg-emeraldTech/10'
                : 'border-borderTech bg-obsidian/80 hover:border-emeraldTech hover:bg-emeraldTech/5'
            }`}
          >
            <Upload className="h-6 w-6 text-emeraldTech" />
            <span className="mt-2.5 text-xs font-semibold text-textPrimary">
              Klik atau seret file JPG / PNG / WEBP ke sini
            </span>
            <span className="mt-1 font-mono text-[11px] text-textSecondary">
              Otomatis dikompresi agar ringan · Tersimpan di browser &amp; siap Export HTML
            </span>
            <input
              id="amFileInput"
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              multiple
              onChange={(e) => {
                void processFiles(e.target.files);
                e.target.value = '';
              }}
              className="sr-only"
            />
          </label>
        </div>

        <div className="mt-4 rounded-xl border border-borderTech bg-obsidian p-4">
          <label
            htmlFor="amUrlInput"
            className="block font-mono text-xs text-textSecondary"
          >
            Atau Tempel Path / URL Gambar Langsung
          </label>
          <div className="mt-2 flex flex-col gap-2 sm:flex-row">
            <input
              id="amUrlInput"
              type="text"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleAddUrl();
                }
              }}
              placeholder="Contoh: assets/panel-dioda-page1.png atau https://..."
              className="flex-1 rounded-lg border border-borderTech bg-slateCard px-3.5 py-2 text-xs text-textPrimary placeholder:text-textSecondary/50 focus:border-emeraldTech focus:outline-none"
            />
            <button
              type="button"
              onClick={handleAddUrl}
              className="rounded-lg bg-emeraldTech px-4 py-2 text-xs font-semibold text-obsidian hover:bg-emeraldDim hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Pasang Gambar
            </button>
          </div>
        </div>

        <div className="mt-5">
          <div className="flex items-center justify-between gap-2">
            <h4 className="font-mono text-xs text-textSecondary">
              Daftar Media Aktif pada Proyek Terpilih
            </h4>
            <button
              type="button"
              onClick={onResetProject}
              className="font-mono text-[11px] text-textSecondary hover:text-emeraldTech underline cursor-pointer"
            >
              Reset proyek ini ke default
            </button>
          </div>

          <div className="mt-3 space-y-2.5">
            {activeMedia.map((item, idx) => {
              const sourceLabel = item.src
                ? item.src.startsWith('data:')
                  ? 'Uploaded Local Image (Embedded)'
                  : item.src
                : 'Blueprint Schematic Sheet';

              return (
                <div
                  key={`${item.id}-${idx}`}
                  className="flex items-center justify-between gap-3 rounded-lg border border-borderTech bg-obsidian p-2.5"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="h-11 w-16 shrink-0 overflow-hidden rounded border border-borderTech bg-slateCard flex items-center justify-center font-mono text-[10px] text-emeraldTech">
                      {isSafeImageSrc(item.src) ? (
                        <img
                          src={item.src}
                          alt={item.caption || 'Preview'}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <span>CAD/3D</span>
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-textPrimary">
                        {idx === 0 && (
                          <span className="text-emeraldTech font-mono mr-1.5">[COVER]</span>
                        )}
                        {item.caption || 'Asset'}
                      </p>
                      <p className="truncate font-mono text-[10px] text-textSecondary">
                        {sourceLabel}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onDeleteMediaItem(idx)}
                    aria-label={`Hapus ${item.caption}`}
                    className="inline-flex items-center gap-1 shrink-0 rounded border border-borderTech bg-slateCard px-2.5 py-1.5 font-mono text-[10px] text-textSecondary hover:border-rose-500/50 hover:text-rose-400 transition-colors cursor-pointer"
                  >
                    <Trash2 className="h-3 w-3" />
                    <span>Hapus</span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-borderTech pt-5">
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              disabled={isExporting}
              onClick={() => void handleExportHtmlClick()}
              className="inline-flex items-center gap-2 rounded-lg bg-emeraldTech px-4 py-2.5 text-xs font-semibold text-obsidian hover:bg-emeraldDim hover:text-white disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Download className="h-4 w-4" />
              <span>{isExporting ? 'Menyiapkan HTML...' : 'Export Updated HTML'}</span>
            </button>
            <button
              type="button"
              onClick={onExportJson}
              className="rounded-lg border border-borderTech bg-obsidian px-3.5 py-2.5 font-mono text-xs text-textPrimary hover:border-emeraldTech/50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Export JSON Map
            </button>
          </div>

          <button
            type="button"
            onClick={onResetAll}
            className="font-mono text-xs text-rose-400 hover:underline cursor-pointer"
          >
            Reset Semua Upload Lokal
          </button>
        </div>
      </div>
    </div>
  );
};
