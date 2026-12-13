/**
 * All copy for the aryariap product hub, in English (EN) and Indonesian (ID).
 * Product metadata (names, URLs, tags) lives in `featuredMeta` / `secondaryMeta`
 * and stays identical across languages; descriptions and UI strings switch.
 */

export type Lang = "en" | "id";

export interface ProductMeta {
  id: string;
  name: string;
  url: string;
  domain: string;
  tags: string;
  index: string;
  accent: "action" | "interactive";
  /** Lucide icon name for the product glyph */
  glyph: "graduation-cap" | "scale" | "receipt" | "shield";
  thumbnail?: string;
  blurDataUrl?: string;
}

export const featuredMeta: ProductMeta[] = [
  {
    id: "forunair",
    name: "ForUnair",
    url: "https://unair.aryariap.my.id",
    domain: "unair.aryariap.my.id",
    tags: "Productivity · Campus",
    index: "01",
    accent: "action",
    glyph: "graduation-cap",
    thumbnail: "/thumb-forunair-v5.webp",
    blurDataUrl:
      "data:image/webp;base64,UklGRjwAAABXRUJQVlA4IDAAAADwAgCdASoUAAsAPzmIulQvKSWjMAgB4CcJaQAAetCIAAD+7Xjoyu+UdYMTHuAAAAA=",
  },
  {
    id: "kontrakpaham",
    name: "KontrakPaham",
    url: "https://kontrakpaham.aryariap.my.id",
    domain: "kontrakpaham.aryariap.my.id",
    tags: "Legal-tech · AI",
    index: "02",
    accent: "interactive",
    glyph: "scale",
    thumbnail: "/thumb-kontrakpaham-v2.webp",
    blurDataUrl:
      "data:image/webp;base64,UklGRkwAAABXRUJQVlA4IEAAAABwAwCdASoUAAsAPzmGuVOvKSWisAgB4CcJZwDA3C0TF+6iyAAA/uyu6Wa3z3LDItmINo8mlzcq0sN3AgOzsAAA",
  },
  {
    id: "griyalapor",
    name: "GriyaLapor",
    url: "https://griyalapor.aryariap.my.id",
    domain: "griyalapor.aryariap.my.id",
    tags: "Finance · PPOB",
    index: "03",
    accent: "action",
    glyph: "receipt",
    thumbnail: "/thumb-griyalapor-v5.webp",
    blurDataUrl:
      "data:image/webp;base64,UklGRlYAAABXRUJQVlA4IEoAAADQAwCdASoUAAsAPzmGulOvKSWisAgB4CcJQBahH+Bib3dX+NPPSMIA/tRPuw7dHalgiGq4VBWnmorABWtgENDTsIpPccdA7RKWAA==",
  },
];

export const secondaryMeta: ProductMeta[] = [
  {
    id: "vpn",
    name: "VPN aryariap",
    url: "https://vpn.aryariap.my.id",
    domain: "vpn.aryariap.my.id",
    tags: "Infrastructure · VPN",
    index: "04",
    accent: "interactive",
    glyph: "shield",
  },
];

