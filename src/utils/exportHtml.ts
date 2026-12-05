import { CustomMediaMap, PortfolioProject } from '../types/portfolio';
import { getMediaForProject, triggerFileDownload } from './portfolioHelpers';

async function inlineLocalAssetUrl(src: string): Promise<string> {
  if (!src || !src.startsWith('/src/assets/')) return src;
  try {
    const res = await fetch(src);
    if (!res.ok) return src;
    const blob = await res.blob();
    return await new Promise<string>((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(typeof reader.result === 'string' ? reader.result : src);
      reader.onerror = () => resolve(src);
      reader.readAsDataURL(blob);
    });
  } catch {
    return src;
  }
}

export async function buildStandaloneExportHtml(
  projects: PortfolioProject[],
  customMedia: CustomMediaMap
): Promise<string> {
  const bakedProjects = await Promise.all(
    projects.map(async (proj) => {
      const activeMedia = getMediaForProject(proj, customMedia);
      const inlinedMedia = await Promise.all(
        activeMedia.map(async (m) => ({
          ...m,
          src: await inlineLocalAssetUrl(m.src),
        }))
      );
      return {
        ...proj,
        media: inlinedMedia,
      };
    })
  );

  const serializedData = JSON.stringify(bakedProjects, null, 2).replace(
    /<\/script/gi,
    '<\\/script'
  );

  return `<!DOCTYPE html>
<html lang="id" class="dark scroll-smooth">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Muhammad Rizky Maulana — Junior CAD Drafter, 3D Visualizer &amp; Graphic Designer</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      darkMode: 'class',
      theme: {
        extend: {
          fontFamily: {
            sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
            mono: ['"JetBrains Mono"', 'monospace'],
          },
          colors: {
            obsidian: '#0B0F14',
            slateCard: '#111827',
            slateElevated: '#161F30',
            borderTech: '#1F2937',
            emeraldTech: '#10B981',
            emeraldDim: '#059669',
            textPrimary: '#F3F4F6',
            textSecondary: '#9CA3AF',
          },
        },
      },
    };
  </script>
  <style>
    .blueprint-grid {
      background-color: #0B0F14;
      background-image:
        linear-gradient(to right, rgba(16, 185, 129, 0.045) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(16, 185, 129, 0.045) 1px, transparent 1px),
        linear-gradient(to right, rgba(255, 255, 255, 0.02) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(255, 255, 255, 0.02) 1px, transparent 1px);
      background-size: 96px 96px, 96px 96px, 24px 24px, 24px 24px;
    }
    .tabular-nums { font-variant-numeric: tabular-nums; }
  </style>
</head>
<body class="blueprint-grid text-textPrimary font-sans antialiased selection:bg-emeraldTech/25 selection:text-emeraldTech">
  <div id="toast" role="status" aria-live="polite" class="fixed bottom-6 right-6 z-50 pointer-events-none opacity-0 translate-y-2 transition-all duration-200 max-w-sm rounded-lg border border-emeraldTech/40 bg-slateCard/95 px-4 py-3 text-xs text-textPrimary shadow-2xl backdrop-blur-md">
    <span id="toastMessage" class="font-medium"></span>
  </div>
  <header class="sticky top-0 z-30 border-b border-borderTech bg-obsidian/90 backdrop-blur-md">
    <div class="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
      <a href="#top" class="text-sm font-semibold tracking-tight text-textPrimary hover:text-emeraldTech transition-colors whitespace-nowrap shrink-0">Muhammad Rizky Maulana</a>
      <nav class="hidden md:flex items-center gap-6 text-xs font-medium text-textSecondary">
        <a href="#portfolio" class="hover:text-emeraldTech transition-colors whitespace-nowrap shrink-0">Selected Works</a>
        <a href="#cv-tracks" class="hover:text-emeraldTech transition-colors whitespace-nowrap shrink-0">CV Tracks</a>
        <a href="#credentials" class="hover:text-emeraldTech transition-colors whitespace-nowrap shrink-0">Capabilities</a>
        <a href="#brief-generator" class="hover:text-emeraldTech transition-colors whitespace-nowrap shrink-0">Project Brief</a>
      </nav>
      <button type="button" id="openAssetManagerHeaderBtn" class="inline-flex items-center gap-2 rounded-lg border border-emeraldTech/40 bg-emeraldTech/10 px-3.5 py-2 font-mono text-xs font-medium text-emeraldTech hover:bg-emeraldTech/20 transition-colors cursor-pointer whitespace-nowrap shrink-0">
        <span>Asset Manager</span>
        <span id="customAssetBadge" class="hidden font-mono text-[10px] font-bold tabular-nums">0</span>
      </button>
    </div>
  </header>
  <main id="top" class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <section class="border-b border-borderTech py-14 sm:py-20">
      <div class="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
        <div class="lg:col-span-8 flex flex-col justify-center">
          <p class="font-mono text-xs text-emeraldTech">Malang, East Java · Available for Engineering &amp; Visual Projects</p>
          <h1 class="mt-4 text-3xl font-bold tracking-tight text-textPrimary sm:text-5xl sm:leading-[1.12] text-balance">
            Junior CAD Drafter, <span class="text-emeraldTech">3D Visualizer</span> &amp; Graphic Designer.
          </h1>
          <p class="mt-5 max-w-2xl text-sm leading-relaxed text-textSecondary sm:text-base">
            Menggabungkan dasar kelistrikan industri dengan ketelitian gambar kerja teknis (<strong class="font-medium text-textPrimary">DED &amp; Shop Drawing</strong>), visualisasi struktur 3D, serta desain grafis korporat yang siap dieksekusi di lapangan maupun percetakan.
          </p>
          <div class="mt-8 flex flex-wrap items-center gap-3">
            <a href="#portfolio" class="inline-flex items-center justify-center rounded-lg bg-emeraldTech px-5 py-2.5 text-xs font-semibold text-obsidian hover:bg-emeraldDim hover:text-white transition-colors">Jelajahi Portofolio Proyek</a>
            <a href="#brief-generator" class="inline-flex items-center justify-center rounded-lg border border-borderTech bg-slateCard px-5 py-2.5 text-xs font-semibold text-textPrimary hover:border-emeraldTech/50 transition-colors">Buat Project Brief (WA)</a>
          </div>
        </div>
        <div class="lg:col-span-4">
          <div class="h-full rounded-xl border border-borderTech bg-slateCard/90 p-5 flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between border-b border-borderTech pb-3 font-mono text-[11px] text-textSecondary">
                <span>Profile Specification</span>
                <span class="text-emeraldTech">2026</span>
              </div>
              <dl class="mt-4 space-y-3 text-xs">
                <div class="flex justify-between gap-4"><dt class="font-mono text-textSecondary">Nama</dt><dd class="font-semibold text-textPrimary text-right">Muhammad Rizky Maulana</dd></div>
                <div class="flex justify-between gap-4"><dt class="font-mono text-textSecondary">Domisili</dt><dd class="text-textPrimary text-right">Malang, Jawa Timur</dd></div>
                <div class="flex justify-between gap-4"><dt class="font-mono text-textSecondary">Pendidikan</dt><dd class="text-textPrimary text-right">SMKN 2 Kota Probolinggo — TITL (2022)</dd></div>
                <div class="flex justify-between gap-4"><dt class="font-mono text-textSecondary">WhatsApp</dt><dd class="font-mono text-emeraldTech text-right"><a href="https://wa.me/6285111377217" target="_blank" rel="noopener noreferrer" class="hover:underline">085111377217</a></dd></div>
                <div class="flex justify-between gap-4"><dt class="font-mono text-textSecondary">Email</dt><dd class="font-mono text-textPrimary text-right"><a href="mailto:zzylaze@gmail.com" class="hover:text-emeraldTech">zzylaze@gmail.com</a></dd></div>
                <div class="flex justify-between gap-4"><dt class="font-mono text-textSecondary">Instagram</dt><dd class="font-mono text-textPrimary text-right"><a href="https://instagram.com/zzylaze" target="_blank" rel="noopener noreferrer" class="hover:text-emeraldTech">@zzylaze</a></dd></div>
              </dl>
            </div>
            <div class="mt-5 border-t border-borderTech pt-3.5 text-xs text-textSecondary font-mono">
              AutoCAD / DED · SLD &amp; Panel · 3D Modeling · CorelDRAW
            </div>
          </div>
        </div>
      </div>
    </section>
    <section id="cv-tracks" class="border-b border-borderTech py-8">
      <div class="rounded-xl border border-borderTech bg-slateCard/75 p-5">
        <div class="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p class="font-mono text-xs text-emeraldTech">Direct CV Track Routing</p>
            <p class="mt-0.5 text-xs text-textSecondary">Salin tautan khusus per spesialisasi untuk dicantumkan di CV atau lamaran kerja:</p>
          </div>
          <span class="font-mono text-xs text-textSecondary">Active Track: <code id="currentHashLabel" class="text-emeraldTech">#all</code></span>
        </div>
        <div class="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div class="flex items-center justify-between gap-2 rounded-lg border border-borderTech bg-obsidian px-3.5 py-2.5">
            <div class="min-w-0"><p class="text-xs font-semibold text-textPrimary">Track CAD &amp; DED</p><p class="truncate font-mono text-[11px] text-emeraldTech">#ded</p></div>
            <button type="button" data-copy-hash="ded" class="copy-track-btn shrink-0 rounded-md border border-borderTech bg-slateCard px-2.5 py-1.5 font-mono text-[11px] text-textPrimary hover:border-emeraldTech hover:text-emeraldTech cursor-pointer">Copy URL</button>
          </div>
          <div class="flex items-center justify-between gap-2 rounded-lg border border-borderTech bg-obsidian px-3.5 py-2.5">
            <div class="min-w-0"><p class="text-xs font-semibold text-textPrimary">Track 3D Visualization</p><p class="truncate font-mono text-[11px] text-emeraldTech">#3d</p></div>
            <button type="button" data-copy-hash="3d" class="copy-track-btn shrink-0 rounded-md border border-borderTech bg-slateCard px-2.5 py-1.5 font-mono text-[11px] text-textPrimary hover:border-emeraldTech hover:text-emeraldTech cursor-pointer">Copy URL</button>
          </div>
          <div class="flex items-center justify-between gap-2 rounded-lg border border-borderTech bg-obsidian px-3.5 py-2.5">
            <div class="min-w-0"><p class="text-xs font-semibold text-textPrimary">Track Brand &amp; Graphic</p><p class="truncate font-mono text-[11px] text-emeraldTech">#graphic</p></div>
            <button type="button" data-copy-hash="graphic" class="copy-track-btn shrink-0 rounded-md border border-borderTech bg-slateCard px-2.5 py-1.5 font-mono text-[11px] text-textPrimary hover:border-emeraldTech hover:text-emeraldTech cursor-pointer">Copy URL</button>
          </div>
        </div>
      </div>
    </section>
    <section id="portfolio" class="py-14 sm:py-16">
      <div class="flex flex-col gap-5 border-b border-borderTech pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p class="font-mono text-xs text-emeraldTech">Project Archive · 01–06</p>
          <h2 class="mt-1.5 text-2xl font-bold tracking-tight text-textPrimary sm:text-3xl">Selected Works &amp; Technical Documentation</h2>
        </div>
        <div id="filterTabs" role="tablist" class="flex flex-wrap items-center gap-2">
          <button type="button" role="tab" data-filter="all" aria-selected="true" class="filter-tab rounded-lg border px-3.5 py-2 text-xs font-semibold cursor-pointer bg-emeraldTech text-obsidian border-emeraldTech">All (6)</button>
          <button type="button" role="tab" data-filter="ded" aria-selected="false" class="filter-tab rounded-lg border px-3.5 py-2 text-xs font-semibold cursor-pointer bg-slateCard text-textSecondary border-borderTech">CAD &amp; DED</button>
          <button type="button" role="tab" data-filter="3d" aria-selected="false" class="filter-tab rounded-lg border px-3.5 py-2 text-xs font-semibold cursor-pointer bg-slateCard text-textSecondary border-borderTech">3D Visualization</button>
          <button type="button" role="tab" data-filter="graphic" aria-selected="false" class="filter-tab rounded-lg border px-3.5 py-2 text-xs font-semibold cursor-pointer bg-slateCard text-textSecondary border-borderTech">Brand &amp; Graphic Design</button>
        </div>
      </div>
      <div class="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-textSecondary">
        <p id="projectCountInfo" class="font-mono text-[11px] tabular-nums"></p>
      </div>
      <div id="projectsGrid" class="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"></div>
    </section>
    <section id="credentials" class="border-t border-borderTech py-14 sm:py-16">
      <div class="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div class="lg:col-span-4">
          <p class="font-mono text-xs text-emeraldTech">Background &amp; Capabilities</p>
          <h2 class="mt-2 text-2xl font-bold tracking-tight text-textPrimary">Kompetensi Teknis &amp; Komunikasi Visual</h2>
          <p class="mt-3 text-sm leading-relaxed text-textSecondary">
            Berbekal pendidikan <strong class="font-semibold text-textPrimary">Teknik Instalasi Tenaga Listrik (TITL) — SMKN 2 Kota Probolinggo (Lulus 2022)</strong>, setiap gambar kerja dan materi visual disusun dengan pemahaman komponen nyata, dimensi fabrikasi, serta hierarki informasi yang jelas.
          </p>
        </div>
        <div class="lg:col-span-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div class="rounded-xl border border-borderTech bg-slateCard p-5">
            <div class="flex items-center justify-between font-mono text-[11px] text-emeraldTech"><span>01. CAD &amp; Electrical DED</span><span>2D Technical</span></div>
            <h3 class="mt-2 text-base font-semibold text-textPrimary">Shop Drawing, SLD &amp; Sheet Metal</h3>
            <p class="mt-2 text-xs leading-relaxed text-textSecondary">Penyusunan Single Line Diagram (SLD) PLTS &amp; ESS, siteplan array &amp; cable tray, lembar kerja cutting &amp; bending plat, shop drawing panel distribusi IP54, serta detail mounting busbar &amp; isolator.</p>
          </div>
          <div class="rounded-xl border border-borderTech bg-slateCard p-5">
            <div class="flex items-center justify-between font-mono text-[11px] text-emeraldTech"><span>02. 3D Visualization</span><span>Spatial &amp; Frame</span></div>
            <h3 class="mt-2 text-base font-semibold text-textPrimary">Pemodelan Rangka &amp; Landmark 3D</h3>
            <p class="mt-2 text-xs leading-relaxed text-textSecondary">Pemodelan 3D rangka struktur besi hollow (tampak isometrik, ortogonal, dan detail sambungan) serta visualisasi 3D arsitektural ruang publik sebelum tahap konstruksi.</p>
          </div>
          <div class="rounded-xl border border-borderTech bg-slateCard p-5">
            <div class="flex items-center justify-between font-mono text-[11px] text-emeraldTech"><span>03. Corporate &amp; Print Design</span><span>Branding</span></div>
            <h3 class="mt-2 text-base font-semibold text-textPrimary">Marketing Collateral &amp; Corporate Gift</h3>
            <p class="mt-2 text-xs leading-relaxed text-textSecondary">Perancangan banner produk teknis, flyer pricelist komponen PLTS, kalender meja eksekutif 12 halaman, dan suvenir korporat (payung VIP) yang konsisten dengan identitas brand.</p>
          </div>
          <div class="rounded-xl border border-borderTech bg-slateCard p-5">
            <div class="flex items-center justify-between font-mono text-[11px] text-emeraldTech"><span>04. Apparel &amp; Vector</span><span>Production</span></div>
            <h3 class="mt-2 text-base font-semibold text-textPrimary">Grafis Vektor Siap Sablon &amp; Konveksi</h3>
            <p class="mt-2 text-xs leading-relaxed text-textSecondary">Pembuatan desain kaos/streetwear berbasis vektor (CorelDRAW), pengaturan ukuran cetak presisi (cm/mm), pemisahan warna, dan mockup 2D siap produksi.</p>
          </div>
        </div>
      </div>
    </section>
    <section id="brief-generator" class="border-t border-borderTech py-14 sm:py-16">
      <div class="rounded-2xl border border-borderTech bg-slateCard p-6 sm:p-8 lg:p-10">
        <div class="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div class="lg:col-span-5">
            <p class="font-mono text-xs text-emeraldTech">Quick Project Brief Generator</p>
            <h2 class="mt-2 text-2xl font-bold tracking-tight text-textPrimary">Diskusi Proyek CAD, 3D, atau Desain Grafis</h2>
            <p class="mt-3 text-xs leading-relaxed text-textSecondary sm:text-sm">Pilih jenis kebutuhan proyek di formulir samping, lalu sistem akan menyusun ringkasan teknis otomatis dan mengarahkannya langsung ke WhatsApp <strong class="font-mono text-emeraldTech">085111377217</strong>.</p>
            <div class="mt-6 space-y-2 border-t border-borderTech pt-5 text-xs text-textSecondary font-mono">
              <p>WA Direct: <span class="text-textPrimary">+62 851-1137-7217</span></p>
              <p>Email: <span class="text-textPrimary">zzylaze@gmail.com</span></p>
              <p>Instagram: <span class="text-textPrimary">@zzylaze</span></p>
            </div>
          </div>
          <form id="briefForm" class="lg:col-span-7 space-y-4">
            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div><label for="briefName" class="block font-mono text-[11px] text-textSecondary">Nama / Perusahaan</label><input id="briefName" type="text" required placeholder="Contoh: Budi — PT Energi Nusantara" class="mt-1.5 w-full rounded-lg border border-borderTech bg-obsidian px-3.5 py-2.5 text-xs text-textPrimary focus:border-emeraldTech focus:outline-none" /></div>
              <div><label for="briefScope" class="block font-mono text-[11px] text-textSecondary">Kategori Layanan</label><select id="briefScope" class="mt-1.5 w-full rounded-lg border border-borderTech bg-obsidian px-3.5 py-2.5 text-xs text-textPrimary focus:border-emeraldTech focus:outline-none"><option value="CAD Drafting & DED (SLD / Panel / Shop Drawing)">CAD Drafting &amp; DED (SLD / Panel / Shop Drawing)</option><option value="3D Visualization & Rangka Struktur">3D Visualization &amp; Rangka Struktur</option><option value="Brand & Graphic Design (Banner / Flyer / Kalender / Merchandise)">Brand &amp; Graphic Design (Banner / Flyer / Kalender / Merchandise)</option><option value="Apparel & Streetwear Vector Production">Apparel &amp; Streetwear Vector Production</option></select></div>
            </div>
            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div><label for="briefLocation" class="block font-mono text-[11px] text-textSecondary">Lokasi / Objek Proyek</label><input id="briefLocation" type="text" placeholder="Contoh: Malang / Surabaya / Pasuruan" class="mt-1.5 w-full rounded-lg border border-borderTech bg-obsidian px-3.5 py-2.5 text-xs text-textPrimary focus:border-emeraldTech focus:outline-none" /></div>
              <div><label for="briefTimeline" class="block font-mono text-[11px] text-textSecondary">Target Deadline</label><input id="briefTimeline" type="text" placeholder="Contoh: Minggu depan / 5 hari kerja" class="mt-1.5 w-full rounded-lg border border-borderTech bg-obsidian px-3.5 py-2.5 text-xs text-textPrimary focus:border-emeraldTech focus:outline-none" /></div>
            </div>
            <div><label for="briefNotes" class="block font-mono text-[11px] text-textSecondary">Catatan Teknis</label><textarea id="briefNotes" rows="3" placeholder="Tuliskan ukuran, kapasitas sistem, jumlah lembar gambar, atau referensi desain..." class="mt-1.5 w-full rounded-lg border border-borderTech bg-obsidian px-3.5 py-2.5 text-xs text-textPrimary focus:border-emeraldTech focus:outline-none"></textarea></div>
            <div class="flex flex-wrap items-center gap-3 pt-1">
              <button type="submit" class="inline-flex items-center gap-2 rounded-lg bg-emeraldTech px-5 py-2.5 text-xs font-semibold text-obsidian hover:bg-emeraldDim hover:text-white cursor-pointer">Kirim Brief ke WhatsApp →</button>
              <button type="button" id="copyBriefTextBtn" class="rounded-lg border border-borderTech bg-obsidian px-4 py-2.5 font-mono text-xs text-textSecondary hover:border-emeraldTech/50 hover:text-textPrimary cursor-pointer">Salin Teks Brief</button>
            </div>
          </form>
        </div>
      </div>
    </section>
  </main>
  <footer class="border-t border-borderTech bg-obsidian/90 py-8">
    <div class="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 text-xs text-textSecondary sm:flex-row sm:items-center sm:px-6 lg:px-8">
      <p>© <span id="footerYear" class="tabular-nums">2026</span> Muhammad Rizky Maulana · Malang, East Java</p>
      <div class="flex flex-wrap items-center gap-4 font-mono text-[11px]">
        <a href="#ded" class="hover:text-emeraldTech">#ded</a>
        <a href="#3d" class="hover:text-emeraldTech">#3d</a>
        <a href="#graphic" class="hover:text-emeraldTech">#graphic</a>
        <a href="mailto:zzylaze@gmail.com" class="hover:text-emeraldTech">zzylaze@gmail.com</a>
      </div>
    </div>
  </footer>
  <div id="caseStudyModal" role="dialog" aria-modal="true" class="fixed inset-0 z-40 hidden items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
    <div class="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-borderTech bg-slateCard p-6 shadow-2xl sm:p-8">
      <div class="flex items-start justify-between gap-4 border-b border-borderTech pb-4">
        <div>
          <span id="csModalTag" class="font-mono text-[11px] text-emeraldTech"></span>
          <h3 id="csModalTitle" class="mt-1 text-xl font-bold text-textPrimary sm:text-2xl"></h3>
          <p id="csModalClient" class="mt-0.5 text-xs text-textSecondary"></p>
        </div>
        <button type="button" id="closeCsModalBtn" class="rounded-lg border border-borderTech bg-obsidian px-3 py-1.5 text-xs text-textSecondary hover:border-emeraldTech hover:text-textPrimary cursor-pointer">✕</button>
      </div>
      <div id="csModalWatermarkNotice" class="mt-4 hidden rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-2.5 text-xs text-amber-200"></div>
      <div id="csModalGallery" class="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2"></div>
      <div class="mt-6 grid grid-cols-1 gap-6 border-t border-borderTech pt-6 md:grid-cols-12">
        <div class="md:col-span-7 space-y-3"><h4 class="font-mono text-xs text-emeraldTech">Scope &amp; Technical Overview</h4><p id="csModalDescription" class="text-sm leading-relaxed text-textSecondary"></p></div>
        <div class="md:col-span-5 rounded-xl border border-borderTech bg-obsidian p-4"><h4 class="font-mono text-xs text-textPrimary">Deliverables &amp; Specs</h4><ul id="csModalSpecs" class="mt-3 space-y-2 text-xs text-textSecondary"></ul></div>
      </div>
      <div class="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-borderTech pt-4">
        <button type="button" id="csModalManageAssetBtn" class="inline-flex items-center gap-2 rounded-lg border border-emeraldTech/40 bg-emeraldTech/10 px-4 py-2 font-mono text-xs text-emeraldTech hover:bg-emeraldTech/20 cursor-pointer">Upload / Ganti Gambar Proyek Ini</button>
        <button type="button" id="csModalDoneBtn" class="rounded-lg bg-emeraldTech px-5 py-2 text-xs font-semibold text-obsidian hover:bg-emeraldDim hover:text-white cursor-pointer">Tutup Preview</button>
      </div>
    </div>
  </div>
  <div id="assetManagerModal" role="dialog" aria-modal="true" class="fixed inset-0 z-50 hidden items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
    <div class="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-emeraldTech/35 bg-slateCard p-6 shadow-2xl sm:p-8">
      <div class="flex items-start justify-between gap-4 border-b border-borderTech pb-4">
        <div>
          <span class="font-mono text-[11px] text-emeraldTech">Local Asset Manager</span>
          <h3 class="mt-1 text-xl font-bold text-textPrimary">Asset Manager &amp; Media Uploader</h3>
          <p class="mt-0.5 text-xs text-textSecondary">Unggah file JPG/PNG/WEBP ke kartu proyek mana pun, lalu klik Export Updated HTML untuk menyimpan file portabelnya.</p>
        </div>
        <button type="button" id="closeAssetManagerBtn" class="rounded-lg border border-borderTech bg-obsidian px-3 py-1.5 text-xs text-textSecondary hover:border-emeraldTech hover:text-textPrimary cursor-pointer">✕</button>
      </div>
      <div class="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div><label for="amProjectSelect" class="block font-mono text-[11px] text-textSecondary">1. Pilih Proyek Target</label><select id="amProjectSelect" class="mt-1.5 w-full rounded-lg border border-borderTech bg-obsidian px-3.5 py-2.5 text-xs text-textPrimary"></select></div>
        <div><label for="amModeSelect" class="block font-mono text-[11px] text-textSecondary">2. Mode Penempatan Gambar</label><select id="amModeSelect" class="mt-1.5 w-full rounded-lg border border-borderTech bg-obsidian px-3.5 py-2.5 text-xs text-textPrimary"><option value="append">Tambahkan ke Galeri Proyek</option><option value="cover">Jadikan Foto Utama (Cover Card)</option><option value="replace">Ganti Seluruh Gambar Proyek Ini</option></select></div>
      </div>
      <div class="mt-4">
        <label for="amFileInput" id="amDropzone" class="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-borderTech bg-obsidian/80 px-4 py-7 text-center hover:border-emeraldTech">
          <span class="text-xs font-semibold text-textPrimary">Klik atau seret file JPG / PNG / WEBP ke sini</span>
          <span class="mt-1 font-mono text-[11px] text-textSecondary">Otomatis dikompresi agar ringan · Siap Export HTML</span>
          <input id="amFileInput" type="file" accept="image/jpeg,image/png,image/webp,image/gif" multiple class="sr-only" />
        </label>
      </div>
      <div class="mt-4 rounded-xl border border-borderTech bg-obsidian p-4">
        <label for="amUrlInput" class="block font-mono text-[11px] text-textSecondary">Atau Tempel Path / URL Gambar Langsung</label>
        <div class="mt-2 flex flex-col gap-2 sm:flex-row">
          <input id="amUrlInput" type="text" placeholder="Contoh: assets/panel-dioda-page1.png atau https://..." class="flex-1 rounded-lg border border-borderTech bg-slateCard px-3.5 py-2 text-xs text-textPrimary" />
          <button type="button" id="amAddUrlBtn" class="rounded-lg bg-emeraldTech px-4 py-2 text-xs font-semibold text-obsidian hover:bg-emeraldDim hover:text-white cursor-pointer shrink-0">Pasang Gambar</button>
        </div>
      </div>
      <div class="mt-5">
        <div class="flex items-center justify-between"><h4 class="font-mono text-[11px] text-textSecondary">Daftar Media Aktif</h4><button type="button" id="amResetProjectBtn" class="font-mono text-[11px] text-textSecondary hover:text-emeraldTech underline cursor-pointer">Reset proyek ini ke default</button></div>
        <div id="amMediaList" class="mt-3 space-y-2.5"></div>
      </div>
      <div class="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-borderTech pt-5">
        <div class="flex flex-wrap items-center gap-2.5">
          <button type="button" id="exportUpdatedHtmlBtn" class="rounded-lg bg-emeraldTech px-4 py-2.5 text-xs font-semibold text-obsidian hover:bg-emeraldDim hover:text-white cursor-pointer">Export Updated HTML</button>
          <button type="button" id="exportJsonMapBtn" class="rounded-lg border border-borderTech bg-obsidian px-3.5 py-2.5 font-mono text-xs text-textPrimary hover:border-emeraldTech/50 cursor-pointer">Export JSON Map</button>
        </div>
        <button type="button" id="amResetAllBtn" class="font-mono text-xs text-rose-400 hover:underline cursor-pointer">Reset Semua Upload Lokal</button>
      </div>
    </div>
  </div>
  <script>
    // __PROJECTS_DATA_START__
    const PROJECTS_DATA = ${serializedData};
    // __PROJECTS_DATA_END__
    const STORAGE_KEY = 'mrm_dark_portfolio_assets_v2';
    const VALID_TRACK_HASHES = ['all', 'ded', '3d', 'graphic'];
    let appState = { activeFilter: 'all', customMedia: {}, currentCaseStudyId: null, assetManagerTargetId: PROJECTS_DATA[0].id };
    function loadCustomMediaFromStorage() { try { const r = localStorage.getItem(STORAGE_KEY); return r ? JSON.parse(r) : {}; } catch { return {}; } }
    function persistCustomMedia() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(appState.customMedia)); return true; } catch { return false; } }
    function getMediaForProject(p) { const c = appState.customMedia[p.id]; return Array.isArray(c) && c.length > 0 ? c : p.media; }
    function escapeHtml(v) { return String(v || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;'); }
    function isSafeImageSrc(u) { const t = String(u || '').trim(); if (!t || /^(javascript|vbscript):/i.test(t)) return false; if (/^data:/i.test(t) && !/^data:image\\/(png|jpeg|jpg|webp|gif);base64,/i.test(t)) return false; return true; }
    let toastTimer = null;
    function showToast(m) { const t = document.getElementById('toast'), l = document.getElementById('toastMessage'); if (!t || !l) return; l.textContent = m; t.classList.remove('opacity-0','translate-y-2','pointer-events-none'); t.classList.add('opacity-100','translate-y-0'); clearTimeout(toastTimer); toastTimer = setTimeout(() => { t.classList.add('opacity-0','translate-y-2','pointer-events-none'); t.classList.remove('opacity-100','translate-y-0'); }, 3200); }
    async function copyTextSafe(text, msg) { if (navigator.clipboard && navigator.clipboard.writeText) { try { await navigator.clipboard.writeText(text); showToast(msg); return; } catch {} } const ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch {} document.body.removeChild(ta); showToast(msg); }
    function getTrackFromHash() { const c = (window.location.hash || '').replace(/^#/, '').toLowerCase().trim(); return VALID_TRACK_HASHES.includes(c) ? c : null; }
    function applyCategoryFilter(filter, opts = {}) { const { updateHash = true, scrollToPortfolio = false } = opts; const next = VALID_TRACK_HASHES.includes(filter) ? filter : 'all'; appState.activeFilter = next; if (updateHash && window.location.hash !== '#' + next) history.replaceState(null, '', '#' + next); document.querySelectorAll('.filter-tab').forEach(b => { const a = b.dataset.filter === next; b.setAttribute('aria-selected', String(a)); b.className = a ? 'filter-tab rounded-lg border px-3.5 py-2 text-xs font-semibold cursor-pointer bg-emeraldTech text-obsidian border-emeraldTech' : 'filter-tab rounded-lg border px-3.5 py-2 text-xs font-semibold cursor-pointer bg-slateCard text-textSecondary border-borderTech'; }); const hb = document.getElementById('currentHashLabel'); if (hb) hb.textContent = '#' + next; renderProjectsGrid(); if (scrollToPortfolio) document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    function createBlueprintPlaceholder(info, cap) { const b = info || { sheet: 'Technical Sheet', heading: cap || 'Project Documentation', meta: 'Upload gambar lokal untuk mengganti placeholder' }; const d = document.createElement('div'); d.className = 'blueprint-grid flex h-full w-full flex-col justify-between p-4 text-left select-none'; d.innerHTML = '<div class="flex items-center justify-between gap-2 font-mono text-[10px] text-emeraldTech"><span>' + escapeHtml(b.sheet) + '</span><span class="text-textSecondary">CAD-3D</span></div><div class="my-auto py-2"><p class="font-mono text-xs font-semibold text-textPrimary">' + escapeHtml(b.heading) + '</p><p class="mt-1 text-[11px] text-textSecondary">' + escapeHtml(b.meta) + '</p></div><div class="border-t border-borderTech pt-2 font-mono text-[10px] text-textSecondary">Ready for Media</div>'; return d; }
    function buildVisualBox(m, isModal) { const c = document.createElement('div'); c.className = isModal ? 'relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-borderTech bg-obsidian' : 'relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-borderTech bg-obsidian'; if (m && isSafeImageSrc(m.src)) { const img = document.createElement('img'); img.src = m.src; img.alt = m.caption || ''; img.loading = 'lazy'; img.className = 'h-full w-full object-cover'; img.onerror = () => { c.innerHTML = ''; c.appendChild(createBlueprintPlaceholder(m.blueprint, m.caption)); }; c.appendChild(img); } else { c.appendChild(createBlueprintPlaceholder(m?.blueprint, m?.caption)); } return c; }
    function renderProjectsGrid() { const g = document.getElementById('projectsGrid'), ci = document.getElementById('projectCountInfo'); if (!g) return; const list = appState.activeFilter === 'all' ? PROJECTS_DATA : PROJECTS_DATA.filter(p => p.category === appState.activeFilter); if (ci) ci.textContent = 'Menampilkan ' + list.length + ' dari ' + PROJECTS_DATA.length + ' proyek (#' + appState.activeFilter + ')'; g.innerHTML = ''; list.forEach(p => { const ms = getMediaForProject(p), cov = ms[0] || { caption: p.title }; const card = document.createElement('article'); card.className = 'group flex flex-col justify-between rounded-xl border border-borderTech bg-slateCard p-5 transition-colors hover:border-emeraldTech/50 hover:bg-slateElevated'; const up = document.createElement('div'); up.innerHTML = '<div class="flex items-center justify-between gap-2 font-mono text-[11px]"><span class="text-emeraldTech">' + escapeHtml(p.categoryBadge) + '</span><span class="text-textSecondary tabular-nums">' + escapeHtml(p.code) + ' · ' + escapeHtml(p.year) + '</span></div>'; const vis = buildVisualBox(cov, false); vis.classList.add('mt-3'); up.appendChild(vis); const h3 = document.createElement('h3'); h3.className = 'mt-3 text-base font-bold text-textPrimary'; h3.textContent = p.title; up.appendChild(h3); const loc = document.createElement('p'); loc.className = 'mt-0.5 font-mono text-xs text-emeraldTech/90'; loc.textContent = p.location; up.appendChild(loc); const desc = document.createElement('p'); desc.className = 'mt-2 text-xs leading-relaxed text-textSecondary line-clamp-3'; desc.textContent = p.description; up.appendChild(desc); const ft = document.createElement('div'); ft.className = 'mt-5 flex items-center justify-between gap-2 border-t border-borderTech pt-4'; const b1 = document.createElement('button'); b1.type = 'button'; b1.className = 'text-xs font-semibold text-textPrimary hover:text-emeraldTech cursor-pointer'; b1.textContent = 'Detail & Case Study →'; b1.onclick = () => openCaseStudyModal(p.id); const b2 = document.createElement('button'); b2.type = 'button'; b2.className = 'rounded-md border border-borderTech bg-obsidian px-2.5 py-1 font-mono text-[10px] text-textSecondary hover:border-emeraldTech hover:text-emeraldTech cursor-pointer'; b2.textContent = '+ Upload'; b2.onclick = () => openAssetManagerModal(p.id); ft.appendChild(b1); ft.appendChild(b2); card.appendChild(up); card.appendChild(ft); g.appendChild(card); }); }
    function openCaseStudyModal(id) { const p = PROJECTS_DATA.find(x => x.id === id); if (!p) return; appState.currentCaseStudyId = p.id; document.getElementById('csModalTag').textContent = p.categoryBadge + ' · ' + p.code + ' · ' + p.year; document.getElementById('csModalTitle').textContent = p.title; document.getElementById('csModalClient').textContent = p.location; document.getElementById('csModalDescription').textContent = p.description; const wm = document.getElementById('csModalWatermarkNotice'); if (p.watermarkNotice) { wm.textContent = p.watermarkNotice; wm.classList.remove('hidden'); } else wm.classList.add('hidden'); const sp = document.getElementById('csModalSpecs'); sp.innerHTML = ''; p.specs.forEach(s => { const li = document.createElement('li'); li.textContent = '· ' + s; sp.appendChild(li); }); const gal = document.getElementById('csModalGallery'); gal.innerHTML = ''; getMediaForProject(p).forEach(m => { const fig = document.createElement('figure'); fig.className = 'space-y-1.5'; fig.appendChild(buildVisualBox(m, true)); const cap = document.createElement('figcaption'); cap.className = 'text-[11px] text-textSecondary'; cap.textContent = m.caption || ''; fig.appendChild(cap); gal.appendChild(fig); }); const mod = document.getElementById('caseStudyModal'); mod.classList.remove('hidden'); mod.classList.add('flex'); }
    function closeCaseStudyModal() { const m = document.getElementById('caseStudyModal'); m.classList.add('hidden'); m.classList.remove('flex'); }
    function openAssetManagerModal(id) { if (id) appState.assetManagerTargetId = id; const sel = document.getElementById('amProjectSelect'); sel.innerHTML = ''; PROJECTS_DATA.forEach(p => { const o = document.createElement('option'); o.value = p.id; o.textContent = p.code + ' — ' + p.title; if (p.id === appState.assetManagerTargetId) o.selected = true; sel.appendChild(o); }); renderAmMediaList(); const m = document.getElementById('assetManagerModal'); m.classList.remove('hidden'); m.classList.add('flex'); }
    function closeAssetManagerModal() { const m = document.getElementById('assetManagerModal'); m.classList.add('hidden'); m.classList.remove('flex'); }
    function renderAmMediaList() { const c = document.getElementById('amMediaList'), p = PROJECTS_DATA.find(x => x.id === appState.assetManagerTargetId); if (!c || !p) return; const items = getMediaForProject(p); c.innerHTML = ''; items.forEach((it, idx) => { const row = document.createElement('div'); row.className = 'flex items-center justify-between gap-3 rounded-lg border border-borderTech bg-obsidian p-2.5'; row.innerHTML = '<p class="truncate text-xs text-textPrimary">' + (idx === 0 ? '[COVER] ' : '') + escapeHtml(it.caption) + '</p>'; const del = document.createElement('button'); del.type = 'button'; del.className = 'rounded border border-borderTech px-2.5 py-1 font-mono text-[10px] text-rose-400 cursor-pointer'; del.textContent = 'Hapus'; del.onclick = () => { const u = items.filter((_, i) => i !== idx); if (u.length === 0) delete appState.customMedia[p.id]; else appState.customMedia[p.id] = u; persistCustomMedia(); renderProjectsGrid(); renderAmMediaList(); }; row.appendChild(del); c.appendChild(row); }); }
    function attachMediaToTargetProject(items) { const p = PROJECTS_DATA.find(x => x.id === appState.assetManagerTargetId); if (!p) return; const mode = document.getElementById('amModeSelect')?.value || 'append'; const ex = [...getMediaForProject(p)]; appState.customMedia[p.id] = mode === 'replace' ? items : mode === 'cover' ? [items[0], ...ex.slice(1), ...items.slice(1)] : [...ex, ...items]; persistCustomMedia(); renderProjectsGrid(); renderAmMediaList(); showToast('Berhasil memasang gambar ke ' + p.title); }
    function downloadUpdatedHtmlFile() { const baked = PROJECTS_DATA.map(p => ({ ...p, media: getMediaForProject(p) })); const clone = document.documentElement.cloneNode(true); ['assetManagerModal','caseStudyModal'].forEach(id => { const el = clone.querySelector('#'+id); if (el) { el.classList.add('hidden'); el.classList.remove('flex'); } }); ['projectsGrid','amMediaList','amProjectSelect','csModalGallery','csModalSpecs'].forEach(id => { const el = clone.querySelector('#'+id); if (el) el.innerHTML = ''; }); const ser = JSON.stringify(baked, null, 2).replace(/<\\/script/gi, '<\\\\/script'); const patched = ('<!DOCTYPE html>\\n' + clone.outerHTML).replace(/\\/\\/ __PROJECTS_DATA_START__[\\s\\S]*?\\/\\/ __PROJECTS_DATA_END__/, () => '// __PROJECTS_DATA_START__\\n    const PROJECTS_DATA = ' + ser + ';\\n    // __PROJECTS_DATA_END__'); const b = new Blob([patched], { type: 'text/html;charset=utf-8' }); const u = URL.createObjectURL(b); const a = document.createElement('a'); a.href = u; a.download = 'portfolio-muhammad-rizky-maulana.html'; document.body.appendChild(a); a.click(); document.body.removeChild(a); setTimeout(() => URL.revokeObjectURL(u), 1000); }
    document.addEventListener('DOMContentLoaded', () => {
      appState.customMedia = loadCustomMediaFromStorage();
      document.querySelectorAll('.filter-tab').forEach(t => t.addEventListener('click', () => applyCategoryFilter(t.dataset.filter || 'all', { updateHash: true })));
      window.addEventListener('hashchange', () => { const tr = getTrackFromHash(); if (tr) applyCategoryFilter(tr, { updateHash: false, scrollToPortfolio: true }); });
      document.querySelectorAll('.copy-track-btn').forEach(b => b.addEventListener('click', () => copyTextSafe(window.location.origin + window.location.pathname + '#' + (b.dataset.copyHash || 'all'), 'CV Track URL disalin')));
      document.getElementById('closeCsModalBtn')?.addEventListener('click', closeCaseStudyModal);
      document.getElementById('csModalDoneBtn')?.addEventListener('click', closeCaseStudyModal);
      document.getElementById('csModalManageAssetBtn')?.addEventListener('click', () => { closeCaseStudyModal(); openAssetManagerModal(appState.currentCaseStudyId); });
      document.getElementById('openAssetManagerHeaderBtn')?.addEventListener('click', () => openAssetManagerModal());
      document.getElementById('closeAssetManagerBtn')?.addEventListener('click', closeAssetManagerModal);
      document.getElementById('amProjectSelect')?.addEventListener('change', e => { appState.assetManagerTargetId = e.target.value; renderAmMediaList(); });
      document.getElementById('amFileInput')?.addEventListener('change', e => { Array.from(e.target.files || []).forEach(f => { const r = new FileReader(); r.onload = () => attachMediaToTargetProject([{ id: 'local-' + Date.now(), src: r.result, caption: f.name }]); r.readAsDataURL(f); }); });
      document.getElementById('amAddUrlBtn')?.addEventListener('click', () => { const inp = document.getElementById('amUrlInput'); if (isSafeImageSrc(inp.value)) { attachMediaToTargetProject([{ id: 'url-' + Date.now(), src: inp.value.trim(), caption: 'Lampiran Visual' }]); inp.value = ''; } });
      document.getElementById('amResetProjectBtn')?.addEventListener('click', () => { delete appState.customMedia[appState.assetManagerTargetId]; persistCustomMedia(); renderProjectsGrid(); renderAmMediaList(); });
      document.getElementById('amResetAllBtn')?.addEventListener('click', () => { appState.customMedia = {}; persistCustomMedia(); renderProjectsGrid(); renderAmMediaList(); });
      document.getElementById('exportUpdatedHtmlBtn')?.addEventListener('click', downloadUpdatedHtmlFile);
      document.getElementById('exportJsonMapBtn')?.addEventListener('click', () => { const b = new Blob([JSON.stringify({ owner: 'Muhammad Rizky Maulana', projects: PROJECTS_DATA.map(p => ({ ...p, media: getMediaForProject(p) })) }, null, 2)], { type: 'application/json' }); const u = URL.createObjectURL(b); const a = document.createElement('a'); a.href = u; a.download = 'rizky-portfolio-assets.json'; document.body.appendChild(a); a.click(); document.body.removeChild(a); });
      document.getElementById('briefForm')?.addEventListener('submit', e => { e.preventDefault(); const msg = 'Halo Mas Rizky Maulana, saya ingin mendiskusikan proyek: ' + (document.getElementById('briefName')?.value || '') + ' (' + (document.getElementById('briefScope')?.value || '') + ')'; window.open('https://wa.me/6285111377217?text=' + encodeURIComponent(msg), '_blank', 'noopener,noreferrer'); });
      document.getElementById('copyBriefTextBtn')?.addEventListener('click', () => copyTextSafe('Halo Mas Rizky Maulana, saya ingin mendiskusikan proyek.', 'Teks brief disalin'));
      const init = getTrackFromHash();
      applyCategoryFilter(init || 'all', { updateHash: false, scrollToPortfolio: Boolean(init && init !== 'all') });
    });
  </script>
</body>
</html>`;
}

export async function exportUpdatedHtml(
  projects: PortfolioProject[],
  customMedia: CustomMediaMap
): Promise<void> {
  const html = await buildStandaloneExportHtml(projects, customMedia);
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  triggerFileDownload(blob, 'portfolio-muhammad-rizky-maulana.html');
}

export function exportJsonAssetMap(
  projects: PortfolioProject[],
  customMedia: CustomMediaMap
): void {
  const exportObj = {
    owner: 'Muhammad Rizky Maulana',
    updatedAt: new Date().toISOString(),
    projects: projects.map((proj) => ({
      id: proj.id,
      code: proj.code,
      title: proj.title,
      category: proj.category,
      media: getMediaForProject(proj, customMedia),
    })),
  };
  const blob = new Blob([JSON.stringify(exportObj, null, 2)], {
    type: 'application/json',
  });
  triggerFileDownload(blob, 'rizky-portfolio-assets.json');
}
