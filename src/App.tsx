import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Check, Copy, Upload } from 'lucide-react';
import { PROJECTS_DATA } from './data/projects';
import {
  CustomMediaMap,
  MediaPlacementMode,
  ProjectMediaItem,
  TrackFilter,
} from './types/portfolio';
import {
  copyTextSafe,
  getMediaForProject,
  getTotalCustomItemsCount,
  getTrackFromHash,
  loadCustomMediaFromStorage,
  persistCustomMedia,
} from './utils/portfolioHelpers';
import { exportJsonAssetMap, exportUpdatedHtml } from './utils/exportHtml';
import { MediaViewerBox } from './components/MediaViewerBox';
import { CaseStudyModal } from './components/CaseStudyModal';
import { AssetManagerModal } from './components/AssetManagerModal';

const FILTER_TABS: { key: TrackFilter; label: string }[] = [
  { key: 'all', label: `All (${PROJECTS_DATA.length})` },
  { key: 'ded', label: 'CAD & DED' },
  { key: '3d', label: '3D Visualization' },
  { key: 'graphic', label: 'Brand & Graphic Design' },
];

const TRACK_CARDS: { key: Exclude<TrackFilter, 'all'>; title: string }[] = [
  { key: 'ded', title: 'Track CAD & DED' },
  { key: '3d', title: 'Track 3D Visualization' },
  { key: 'graphic', title: 'Track Brand & Graphic' },
];