export interface Copy {
  htmlLang: string;
  metaTitle: string;
  skipToContent: string;
  langAnnouncement: Record<Lang, string>;
  toggle: {
    groupLabel: string;
    english: string;
    indonesian: string;
    ariaEnglish: string;
    ariaIndonesian: string;
    themeToggleAria: string;
    themeLightAria: string;
    themeDarkAria: string;
  };
  hero: {
    eyebrow: string;
    lead: string;
    meta: string;
    noteLabel: string;
    note: string;
    shortcutsLabel: string;
    shortcutAria: (name: string) => string;
    kbdAria: string;
    /** time-of-day greeting shown in the hero side note (real WIB clock) */
    greeting: {
      morning: string;
      midday: string;
      afternoon: string;
      evening: string;
      fromPlace: string;
    };
  };
  featured: {
    label: string;
    sub: string;
    desc: Record<string, string>;
    /** short factual stat lines per product (bilingual values) */
    stats: Record<string, { platform: string; audience: string; cost: string }>;
    visitAria: (name: string, domain: string) => string;
    statusBadge: string;
    statLabels: {
      platform: string;
      audience: string;
      cost: string;
    };
  };
  secondary: {
    label: string;
    sub: string;
    desc: Record<string, string>;
    visitAria: (name: string, domain: string) => string;
  };
  clipboard: {
    copyAria: (name: string) => string;
    copied: string;
    copyEmailAria: string;
    emailCopied: string;
    allCopied: string;
    pageCopied: string;
  };
  identity: {
    label: string;
    aria: string;
  };
  palette: {
    label: string;
    placeholder: string;
    portfolioRow: string;
    emailRow: string;
    allLinksRow: string;
    empty: string;
    escKey: string;
    hints: {
      move: string;
      open: string;
      close: string;
    };
  };
  footer: {
    name: string;
    place: string;
    shareAria: string;
    copyAllAria: string;
    backToTopAria: string;
    /** sr-only live label for the back-to-top progress ring (e.g. "12% down") */
    scrollProgressAria: (percent: number) => string;
    /** aria label for the per-card "copy deep link" button */
    copyDeepLinkAria: (name: string) => string;
    /** toast message after copying a deep link to a card */
    deepLinkCopied: string;
    /** small label on the LocalTime live dot */
    liveLabel: string;
    updatedLabel: string;
    privacyPolicy: string;
    termsOfService: string;
    aria: {
      instagram: string;
      linkedin: string;
      github: string;
      whatsapp: string;
      email: string;
    };
  };
}

