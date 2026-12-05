import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { PortfolioProject, ProjectMediaItem } from '../types/portfolio';
import { MediaViewerBox } from './MediaViewerBox';

interface CaseStudyModalProps {
  project: PortfolioProject | null;
  mediaItems: ProjectMediaItem[];
  onClose: () => void;
  onManageAssets: (projectId: string) => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  project,
  mediaItems,
  onClose,
  onManageAssets,
}) => {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="csModalTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-40 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
    >
      <div className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-borderTech bg-slateCard p-6 shadow-2xl sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-borderTech pb-4">
          <div>
            <span className="font-mono text-xs text-emeraldTech tabular-nums">
              {project.categoryBadge} · {project.code} · {project.year}
            </span>
            <h3
              id="csModalTitle"
              className="mt-1 text-xl font-bold tracking-tight text-textPrimary sm:text-2xl"
            >
              {project.title}
            </h3>
            <p className="mt-0.5 text-xs text-textSecondary">{project.location}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal studi kasus"
            className="rounded-lg border border-borderTech bg-obsidian p-2 text-textSecondary hover:border-emeraldTech hover:text-textPrimary transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {project.watermarkNotice && (
          <div className="mt-4 rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-2.5 text-xs text-amber-200">
            {project.watermarkNotice}
          </div>
        )}

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {mediaItems.map((item) => (
            <figure key={item.id} className="space-y-1.5">
              <MediaViewerBox mediaItem={item} isModal />
              <figcaption className="text-[11px] text-textSecondary">
                {item.caption || 'Lampiran teknis proyek'}
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 border-t border-borderTech pt-6 md:grid-cols-12">
          <div className="md:col-span-7 space-y-2.5">
            <h4 className="font-mono text-xs text-emeraldTech">Scope &amp; Technical Overview</h4>
            <p className="text-sm leading-relaxed text-textSecondary">
              {project.description}
            </p>
          </div>
          <div className="md:col-span-5 rounded-xl border border-borderTech bg-obsidian p-4">
            <h4 className="font-mono text-xs text-textPrimary">Deliverables &amp; Specs</h4>
            <ul className="mt-3 space-y-2 text-xs text-textSecondary">
              {project.specs.map((spec, idx) => (
                <li key={idx} className="flex items-start gap-2 leading-snug">
                  <span className="font-mono text-emeraldTech shrink-0">·</span>
                  <span>{spec}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-borderTech pt-4">
          <button
            type="button"
            onClick={() => onManageAssets(project.id)}
            className="inline-flex items-center gap-2 rounded-lg border border-emeraldTech/40 bg-emeraldTech/10 px-4 py-2 font-mono text-xs text-emeraldTech hover:bg-emeraldTech/20 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Upload / Ganti Gambar Proyek Ini
          </button>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-emeraldTech px-5 py-2 text-xs font-semibold text-obsidian hover:bg-emeraldDim hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Tutup Preview
          </button>
        </div>
      </div>
    </div>
  );
};
