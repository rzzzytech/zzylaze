import { PortfolioProject } from '../types/portfolio';

export const PROJECTS_DATA: PortfolioProject[] = [
  {
    id: 'plts-heinz-pasuruan',
    code: 'PRJ-01',
    category: 'ded',
    categoryBadge: 'CAD & DED',
    title: 'PLTS Hybrid 52.65 kWp & ESS 60 kWh',
    location: 'PT Heinz ABC Pasuruan',
    year: '2026',
    watermarkNotice:
      'WATERMARKED ASSET NOTICE: Dokumentasi lapangan dan cuplikan gambar kerja proyek ini memuat watermark internal perusahaan untuk perlindungan hak kekayaan intelektual proyek.',
    description:
      'Penyusunan paket gambar kerja teknis (DED) dan dokumentasi lapangan sistem PLTS Hybrid 52,65 kWp terintegrasi Energy Storage System (ESS) 60 kWh di PT Heinz ABC Pasuruan. Mencakup tata letak rooftop PV array, ruang panel utama dengan Inverter Deye 50 kW & rak baterai 600V 100Ah, Single Line Diagram (SLD), serta penyusunan O&M Manual Book.',
    specs: [
      'Kapasitas PV Array: 52,65 kWp (90 modul 585 Wp · 6 string × 15 seri)',
      'Sistem ESS: Kapasitas 60 kWh — Rak Baterai 600V 100Ah',
      'Inverter Utama: Deye SUN-50K SG01HP3-BM4 + AC/DC Combiner & ATS 3-Phase',
      'Paket DED & Dokumen: SLD (1:10), Siteplan PV & Cable Tray (1:200), Detail Rail/Clamp & O&M Manual Book',
    ],
    media: [
      {
        id: 'heinz-panel-room',
        src: '/src/assets/images/heinz_solar_inverter_room_1796453316576.jpg',
        caption: 'Ruang Panel Utama — Inverter 50 kW & Rak Baterai 600V 100Ah (Watermarked)',
        blueprint: {
          sheet: 'RUANG PANEL UTAMA',
          heading: 'INVERTER DEYE 50 kW & RAK BATERAI ESS 60 kWh',
          meta: 'PT Heinz ABC Pasuruan · 600V 100Ah · AC/DC Combiner & ATS',
          variant: 'sld',
        },
      },
      {
        id: 'heinz-sld-sheet',
        src: '',
        caption: 'Single Line Diagram (SLD) — Sistem PLTS Hybrid 52.65 kWp & ESS',
        blueprint: {
          sheet: 'SLD · SKALA 1:10',
          heading: 'SINGLE LINE DIAGRAM PLTS HYBRID 52.65 kWp',
          meta: '6 String × 15 Seri (585 Wp) · Inverter 50 kW · Rak Baterai 600V',
          variant: 'sld',
        },
      },
      {
        id: 'heinz-siteplan-layout',
        src: '',
        caption: 'Siteplan Rooftop PV Array, Jalur Cable Tray & Detail Rail Mounting',
        blueprint: {
          sheet: 'SITEPLAN · SKALA 1:200',
          heading: 'TATA LETAK ROOFTOP PV ARRAY & CABLE TRAY',
          meta: '90 Modul Surya 585 Wp · Jalur Conduit & Grounding System',
          variant: 'siteplan',
        },
      },
    ],
  },
  {
    id: 'panel-test-track-inka',
    code: 'PRJ-02',
    category: 'ded',
    categoryBadge: 'CAD & DED',
    title: 'Panel Test Track & LAA',
    location: 'Pabrik INKA Banyuwangi',
    year: '2026',
    description:
      'Paket gambar kerja fabrikasi dan instalasi kelistrikan untuk proyek Pembangunan Test Track dan Listrik Aliran Atas (LAA) Pabrik INKA Banyuwangi. Meliputi acuan Page 1 Lembar Kerja Cutting & Bending Panel Dioda, Shop Drawing Panel Distribusi Stainless Steel 304 (IP54), serta detail Mounting Busbar tembaga dan Isolator Teflon.',
    specs: [
      'Lembar Kerja Cutting & Bending Panel Dioda: Highlight Page 1 (Cover Sheet) & dimensi satuan mm',
      'Shop Drawing Panel Distribusi: Stainless Steel 304 (tebal 1,2 mm, IP54), Skala 1:7, MCB Schneider 2P 4A & Terminal DIN Rail',
      'Mounting Busbar & Isolator Teflon: Plat mounting 5 mm, baut M12×300 mm & detail isolator teflon atas-bawah',
      'Standar Gambar: Tampak ortogonal lengkap, BOM spesifikasi komponen & toleransi fabrikasi',
    ],
    media: [
      {
        id: 'inka-panel-distribusi',
        src: '/src/assets/images/inka_panel_distribution_1796453316326.jpg',
        caption: 'Panel Distribusi Stainless Steel 304 (IP54) — DIN Rail MCB & Busbar Tembaga',
        blueprint: {
          sheet: 'SHOP DRAWING · IP54',
          heading: 'PANEL DISTRIBUSI SS 304 (1,2 mm)',
          meta: 'Tampak Depan/Belakang/Samping · Cable Gland BPG · MCB 2P 4A',
          variant: 'panel',
        },
      },
      {
        id: 'inka-panel-dioda-p1',
        src: '',
        caption: 'Page 1 — Lembar Kerja Cutting & Bending Panel Dioda (Pabrik INKA Banyuwangi)',
        blueprint: {
          sheet: 'SHEET 01 / PAGE 1',
          heading: 'LEMBAR KERJA PANEL DIODA',
          meta: 'Pabrik INKA Banyuwangi · Cutting & Bending Reference (mm)',
          variant: 'panel',
        },
      },
      {
        id: 'inka-mounting-busbar',
        src: '',
        caption: 'Detail Mekanikal — Mounting Busbar Tembaga & Isolator Teflon',
        blueprint: {
          sheet: 'DETAIL MOUNTING',
          heading: 'BUSBAR TEMBAGA & ISOLATOR TEFLON',
          meta: 'Plat Mounting 5 mm · Baut M12×300 mm · Isolator Atas & Bawah',
          variant: 'busbar',
        },
      },
    ],
  },
  {
    id: 'kanopi-shs-bi-gresik',
    code: 'PRJ-03',
    category: '3d',
    categoryBadge: '3D Visualization',
    title: 'Kanopi SHS Gedung BI Gresik',
    location: 'Gedung BI Gresik',
    year: '2026',
    description:
      'Pemodelan 3D struktur rangka kanopi Solar Home System (SHS) pada Gedung BI Gresik menggunakan profil besi hollow 40.80 dengan bentang depan 750 cm dan kedalaman 250 cm. Menyajikan Tampak Isometrik, Tampak Depan berdimensi lengkap, tampak samping, serta detail sambungan rangka belakang untuk acuan fabrikasi.',
    specs: [
      'Material Struktur: Rangka Besi Hollow 40.80 (40 × 80 mm)',
      'Dimensi Utama: Lebar bentang 750 cm × Kedalaman 250 cm · Tinggi acuan 510 cm',
      'Elevasi Kanopi: Bawah kanopi 288 cm · Atas kanopi 344 cm · Tebal profil atap 30 cm',
      'Pembagian Rangka: Spasi kasau 83 cm (ujung 86 cm), cross-brace kolom 50 cm & detail sambungan belakang',
    ],
    media: [
      {
        id: 'bi-gresik-isometric',
        src: '/src/assets/images/bi_gresik_canopy_3d_1796453317993.jpg',
        caption: 'Tampak Isometrik 3D — Rangka Kanopi SHS Hollow 40.80 Gedung BI Gresik',
        blueprint: {
          sheet: '3D ISOMETRIC VIEW',
          heading: 'KANOPI SHS — HOLLOW 40.80',
          meta: 'Gedung BI Gresik · Bentang 750 cm × 250 cm · Detail Sambungan',
          variant: 'canopy',
        },
      },
      {
        id: 'bi-gresik-front',
        src: '',
        caption: 'Tampak Depan Berdimensi — Spasi Kasau 83 cm & Elevasi Struktur (288–510 cm)',
        blueprint: {
          sheet: 'FRONT ELEVATION',
          heading: 'DIMENSI TAMPAK DEPAN (750 × 510 cm)',
          meta: 'Elevasi Bawah 288 cm · Atas 344 cm · Cross-Brace Kolom 50 cm',
          variant: 'canopy',
        },
      },
    ],
  },
  {
    id: 'project-big-tree-sidoarjo',
    code: 'PRJ-04',
    category: '3d',
    categoryBadge: '3D Visualization',
    title: 'Project Big Tree — Alun-Alun Sidoarjo',
    location: 'Alun-Alun Sidoarjo, Jawa Timur',
    year: '2025',
    description:
      'Visualisasi 3D arsitektural dan struktur landmark "Big Tree" untuk kawasan ruang terbuka publik Alun-Alun Sidoarjo. Memfokuskan pada proporsi struktur vertikal, integrasi pencahayaan arsitektural malam hari, serta simulasi perspektif kawasan sebelum tahap fabrikasi dan pemasangan lapangan.',
    specs: [
      'Fokus Pemodelan: Struktur ikon vertikal & tata ruang terbuka publik',
      'Visualisasi: Perspektif siang/malam & simulasi pencahayaan arsitektural',
      'Output: Render presentasi konsep desain & referensi proporsi lapangan',
      'Kategori: 3D Architectural & Landmark Visualization',
    ],
    media: [
      {
        id: 'big-tree-3d-main',
        src: '/src/assets/images/sidoarjo_big_tree_3d_1796453317675.jpg',
        caption: '3D Perspective Render — Landmark Big Tree Alun-Alun Sidoarjo',
        blueprint: {
          sheet: '3D VISUALIZATION',
          heading: 'PROJECT BIG TREE — ALUN-ALUN SIDOARJO',
          meta: 'Architectural Landmark Modeling & Lighting Concept',
          variant: 'landmark',
        },
      },
    ],
  },
  {
    id: 'corporate-branding-kte',
    code: 'PRJ-05',
    category: 'graphic',
    categoryBadge: 'Brand & Graphic Design',
    title: 'Corporate Branding & Technical Marketing — PT Karya Tekno Energi (KTE)',
    location: 'PT Karya Tekno Energi (KTE)',
    year: '2026',
    description:
      'Rangkaian desain komunikasi visual korporat dan materi pemasaran teknis untuk PT Karya Tekno Energi (KTE). Mencakup desain Banner Produk PLTS & Kelistrikan (Inverter Deye, Rak Baterai Lithium, Box Panel, Kabel), Flyer Pricelist paket PLTS 585 Wp + Deye, Kalender Meja Eksekutif 12 Halaman (A5 Landscape), serta Mockup & Produksi Payung VIP Klien.',
    specs: [
      'Banner PLTS & Kelistrikan: Layout 4 zona (16:9), visual studio cutout Inverter Deye, Baterai & Box Panel',
      'Flyer Pricelist Deye: Spesifikasi teknis Panel 585 Wp N-Type TOPCon, Inverter Hybrid Deye & Baterai LiFePO4',
      'Kalender Meja Eksekutif 12 Halaman: Ukuran A5 Landscape (21 × 14,8 cm), layout 38:62 & foto proyek instalasi',
      'Payung VIP Klien: Konsep palet Hitam-Hijau-Putih korporat KTE & simulasi mockup siap sablon',
    ],
    media: [
      {
        id: 'kte-branding-kit',
        src: '/src/assets/images/kte_corporate_branding_1796453317176.jpg',
        caption: 'Visual Produk & Merchandise KTE — Box Panel Kontrol & Mockup Payung VIP',
        blueprint: {
          sheet: 'CORPORATE BRANDING',
          heading: 'PT KARYA TEKNO ENERGI (KTE)',
          meta: 'Banner PLTS · Flyer Pricelist Deye · Kalender A5 & Payung VIP',
          variant: 'vector',
        },
      },
      {
        id: 'kte-desk-calendar',
        src: '',
        caption: 'Layout Kalender Meja Eksekutif 12 Halaman (A5 Landscape · Grid 38:62)',
        blueprint: {
          sheet: 'PRINT LAYOUT · A5 LANDSCAPE',
          heading: 'KALENDER MEJA EKSEKUTIF 12 HALAMAN',
          meta: 'Ukuran 21 × 14,8 cm · Grid Asimetris 38:62 · Dokumentasi Proyek PLTS',
          variant: 'vector',
        },
      },
    ],
  },
  {
    id: 'apparel-streetwear-vector',
    code: 'PRJ-06',
    category: 'graphic',
    categoryBadge: 'Brand & Graphic Design',
    title: 'Apparel & Streetwear Vector Production',
    location: 'Independent Clothing & Merchandise',
    year: '2025',
    description:
      'Perancangan desain grafis pakaian (apparel & streetwear) berbasis vektor menggunakan CorelDRAW untuk standar produksi sablon plastisol, discharge, dan DTF. Mencakup pembuatan tipografi kustom, ilustrasi vektor tajam, pemisahan warna (color separation), pengaturan dimensi cetak presisi (cm/mm), serta pembuatan tech-pack mockup 2D.',
    specs: [
      'Software Utama: CorelDRAW (100% Vector Artwork — anti pecah di semua ukuran S–XXL)',
      'Standar Produksi: Optimasi desain untuk sablon Plastisol, Discharge & DTF (300 DPI / Vector)',
      'Teknis Cetak: Pengaturan negative space, ukuran raster halftone (35–55 LPI) & pemisahan warna',
      'Deliverables: File master vektor siap naik cetak & mockup 2D presentasi produk',
    ],
    media: [
      {
        id: 'apparel-vector-sheet',
        src: '/src/assets/images/apparel_streetwear_vector_1796453317684.jpg',
        caption: 'Vector Apparel Artwork & 2D Production Mockup Sheet',
        blueprint: {
          sheet: 'VECTOR PRODUCTION · CORELDRAW',
          heading: 'APPAREL & STREETWEAR GRAPHICS',
          meta: 'Plastisol / Discharge / DTF Ready · Color Separation & 2D Mockup',
          variant: 'vector',
        },
      },
    ],
  },
];