export const copy: Record<Lang, Copy> = {
  en: {
    htmlLang: "en",
    metaTitle: "Arya Rizky Ardhi Pratama — Product Builder dari Surabaya",
    skipToContent: "Skip to content",
    langAnnouncement: {
      en: "Language set to English",
      id: "Language set to Indonesian",
    },
    toggle: {
      groupLabel: "Language",
      english: "EN",
      indonesian: "ID",
      ariaEnglish: "Switch to English",
      ariaIndonesian: "Switch to Indonesian",
      themeToggleAria: "Toggle dark mode",
      themeLightAria: "Switch to light theme",
      themeDarkAria: "Switch to dark theme",
    },
    hero: {
      eyebrow: "Products by Arya Rizky Ardhi Pratama",
      lead: "Working products, built by one person in Surabaya. Each one started as a problem I ran into myself. Pick what you need, go straight to it.",
      meta: "Law student and indie developer · Surabaya, Indonesia",
      noteLabel: "Why this page exists",
      note: "Every link here points to a live product I built and still run. If one fits, use it. The portfolio tells you the rest.",
      shortcutsLabel: "Jump to",
      shortcutAria: (name) => `Jump to ${name} on this page`,
      kbdAria: "Open the quick finder (Ctrl K)",
      greeting: {
        morning: "Good morning",
        midday: "Good afternoon",
        afternoon: "Good afternoon",
        evening: "Good evening",
        fromPlace: "from Surabaya",
      },
    },
    featured: {
      label: "Main products",
      sub: "Three tools, all running today.",
      desc: {
        forunair:
          "An app for UNAIR students across faculties. It runs on web and Android, putting class schedules, assignments, campus info, and academic reminders in one place. The Android download goes through the web version first.",
        kontrakpaham:
          "An AI-powered contract analysis tool for everyday Indonesians. Upload a contract, get a plain-language breakdown of risky clauses before you sign.",
        griyalapor:
          "A bookkeeping app for PPOB agents. Log transactions, track income, and manage daily reports in one place.",
      },
      stats: {
        forunair: {
          platform: "Web + Android",
          audience: "UNAIR students",
          cost: "Free",
        },
        kontrakpaham: {
          platform: "Web",
          audience: "Everyday Indonesians",
          cost: "Free to start",
        },
        griyalapor: {
          platform: "Web",
          audience: "PPOB agents",
          cost: "Free",
        },
      },
      visitAria: (name, domain) => `Visit ${name} at ${domain}`,
      statusBadge: "Live and maintained",
      statLabels: {
        platform: "Platform",
        audience: "For",
        cost: "Cost",
      },
    },
    secondary: {
      label: "Everything else",
      sub: "One more, kept small on purpose.",
      desc: {
        vpn: "A free WireGuard VPN you can access by request. Fast and private. Not open to everyone, but open to ask.",
      },
      visitAria: (name, domain) => `Visit ${name} at ${domain}`,
    },
    clipboard: {
      copyAria: (name) => `Copy the link to ${name}`,
      copied: "Link copied",
      copyEmailAria: "Copy the email address",
      emailCopied: "Email address copied",
      allCopied: "All links copied",
      pageCopied: "Page link copied",
    },
    identity: {
      label: "Built by one person",
      aria: "Open the portfolio of Arya Rizky Ardhi Pratama",
    },
    palette: {
      label: "Quick find",
      placeholder: "Type to filter...",
      portfolioRow: "Portfolio",
      emailRow: "Email",
      allLinksRow: "Copy all links",
      empty: "Nothing matches that.",
      escKey: "Esc",
      hints: {
        move: "Move",
        open: "Open",
        close: "Close",
      },
    },
    footer: {
      name: "aryariap",
      place: "Surabaya",
      shareAria: "Share this page",
      copyAllAria: "Copy all product links",
      backToTopAria: "Back to top",
      scrollProgressAria: (percent) => `${percent}% down the page`,
      copyDeepLinkAria: (name) => `Copy a link straight to ${name}`,
      deepLinkCopied: "Card link copied",
      liveLabel: "Live",
      updatedLabel: "Updated Aug 2026",
      privacyPolicy: "Privacy Policy",
      termsOfService: "Terms of Service",
      aria: {
        instagram: "aryarizky04 on Instagram",
        linkedin: "Arya Rizky Ardhi Pratama on LinkedIn",
        github: "algojogacor on GitHub",
        whatsapp: "Chat with Arya on WhatsApp",
        email: "Email Arya",
      },
    },
  },
  id: {
    htmlLang: "id",
    metaTitle: "Arya Rizky Ardhi Pratama — Product Builder dari Surabaya",
    skipToContent: "Lewati ke konten utama",
    langAnnouncement: {
      en: "Bahasa diganti ke Bahasa Inggris",
      id: "Bahasa diganti ke Bahasa Indonesia",
    },
    toggle: {
      groupLabel: "Bahasa",
      english: "EN",
      indonesian: "ID",
      ariaEnglish: "Ganti ke Bahasa Inggris",
      ariaIndonesian: "Ganti ke Bahasa Indonesia",
      themeToggleAria: "Ganti tema gelap",
      themeLightAria: "Ganti ke tema terang",
      themeDarkAria: "Ganti ke tema gelap",
    },
    hero: {
      eyebrow: "Produk karya Arya Rizky Ardhi Pratama",
      lead: "Produk yang berjalan, dibuat satu orang di Surabaya. Tiap produk berawal dari masalah yang saya alami sendiri. Pilih yang kamu butuh, langsung pakai.",
      meta: "Mahasiswa hukum dan indie developer · Surabaya, Indonesia",
      noteLabel: "Kenapa halaman ini ada",
      note: "Tiap tautan di sini mengarah ke produk yang saya buat dan masih saya jalankan. Kalau ada yang cocok, pakai. Sisanya ada di portofolio.",
      shortcutsLabel: "Lompat ke",
      shortcutAria: (name) => `Lompat ke ${name} di halaman ini`,
      kbdAria: "Buka pencarian cepat (Ctrl K)",
      greeting: {
        morning: "Selamat pagi",
        midday: "Selamat siang",
        afternoon: "Selamat sore",
        evening: "Selamat malam",
        fromPlace: "dari Surabaya",
      },
    },
    featured: {
      label: "Produk utama",
      sub: "Tiga tools, semuanya berjalan hari ini.",
      desc: {
        forunair:
          "Aplikasi untuk mahasiswa UNAIR lintas fakultas. Tersedia di web dan Android, satu tempat untuk jadwal kuliah, tugas, info kampus, dan pengingat akademik. Unduh Android lewat versi web terlebih dulu.",
        kontrakpaham:
          "Tools analisis kontrak berbasis AI untuk masyarakat umum Indonesia. Upload kontrak, dapatkan penjelasan risiko klausul dalam bahasa yang mudah dimengerti sebelum tanda tangan.",
        griyalapor:
          "Aplikasi pencatatan keuangan untuk agen PPOB. Catat transaksi, pantau pemasukan, dan kelola laporan harian dalam satu tempat.",
      },
      stats: {
        forunair: {
          platform: "Web + Android",
          audience: "Mahasiswa UNAIR",
          cost: "Gratis",
        },
        kontrakpaham: {
          platform: "Web",
          audience: "Masyarakat umum",
          cost: "Gratis untuk mulai",
        },
        griyalapor: {
          platform: "Web",
          audience: "Agen PPOB",
          cost: "Gratis",
        },
      },
      visitAria: (name, domain) => `Buka ${name} di ${domain}`,
      statusBadge: "Aktif dan terawat",
      statLabels: {
        platform: "Platform",
        audience: "Untuk",
        cost: "Biaya",
      },
    },
    secondary: {
      label: "Sisanya",
      sub: "Satu lagi, sengaja dibuat kecil.",
      desc: {
        vpn: "WireGuard VPN gratis berbasis permohonan. Cepat dan aman. Tidak terbuka untuk semua orang, tapi bisa diminta.",
      },
      visitAria: (name, domain) => `Buka ${name} di ${domain}`,
    },
    clipboard: {
      copyAria: (name) => `Salin tautan ${name}`,
      copied: "Tautan disalin",
      copyEmailAria: "Salin alamat email",
      emailCopied: "Alamat email disalin",
      allCopied: "Semua tautan disalin",
      pageCopied: "Tautan halaman disalin",
    },
    identity: {
      label: "Dibuat oleh satu orang",
      aria: "Buka portofolio Arya Rizky Ardhi Pratama",
    },
    palette: {
      label: "Cari cepat",
      placeholder: "Ketik untuk menyaring...",
      portfolioRow: "Portofolio",
      emailRow: "Email",
      allLinksRow: "Salin semua tautan",
      empty: "Tidak ada yang cocok.",
      escKey: "Esc",
      hints: {
        move: "Pindah",
        open: "Buka",
        close: "Tutup",
      },
    },
    footer: {
      name: "aryariap",
      place: "Surabaya",
      shareAria: "Bagikan halaman ini",
      copyAllAria: "Salin semua tautan produk",
      backToTopAria: "Kembali ke atas",
      scrollProgressAria: (percent) => `${percent}% turun halaman`,
      copyDeepLinkAria: (name) => `Salin tautan langsung ke ${name}`,
      deepLinkCopied: "Tautan kartu disalin",
      liveLabel: "Langsung",
      updatedLabel: "Diperbarui Agu 2026",
      privacyPolicy: "Kebijakan Privasi",
      termsOfService: "Syarat & Ketentuan",
      aria: {
        instagram: "aryarizky04 di Instagram",
        linkedin: "Arya Rizky Ardhi Pratama di LinkedIn",
        github: "algojogacor di GitHub",
        whatsapp: "Chat dengan Arya di WhatsApp",
        email: "Email Arya",
      },
    },
  },
};