export default function App() {
  const [activeFilter, setActiveFilter] = useState<TrackFilter>(() => {
    return getTrackFromHash(window.location.hash) || 'all';
  });
  const [customMedia, setCustomMedia] = useState<CustomMediaMap>(() =>
    loadCustomMediaFromStorage()
  );
  const [caseStudyId, setCaseStudyId] = useState<string | null>(null);
  const [isAssetManagerOpen, setIsAssetManagerOpen] = useState(false);
  const [assetTargetId, setAssetTargetId] = useState<string>(PROJECTS_DATA[0].id);
  const [toastMessage, setToastMessage] = useState<string>('');
  const [isToastVisible, setIsToastVisible] = useState(false);
  const toastTimerRef = useRef<number | null>(null);

  // Quick Project Brief Form state
  const [briefName, setBriefName] = useState('');
  const [briefScope, setBriefScope] = useState(
    'CAD Drafting & DED (SLD / Panel / Shop Drawing)'
  );
  const [briefLocation, setBriefLocation] = useState('');
  const [briefTimeline, setBriefTimeline] = useState('');
  const [briefNotes, setBriefNotes] = useState('');
  const [copiedTrack, setCopiedTrack] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setIsToastVisible(true);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setIsToastVisible(false);
    }, 3200);
  }, []);

  // Scroll to #portfolio on initial mount if hash is a specialization track
  useEffect(() => {
    const initial = getTrackFromHash(window.location.hash);
    if (initial && initial !== 'all') {
      document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  // Sync hash changes (#ded, #3d, #graphic, #all) without breaking section anchor links
  useEffect(() => {
    const onHashChange = () => {
      const track = getTrackFromHash(window.location.hash);
      if (track) {
        setActiveFilter(track);
        document
          .getElementById('portfolio')
          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleSelectFilter = (next: TrackFilter) => {
    setActiveFilter(next);
    const targetHash = `#${next}`;
    if (window.location.hash !== targetHash) {
      window.history.replaceState(null, '', targetHash);
    }
  };

  const handleCopyTrackUrl = async (hashKey: Exclude<TrackFilter, 'all'>) => {
    const fullUrl = `${window.location.origin}${window.location.pathname}#${hashKey}`;
    const ok = await copyTextSafe(fullUrl);
    if (ok) {
      setCopiedTrack(hashKey);
      window.setTimeout(() => setCopiedTrack(null), 1800);
      showToast(`CV Track URL disalin: #${hashKey}`);
    } else {
      showToast(`Tautan Track: #${hashKey}`);
    }
  };

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return PROJECTS_DATA;
    return PROJECTS_DATA.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  const totalCustomCount = useMemo(
    () => getTotalCustomItemsCount(customMedia),
    [customMedia]
  );

  const selectedCaseStudyProject = useMemo(
    () => PROJECTS_DATA.find((p) => p.id === caseStudyId) || null,
    [caseStudyId]
  );

  const selectedAssetTargetProject = useMemo(
    () => PROJECTS_DATA.find((p) => p.id === assetTargetId) || PROJECTS_DATA[0],
    [assetTargetId]
  );

  const openAssetManagerFor = (projectId?: string) => {
    if (projectId) setAssetTargetId(projectId);
    setIsAssetManagerOpen(true);
  };

  const handleAttachMedia = (
    newItems: ProjectMediaItem[],
    mode: MediaPlacementMode
  ) => {
    const project = selectedAssetTargetProject;
    const existing = [...getMediaForProject(project, customMedia)];
    let nextMedia: ProjectMediaItem[];

    if (mode === 'replace') {
      nextMedia = newItems;
    } else if (mode === 'cover') {
      nextMedia = [newItems[0], ...existing.slice(1), ...newItems.slice(1)];
    } else {
      nextMedia = [...existing, ...newItems];
    }

    const updatedMap: CustomMediaMap = {
      ...customMedia,
      [project.id]: nextMedia,
    };
    setCustomMedia(updatedMap);
    const saved = persistCustomMedia(updatedMap);

    if (saved) {
      showToast(`Berhasil memasang ${newItems.length} file ke "${project.title}".`);
    } else {
      showToast(
        'Gambar terpasang di sesi aktif, tetapi kuota browser penuh. Segera klik "Export Updated HTML" untuk menyimpan.'
      );
    }
  };

  const handleDeleteMediaItem = (index: number) => {
    const project = selectedAssetTargetProject;
    const current = getMediaForProject(project, customMedia);
    const updated = current.filter((_, i) => i !== index);
    const nextMap = { ...customMedia };

    if (updated.length === 0) {
      delete nextMap[project.id];
    } else {
      nextMap[project.id] = updated;
    }

    setCustomMedia(nextMap);
    persistCustomMedia(nextMap);
    showToast('Item media dihapus.');
  };

  const handleResetProjectMedia = () => {
    const nextMap = { ...customMedia };
    delete nextMap[selectedAssetTargetProject.id];
    setCustomMedia(nextMap);
    persistCustomMedia(nextMap);
    showToast('Media proyek dikembalikan ke bawaan.');
  };

  const handleResetAllMedia = () => {
    setCustomMedia({});
    persistCustomMedia({});
    showToast('Semua unggahan lokal telah direset.');
  };

  const composeWhatsAppBriefText = () => {
    const name = briefName.trim() || 'Calon Klien';
    const location = briefLocation.trim() || '-';
    const timeline = briefTimeline.trim() || 'Fleksibel';
    const notes = briefNotes.trim() || '-';

    return [
      'Halo Mas Rizky Maulana, saya ingin mendiskusikan kebutuhan proyek:',
      '',
      `· Nama / Instansi: ${name}`,
      `· Layanan: ${briefScope}`,
      `· Lokasi / Objek: ${location}`,
      `· Target Timeline: ${timeline}`,
      `· Catatan Teknis: ${notes}`,
      '',
      'Dikirim melalui Portfolio Landing Page MRM.',
    ].join('\n');
  };

  const waUrl = `https://wa.me/6285111377217?text=${encodeURIComponent(
    composeWhatsAppBriefText()
  )}`;

  const handleCopyBrief = async () => {
    const ok = await copyTextSafe(composeWhatsAppBriefText());
    if (ok) {
      showToast('Teks project brief berhasil disalin ke clipboard.');
    }
  };

  return (
    <div className="min-h-screen text-textPrimary">
      {/* Non-blocking Toast Banner */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-6 right-6 z-50 max-w-sm rounded-lg border border-emeraldTech/40 bg-slateCard/95 px-4 py-3 text-xs text-textPrimary shadow-2xl backdrop-blur-md transition-all duration-200 ${
          isToastVisible
            ? 'opacity-100 translate-y-0'
            : 'pointer-events-none opacity-0 translate-y-2'
        }`}
      >
        <span className="font-medium">{toastMessage}</span>
      </div>

      {/* 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 border-b border-borderTech bg-obsidian/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
          <a
            href="#top"
            className="text-sm font-semibold tracking-tight text-textPrimary hover:text-emeraldTech transition-colors whitespace-nowrap shrink-0"
          >
            Muhammad Rizky Maulana
          </a>

          <nav className="hidden md:flex items-center gap-6 text-xs font-medium text-textSecondary">
            <a
              href="#portfolio"
              className="hover:text-emeraldTech transition-colors whitespace-nowrap shrink-0"
            >
              Selected Works
            </a>
            <a
              href="#cv-tracks"
              className="hover:text-emeraldTech transition-colors whitespace-nowrap shrink-0"
            >
              CV Tracks
            </a>
            <a
              href="#credentials"
              className="hover:text-emeraldTech transition-colors whitespace-nowrap shrink-0"
            >
              Capabilities
            </a>
            <a
              href="#brief-generator"
              className="hover:text-emeraldTech transition-colors whitespace-nowrap shrink-0"
            >
              Project Brief
            </a>
          </nav>

          <button
            type="button"
            onClick={() => openAssetManagerFor()}
            className="inline-flex items-center gap-2 rounded-lg border border-emeraldTech/40 bg-emeraldTech/10 px-4 py-2 font-mono text-xs font-medium text-emeraldTech hover:bg-emeraldTech/20 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Upload className="h-3.5 w-3.5" />
            <span>
              Asset Manager{totalCustomCount > 0 ? ` (${totalCustomCount})` : ''}
            </span>
          </button>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <section className="border-b border-borderTech py-14 sm:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
            <div className="lg:col-span-8 flex flex-col justify-center">
              <p className="font-mono text-xs text-emeraldTech">
                Malang, East Java · Available for Engineering &amp; Visual Projects
              </p>

              <h1 className="mt-4 text-3xl font-bold tracking-tight text-textPrimary sm:text-5xl sm:leading-[1.12] text-balance">
                Junior CAD Drafter,{' '}
                <span className="text-emeraldTech">3D Visualizer</span> &amp; Graphic Designer.
              </h1>

              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-textSecondary sm:text-base">
                Menggabungkan dasar kelistrikan industri dengan ketelitian gambar kerja teknis (
                <strong className="font-medium text-textPrimary">DED &amp; Shop Drawing</strong>),
                visualisasi struktur 3D, serta desain grafis korporat yang siap dieksekusi di
                lapangan maupun percetakan.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#portfolio"
                  className="inline-flex items-center justify-center rounded-lg bg-emeraldTech px-5 py-2.5 text-xs font-semibold text-obsidian hover:bg-emeraldDim hover:text-white transition-colors whitespace-nowrap shrink-0"
                >
                  Jelajahi Portofolio Proyek
                </a>
                <a
                  href="#brief-generator"
                  className="inline-flex items-center justify-center rounded-lg border border-borderTech bg-slateCard px-5 py-2.5 text-xs font-semibold text-textPrimary hover:border-emeraldTech/50 transition-colors whitespace-nowrap shrink-0"
                >
                  Buat Project Brief (WA)
                </a>
                <button
                  type="button"
                  onClick={() => openAssetManagerFor()}
                  className="inline-flex items-center justify-center rounded-lg border border-emeraldTech/35 bg-obsidian px-4 py-2.5 font-mono text-xs text-emeraldTech hover:bg-emeraldTech/10 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  + Input / Upload Aset Lokal
                </button>
              </div>
            </div>

            {/* Technical Identity Card */}
            <div className="lg:col-span-4">
              <div className="flex h-full flex-col justify-between rounded-xl border border-borderTech bg-slateCard/90 p-5">
                <div>
                  <div className="flex items-center justify-between border-b border-borderTech pb-3 font-mono text-[11px] text-textSecondary">
                    <span>Profile Specification</span>
                    <span className="text-emeraldTech tabular-nums">2026</span>
                  </div>

                  <dl className="mt-4 space-y-3 text-xs">
                    <div className="flex justify-between gap-4">
                      <dt className="font-mono text-textSecondary">Nama</dt>
                      <dd className="font-semibold text-textPrimary text-right">
                        Muhammad Rizky Maulana
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="font-mono text-textSecondary">Domisili</dt>
                      <dd className="text-textPrimary text-right">Malang, Jawa Timur</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="font-mono text-textSecondary">Pendidikan</dt>
                      <dd className="text-textPrimary text-right">
                        SMKN 2 Kota Probolinggo — TITL (2022)
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="font-mono text-textSecondary">WhatsApp</dt>
                      <dd className="font-mono text-emeraldTech text-right tabular-nums">
                        <a
                          href="https://wa.me/6285111377217"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:underline"
                        >
                          085111377217
                        </a>
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="font-mono text-textSecondary">Email</dt>
                      <dd className="font-mono text-textPrimary text-right">
                        <a
                          href="mailto:zzylaze@gmail.com"
                          className="hover:text-emeraldTech transition-colors"
                        >
                          zzylaze@gmail.com
                        </a>
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="font-mono text-textSecondary">Instagram</dt>
                      <dd className="font-mono text-textPrimary text-right">
                        <a
                          href="https://instagram.com/zzylaze"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-emeraldTech transition-colors"
                        >
                          @zzylaze
                        </a>
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-5 border-t border-borderTech pt-3.5">
                  <p className="font-mono text-[11px] text-textSecondary">Core Disciplines</p>
                  <p className="mt-1.5 font-mono text-xs text-textPrimary leading-relaxed">
                    AutoCAD &amp; DED · SLD &amp; Panel · 3D Modeling · CorelDRAW
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CV Track URLs Strip */}
        <section id="cv-tracks" className="border-b border-borderTech py-8">
          <div className="rounded-xl border border-borderTech bg-slateCard/75 p-5">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-mono text-xs text-emeraldTech">Direct CV Track Routing</p>
                <p className="mt-0.5 text-xs text-textSecondary">
                  Salin tautan khusus per spesialisasi untuk dicantumkan di CV atau lamaran kerja agar halaman langsung membuka kategori terkait:
                </p>
              </div>
              <span className="font-mono text-xs text-textSecondary shrink-0">
                Active Hash: <code className="text-emeraldTech">#{activeFilter}</code>
              </span>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {TRACK_CARDS.map((track) => (
                <div
                  key={track.key}
                  className="flex items-center justify-between gap-2 rounded-lg border border-borderTech bg-obsidian px-3.5 py-2.5"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-textPrimary">{track.title}</p>
                    <p className="truncate font-mono text-[11px] text-emeraldTech">
                      #{track.key}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => void handleCopyTrackUrl(track.key)}
                    className="inline-flex items-center gap-1.5 shrink-0 rounded-md border border-borderTech bg-slateCard px-3 py-1.5 font-mono text-[11px] text-textPrimary hover:border-emeraldTech hover:text-emeraldTech transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {copiedTrack === track.key ? (
                      <>
                        <Check className="h-3 w-3 text-emeraldTech" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Copy URL</span>
                      </>
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Portfolio Showcase Section */}
        <section id="portfolio" className="py-14 sm:py-16">
          <div className="flex flex-col gap-5 border-b border-borderTech pb-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="font-mono text-xs text-emeraldTech">Project Archive · 01–06</p>
              <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-textPrimary sm:text-3xl">
                Selected Works &amp; Technical Documentation
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter kategori proyek"
              className="flex flex-wrap items-center gap-2"
            >
              {FILTER_TABS.map((tab) => {
                const isActive = activeFilter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleSelectFilter(tab.key)}
                    className={`rounded-lg border px-4 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-emeraldTech text-obsidian border-emeraldTech'
                        : 'bg-slateCard text-textSecondary border-borderTech hover:text-textPrimary hover:border-emeraldTech/40'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-textSecondary">
            <p className="font-mono text-[11px] tabular-nums">
              Menampilkan {filteredProjects.length} dari {PROJECTS_DATA.length} proyek (#{activeFilter})
            </p>
            <button
              type="button"
              onClick={() => openAssetManagerFor()}
              className="font-mono text-[11px] text-emeraldTech hover:underline cursor-pointer"
            >
              Unggah atau ganti foto JPG/PNG ke kartu proyek →
            </button>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => {
              const mediaItems = getMediaForProject(project, customMedia);
              const coverMedia = mediaItems[0];

              return (
                <article
                  key={project.id}
                  className="group flex flex-col justify-between rounded-xl border border-borderTech bg-slateCard p-5 transition-all duration-200 hover:border-emeraldTech/50 hover:bg-slateElevated"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                      <span className="text-emeraldTech font-medium">
                        {project.categoryBadge}
                      </span>
                      <span className="text-textSecondary tabular-nums">
                        {project.code} · {project.year}
                      </span>
                    </div>

                    <div className="mt-3.5">
                      <MediaViewerBox mediaItem={coverMedia} />
                    </div>

                    <div className="mt-2.5 flex items-center justify-between gap-2 text-[11px] text-textSecondary">
                      <span className="truncate">
                        {coverMedia?.caption || project.title}
                      </span>
                      <span className="shrink-0 font-mono text-[11px] text-emeraldTech tabular-nums">
                        {mediaItems.length} asset
                      </span>
                    </div>

                    {project.watermarkNotice && (
                      <p className="mt-2 font-mono text-[11px] text-amber-300">
                        Watermarked Company Asset
                      </p>
                    )}

                    <h3 className="mt-3 text-base font-bold tracking-tight text-textPrimary group-hover:text-emeraldTech transition-colors">
                      {project.title}
                    </h3>
                    <p className="mt-0.5 font-mono text-xs text-emeraldTech/90">
                      {project.location}
                    </p>
                    <p className="mt-2.5 text-xs leading-relaxed text-textSecondary line-clamp-3">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-2 border-t border-borderTech pt-4">
                    <button
                      type="button"
                      onClick={() => setCaseStudyId(project.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-textPrimary hover:text-emeraldTech transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>Detail &amp; Case Study</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => openAssetManagerFor(project.id)}
                      className="rounded-md border border-borderTech bg-obsidian px-3 py-1.5 font-mono text-[11px] text-textSecondary hover:border-emeraldTech hover:text-emeraldTech transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      + Upload
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Education & Technical Capabilities */}
        <section id="credentials" className="border-t border-borderTech py-14 sm:py-16">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs text-emeraldTech">Background &amp; Capabilities</p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-textPrimary">
                Kompetensi Teknis &amp; Komunikasi Visual
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-textSecondary">
                Berbekal pendidikan{' '}
                <strong className="font-semibold text-textPrimary">
                  Teknik Instalasi Tenaga Listrik (TITL) — SMKN 2 Kota Probolinggo (Lulus 2022)
                </strong>
                , setiap gambar kerja dan materi visual disusun dengan pemahaman komponen nyata,
                dimensi fabrikasi, serta hierarki informasi yang jelas.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-borderTech bg-slateCard p-5">
                <div className="flex items-center justify-between font-mono text-[11px] text-emeraldTech">
                  <span>01. CAD &amp; Electrical DED</span>
                  <span className="text-textSecondary">2D Technical</span>
                </div>
                <h3 className="mt-2 text-base font-semibold text-textPrimary">
                  Shop Drawing, SLD &amp; Sheet Metal
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-textSecondary">
                  Penyusunan Single Line Diagram (SLD) PLTS &amp; ESS, siteplan array &amp; cable
                  tray, lembar kerja cutting &amp; bending plat, shop drawing panel distribusi
                  IP54, serta detail mounting busbar &amp; isolator.
                </p>
              </div>

              <div className="rounded-xl border border-borderTech bg-slateCard p-5">
                <div className="flex items-center justify-between font-mono text-[11px] text-emeraldTech">
                  <span>02. 3D Visualization</span>
                  <span className="text-textSecondary">Spatial &amp; Frame</span>
                </div>
                <h3 className="mt-2 text-base font-semibold text-textPrimary">
                  Pemodelan Rangka &amp; Landmark 3D
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-textSecondary">
                  Pemodelan 3D rangka struktur besi hollow (tampak isometrik, ortogonal, dan detail
                  sambungan) serta visualisasi 3D arsitektural ruang publik sebelum tahap konstruksi.
                </p>
              </div>

              <div className="rounded-xl border border-borderTech bg-slateCard p-5">
                <div className="flex items-center justify-between font-mono text-[11px] text-emeraldTech">
                  <span>03. Corporate &amp; Print Design</span>
                  <span className="text-textSecondary">Branding</span>
                </div>
                <h3 className="mt-2 text-base font-semibold text-textPrimary">
                  Marketing Collateral &amp; Corporate Gift
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-textSecondary">
                  Perancangan banner produk teknis, flyer pricelist komponen PLTS, kalender meja
                  eksekutif 12 halaman, dan suvenir korporat (payung VIP) yang konsisten dengan
                  identitas brand.
                </p>
              </div>

              <div className="rounded-xl border border-borderTech bg-slateCard p-5">
                <div className="flex items-center justify-between font-mono text-[11px] text-emeraldTech">
                  <span>04. Apparel &amp; Vector</span>
                  <span className="text-textSecondary">Production</span>
                </div>
                <h3 className="mt-2 text-base font-semibold text-textPrimary">
                  Grafis Vektor Siap Sablon &amp; Konveksi
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-textSecondary">
                  Pembuatan desain kaos/streetwear berbasis vektor (CorelDRAW), pengaturan ukuran
                  cetak presisi (cm/mm), pemisahan warna, dan mockup 2D siap produksi.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Project Brief Generator */}
        <section id="brief-generator" className="border-t border-borderTech py-14 sm:py-16">
          <div className="rounded-2xl border border-borderTech bg-slateCard p-6 sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="font-mono text-xs text-emeraldTech">
                  Quick Project Brief Generator
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-textPrimary">
                  Diskusi Proyek CAD, 3D, atau Desain Grafis
                </h2>
                <p className="mt-3 text-xs leading-relaxed text-textSecondary sm:text-sm">
                  Pilih jenis kebutuhan proyek di formulir samping, lalu sistem akan menyusun
                  ringkasan teknis otomatis dan mengarahkannya langsung ke WhatsApp{' '}
                  <strong className="font-mono text-emeraldTech">085111377217</strong>.
                </p>

                <div className="mt-6 space-y-2 border-t border-borderTech pt-5 text-xs text-textSecondary font-mono">
                  <p>
                    WA Direct: <span className="text-textPrimary">+62 851-1137-7217</span>
                  </p>
                  <p>
                    Email: <span className="text-textPrimary">zzylaze@gmail.com</span>
                  </p>
                  <p>
                    Instagram: <span className="text-textPrimary">@zzylaze</span>
                  </p>
                </div>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  void handleCopyBrief();
                }}
                className="lg:col-span-7 space-y-4"
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="briefName"
                      className="block font-mono text-xs text-textSecondary"
                    >
                      Nama / Perusahaan
                    </label>
                    <input
                      id="briefName"
                      type="text"
                      required
                      value={briefName}
                      onChange={(e) => setBriefName(e.target.value)}
                      placeholder="Contoh: Budi — PT Energi Nusantara"
                      className="mt-1.5 w-full rounded-lg border border-borderTech bg-obsidian px-3.5 py-2.5 text-xs text-textPrimary placeholder:text-textSecondary/50 focus:border-emeraldTech focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="briefScope"
                      className="block font-mono text-xs text-textSecondary"
                    >
                      Kategori Layanan
                    </label>
                    <select
                      id="briefScope"
                      value={briefScope}
                      onChange={(e) => setBriefScope(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-borderTech bg-obsidian px-3.5 py-2.5 text-xs text-textPrimary focus:border-emeraldTech focus:outline-none"
                    >
                      <option value="CAD Drafting & DED (SLD / Panel / Shop Drawing)">
                        CAD Drafting &amp; DED (SLD / Panel / Shop Drawing)
                      </option>
                      <option value="3D Visualization & Rangka Struktur">
                        3D Visualization &amp; Rangka Struktur
                      </option>
                      <option value="Brand & Graphic Design (Banner / Flyer / Kalender / Merchandise)">
                        Brand &amp; Graphic Design (Banner / Flyer / Kalender / Merchandise)
                      </option>
                      <option value="Apparel & Streetwear Vector Production">
                        Apparel &amp; Streetwear Vector Production
                      </option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="briefLocation"
                      className="block font-mono text-xs text-textSecondary"
                    >
                      Lokasi / Objek Proyek
                    </label>
                    <input
                      id="briefLocation"
                      type="text"
                      value={briefLocation}
                      onChange={(e) => setBriefLocation(e.target.value)}
                      placeholder="Contoh: Malang / Surabaya / Pasuruan"
                      className="mt-1.5 w-full rounded-lg border border-borderTech bg-obsidian px-3.5 py-2.5 text-xs text-textPrimary placeholder:text-textSecondary/50 focus:border-emeraldTech focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="briefTimeline"
                      className="block font-mono text-xs text-textSecondary"
                    >
                      Target Deadline
                    </label>
                    <input
                      id="briefTimeline"
                      type="text"
                      value={briefTimeline}
                      onChange={(e) => setBriefTimeline(e.target.value)}
                      placeholder="Contoh: Minggu depan / 5 hari kerja"
                      className="mt-1.5 w-full rounded-lg border border-borderTech bg-obsidian px-3.5 py-2.5 text-xs text-textPrimary placeholder:text-textSecondary/50 focus:border-emeraldTech focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="briefNotes"
                    className="block font-mono text-xs text-textSecondary"
                  >
                    Catatan Teknis / Spesifikasi Singkat
                  </label>
                  <textarea
                    id="briefNotes"
                    rows={3}
                    value={briefNotes}
                    onChange={(e) => setBriefNotes(e.target.value)}
                    placeholder="Tuliskan ukuran, kapasitas sistem, jumlah lembar gambar, atau referensi desain..."
                    className="mt-1.5 w-full rounded-lg border border-borderTech bg-obsidian px-3.5 py-2.5 text-xs text-textPrimary placeholder:text-textSecondary/50 focus:border-emeraldTech focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      showToast('Membuka WhatsApp dengan ringkasan project brief...')
                    }
                    className="inline-flex items-center gap-2 rounded-lg bg-emeraldTech px-5 py-2.5 text-xs font-semibold text-obsidian hover:bg-emeraldDim hover:text-white transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Kirim Brief ke WhatsApp (085111377217)</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => void handleCopyBrief()}
                    className="rounded-lg border border-borderTech bg-obsidian px-4 py-2.5 font-mono text-xs text-textSecondary hover:border-emeraldTech/50 hover:text-textPrimary transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Salin Teks Brief
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-borderTech bg-obsidian/90 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 text-xs text-textSecondary sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p className="tabular-nums">
            © {new Date().getFullYear()} Muhammad Rizky Maulana · Malang, East Java
          </p>
          <div className="flex flex-wrap items-center gap-4 font-mono text-[11px]">
            <a href="#ded" className="hover:text-emeraldTech transition-colors">
              #ded
            </a>
            <a href="#3d" className="hover:text-emeraldTech transition-colors">
              #3d
            </a>
            <a href="#graphic" className="hover:text-emeraldTech transition-colors">
              #graphic
            </a>
            <a
              href="mailto:zzylaze@gmail.com"
              className="hover:text-emeraldTech transition-colors"
            >
              zzylaze@gmail.com
            </a>
          </div>
        </div>
      </footer>

      {/* Case Study Modal */}
      <CaseStudyModal
        project={selectedCaseStudyProject}
        mediaItems={
          selectedCaseStudyProject
            ? getMediaForProject(selectedCaseStudyProject, customMedia)
            : []
        }
        onClose={() => setCaseStudyId(null)}
        onManageAssets={(projectId) => {
          setCaseStudyId(null);
          openAssetManagerFor(projectId);
        }}
      />

      {/* Asset Manager Modal */}
      <AssetManagerModal
        isOpen={isAssetManagerOpen}
        projects={PROJECTS_DATA}
        targetProjectId={selectedAssetTargetProject.id}
        activeMedia={getMediaForProject(selectedAssetTargetProject, customMedia)}
        onSelectProject={(id) => setAssetTargetId(id)}
        onClose={() => setIsAssetManagerOpen(false)}
        onAttachMedia={handleAttachMedia}
        onDeleteMediaItem={handleDeleteMediaItem}
        onResetProject={handleResetProjectMedia}
        onResetAll={handleResetAllMedia}
        onExportHtml={async () => {
          await exportUpdatedHtml(PROJECTS_DATA, customMedia);
          showToast('File HTML terbaru dengan seluruh aset terpasang berhasil diunduh!');
        }}
        onExportJson={() => {
          exportJsonAssetMap(PROJECTS_DATA, customMedia);
          showToast('JSON Asset Map berhasil diunduh.');
        }}
        onNotify={showToast}
      />
    </div>
  );
}
