import type { Lang } from "./i18n";

export interface LegalContactInfo {
  name: string;
  email: string;
  instagram: string;
  linkedin: string;
}

export const legalContact: LegalContactInfo = {
  name: "Arya Rizky Ardhi Pratama",
  email: "aryarizkyardhipratama@gmail.com",
  instagram: "https://instagram.com/aryarizky04",
  linkedin: "https://www.linkedin.com/in/aryarizkyardhipratama/",
};

export interface LegalSection {
  id: string;
  title: string;
  content: string[];
  subsections?: {
    title: string;
    items: string[];
  }[];
}

export interface LegalPageCopy {
  metaTitle: string;
  pageTitle: string;
  eyebrow: string;
  lastUpdated: string;
  backToHub: string;
  sections: LegalSection[];
  contactHeading: string;
  contactLead: string;
  labels: {
    email: string;
    instagram: string;
    linkedin: string;
  };
}

export const privacyCopy: Record<Lang, LegalPageCopy> = {
  en: {
    metaTitle: "Privacy Policy · aryariap",
    pageTitle: "Privacy Policy",
    eyebrow: "Legal & Privacy",
    lastUpdated: "Last updated: August 26, 2026",
    backToHub: "Back to aryariap",
    contactHeading: "8. Contact",
    contactLead: "If you have questions about this Privacy Policy or wish to request data deletion, reach out directly via email or social channels (phone contact can be provided upon request via email):",
    labels: {
      email: "Email",
      instagram: "Instagram",
      linkedin: "LinkedIn",
    },
    sections: [
      {
        id: "overview",
        title: "1. Overview",
        content: [
          "This Privacy Policy explains how Arya Rizky Ardhi Pratama collects, handles, and protects information across all digital products under aryariap (including ForUnair, KontrakPaham, GriyaLapor, and VPN aryariap).",
          "I build and operate these tools as an independent developer based in Surabaya, Indonesia. I value your privacy and keep data collection strictly limited to what is required for each application to function properly.",
        ],
      },
      {
        id: "data-collection",
        title: "2. Data We Collect",
        content: [
          "Data collection practices depend specifically on the product you use:",
        ],
        subsections: [
          {
            title: "ForUnair",
            items: [
              "Account data: Only your basic user account credentials required for logging into the app are stored.",
              "Academic data: Academic information (class schedules, grades, campus announcements) is fetched directly from official Universitas Airlangga (UNAIR) servers in real time on your behalf. This academic data is never stored on Arya's servers.",
              "Third-party integration: ForUnair is an independent third-party tool and is not affiliated with, authorized by, or officially operated by Universitas Airlangga.",
              "Intellectual property and data ownership: The name, logo, trademarks, academic systems, and campus data of Universitas Airlangga are the sole property of Universitas Airlangga, not Arya Rizky Ardhi Pratama.",
              "Institutional policies: Your academic records remain governed by UNAIR's own institutional privacy policies and terms.",
            ],
          },
          {
            title: "KontrakPaham",
            items: [
              "Uploaded documents: Contract documents you upload are processed temporarily to run the AI analysis and are not kept permanently.",
              "Analysis history: Summaries and analysis records are saved solely to let you view your previous analyses again later. This history is accessible only through your authenticated account.",
              "No third-party sharing: Your uploaded documents and generated analysis results are never sold or shared with external marketing parties.",
              "Deletion upon request: You can request complete deletion of your analysis history at any time by contacting me.",
            ],
          },
          {
            title: "GriyaLapor",
            items: [
              "Financial records: Bookkeeping entries, transaction details, and notes you enter are stored securely in a database so you can access your records across devices.",
              "Private account scope: All financial data belongs strictly to your personal account and is not publicly visible or accessible to other users.",
              "No financial account access: GriyaLapor does not connect to your personal bank accounts, payment gateways, or financial institutions. Arya has no access to your banking credentials or funds.",
              "No data sales: Your business or financial figures are never sold, rented, or distributed to third parties.",
            ],
          },
          {
            title: "VPN aryariap",
            items: [
              "Strict no-logs policy: The VPN service maintains no traffic logs, DNS query logs, connection timestamps, or bandwidth activity logs.",
              "Relay only: The virtual server acts strictly as an encrypted network relay; no browsing history or packet contents are stored.",
              "Managed access: Access keys are provisioned individually by request and may be revoked at any time.",
            ],
          },
        ],
      },
      {
        id: "how-we-use-data",
        title: "3. How We Use Data",
        content: [
          "Data is used solely to provide, maintain, and improve the specific services you have chosen to use.",
          "I do not sell your personal data. I do not run third-party advertising networks or tracking scripts that monetize your personal information.",
        ],
      },
      {
        id: "data-retention",
        title: "4. Data Retention",
        content: [
          "Retention periods follow the product-specific rules described above:",
          "ForUnair retains account credentials until account deletion; academic data is never retained.",
          "KontrakPaham retains analysis history until you request its removal; source files are discarded after processing.",
          "GriyaLapor keeps transaction logs until you delete them or close your account.",
          "VPN aryariap retains no traffic data whatsoever.",
        ],
      },
      {
        id: "user-rights",
        title: "5. Your Rights",
        content: [
          "You have the right to inspect, correct, export, or permanently delete the personal data associated with your accounts.",
          "To exercise any of these rights, send an email to aryarizkyardhipratama@gmail.com with your account details. I will review and fulfill your request promptly.",
        ],
      },
      {
        id: "third-party-services",
        title: "6. Third-Party Services",
        content: [
          "Certain products interact with external infrastructure to deliver their features:",
          "AI Inference Provider (KontrakPaham): Contract text is passed via secure API to Groq, Inc. (groq.com) for running open-source large language model analysis. Data processed through Groq's API is governed by Groq's Privacy Policy (https://groq.com/privacy-policy/).",
          "UNAIR Official Infrastructure (ForUnair): Network requests for academic schedules and grades communicate directly with official Universitas Airlangga servers.",
        ],
      },
      {
        id: "policy-changes",
        title: "7. Changes to This Policy",
        content: [
          "I may update this Privacy Policy from time to time as products evolve. When changes occur, the 'Last updated' date at the top of this page will be revised.",
          "Your continued use of any aryariap service after an update constitutes acceptance of the revised policy.",
        ],
      },
    ],
  },
  id: {
    metaTitle: "Kebijakan Privasi · aryariap",
    pageTitle: "Kebijakan Privasi",
    eyebrow: "Hukum & Privasi",
    lastUpdated: "Terakhir diperbarui: 26 Agustus 2026",
    backToHub: "Kembali ke aryariap",
    contactHeading: "8. Kontak",
    contactLead: "Jika kamu punya pertanyaan seputar Kebijakan Privasi ini atau ingin meminta penghapusan data, silakan hubungi langsung lewat email atau media sosial (kontak nomor telepon dapat diberikan atas permintaan via email):",
    labels: {
      email: "Email",
      instagram: "Instagram",
      linkedin: "LinkedIn",
    },
    sections: [
      {
        id: "overview",
        title: "1. Ringkasan",
        content: [
          "Kebijakan Privasi ini menjelaskan bagaimana Arya Rizky Ardhi Pratama mengumpulkan, mengelola, dan melindungi data pada seluruh produk digital di bawah aryariap (termasuk ForUnair, KontrakPaham, GriyaLapor, dan VPN aryariap).",
          "Saya membuat dan mengoperasikan produk-produk ini sebagai pengembang independen di Surabaya, Indonesia. Saya menghargai privasi pengguna dan membatasi pengumpulan data hanya pada hal yang benar-benar dibutuhkan agar aplikasi berjalan dengan baik.",
        ],
      },
      {
        id: "data-collection",
        title: "2. Data yang Dikumpulkan",
        content: [
          "Pengelolaan data berbeda untuk tiap produk sesuai fungsinya:",
        ],
        subsections: [
          {
            title: "ForUnair",
            items: [
              "Data akun: Hanya data kredensial login akun pengguna yang disimpan untuk kebutuhan autentikasi aplikasi.",
              "Data akademik: Data jadwal kuliah, nilai, dan informasi kampus ditarik langsung dari server resmi Universitas Airlangga (UNAIR) secara waktu nyata (real-time). Data akademik ini tidak pernah disimpan di server Arya.",
              "Integrasi pihak ketiga: ForUnair adalah aplikasi pihak ketiga independen dan tidak terafiliasi resmi, didukung oleh, atau dinaungi oleh Universitas Airlangga.",
              "Hak kekayaan intelektual dan data kampus: Nama, logo, merek, sistem akademik, dan data milik Universitas Airlangga merupakan hak milik penuh Universitas Airlangga, bukan milik Arya Rizky Ardhi Pratama.",
              "Kebijakan kampus: Data akademik pengguna sepenuhnya tunduk pada kebijakan privasi dan sistem milik UNAIR.",
            ],
          },
          {
            title: "KontrakPaham",
            items: [
              "Dokumen yang diunggah: Berkas kontrak yang kamu unggah diproses sementara untuk analisis AI dan tidak disimpan secara permanen.",
              "Riwayat analisis: Ringkasan dan hasil analisis disimpan agar kamu bisa membukanya kembali di kemudian hari. Riwayat ini hanya dapat diakses oleh akun pembuatnya.",
              "Tidak dibagikan ke pihak ketiga: Dokumen maupun hasil analisis kontrak tidak pernah dijual atau diserahkan ke pihak ketiga untuk keperluan periklanan.",
              "Permintaan hapus data: Kamu bisa meminta penghapusan riwayat analisis kapan saja dengan menghubungi saya.",
            ],
          },
          {
            title: "GriyaLapor",
            items: [
              "Catatan keuangan: Pembukuan dan catatan transaksi yang kamu masukkan disimpan di database agar bisa diakses dari berbagai perangkat.",
              "Privasi akun: Data keuangan bersifat privat untuk akun masing-masing pengguna dan tidak dapat diakses pengguna lain.",
              "Tanpa akses rekening bank: GriyaLapor tidak terhubung dengan rekening bank, penyedia pembayaran, atau lembaga keuangan manapun. Arya tidak memiliki akses ke saldo maupun akun perbankan pengguna.",
              "Data tidak dijual: Data catatan transaksi dan angka bisnis pengguna tidak pernah dijual atau dibagikan ke pihak luar.",
            ],
          },
          {
            title: "VPN aryariap",
            items: [
              "Tanpa pencatatan lalu lintas (no-logs policy): Layanan VPN beroperasi dengan prinsip tanpa pencatatan untuk riwayat penelusuran (browsing), kueri DNS, maupun aktivitas data.",
              "Fungsi perantara jaringan (network relay): Server virtual hanya berfungsi sebagai penerus jaringan terenkripsi; tidak ada data aktivitas internet yang disimpan.",
              "Akses terbatas: Akses diberikan atas permohonan pribadi dan dapat dicabut sewaktu-waktu.",
            ],
          },
        ],
      },
      {
        id: "how-we-use-data",
        title: "3. Penggunaan Data",
        content: [
          "Data digunakan semata-mata untuk menjalankan dan meningkatkan fungsi aplikasi yang kamu gunakan.",
          "Saya tidak menjual data pribadi pengguna dan tidak memasang jaringan iklan pihak ketiga yang memanfaatkan data pribadimu.",
        ],
      },
      {
        id: "data-retention",
        title: "4. Penyimpanan Data",
        content: [
          "Lama penyimpanan data disesuaikan dengan ketentuan masing-masing produk:",
          "ForUnair menyimpan data akun sampai ada permintaan hapus akun; data akademik tidak pernah disimpan.",
          "KontrakPaham menyimpan riwayat analisis sampai kamu meminta penghapusan; dokumen mentah langsung dibuang setelah analisis selesai.",
          "GriyaLapor menyimpan catatan pembukuan selama akun aktif atau hingga dihapus oleh pengguna.",
          "VPN aryariap tidak menyimpan catatan lalu lintas internet sama sekali.",
        ],
      },
      {
        id: "user-rights",
        title: "5. Hak Pengguna",
        content: [
          "Kamu berhak melihat, memperbaiki, meminta salinan, atau menghapus seluruh data yang terkait dengan akunmu.",
          "Untuk mengajukan permohonan penghapusan atau koreksi data, kirimkan email ke aryarizkyardhipratama@gmail.com. Saya akan memproses permohonanmu secepatnya.",
        ],
      },
      {
        id: "third-party-services",
        title: "6. Layanan Pihak Ketiga",
        content: [
          "Sebagian produk mengandalkan infrastruktur pihak luar untuk menjalankan fungsinya:",
          "Penyedia Inferensi AI (KontrakPaham): Teks kontrak dikirim secara aman melalui antarmuka pemrograman aplikasi (API) ke Groq, Inc. (groq.com) untuk menjalankan pemrosesan model kecerdasan buatan sumber terbuka (open-source AI). Data yang diproses melalui API Groq tunduk pada Kebijakan Privasi Groq (https://groq.com/privacy-policy/).",
          "Server Resmi UNAIR (ForUnair): Pengambilan data jadwal kuliah dan nilai berkomunikasi langsung secara waktu nyata dengan sistem informasi Universitas Airlangga.",
        ],
      },
      {
        id: "policy-changes",
        title: "7. Perubahan Kebijakan",
        content: [
          "Kebijakan ini disediakan apa adanya (as-is) dan dapat diperbarui sewaktu-waktu jika ada perkembangan fitur atau aturan baru. Tanggal 'Terakhir diperbarui' di bagian atas akan disesuaikan setiap kali ada perubahan.",
          "Dengan terus menggunakan layanan aryariap setelah perubahan diperbarui, kamu menyetujui isi kebijakan yang baru.",
        ],
      },
    ],
  },
};

export const termsCopy: Record<Lang, LegalPageCopy> = {
  en: {
    metaTitle: "Terms of Service · aryariap",
    pageTitle: "Terms of Service",
    eyebrow: "Legal & Conditions",
    lastUpdated: "Last updated: August 26, 2026",
    backToHub: "Back to aryariap",
    contactHeading: "9. Contact",
    contactLead: "If you have questions about these Terms of Service or need assistance, reach out directly via email or social channels (phone contact can be provided upon request via email):",
    labels: {
      email: "Email",
      instagram: "Instagram",
      linkedin: "LinkedIn",
    },
    sections: [
      {
        id: "acceptance",
        title: "1. Acceptance of Terms",
        content: [
          "By accessing or using any website, application, or service operated under aryariap (including ForUnair, KontrakPaham, GriyaLapor, and VPN aryariap), you agree to be bound by these Terms of Service.",
          "If you do not agree with any part of these terms, please discontinue using the services.",
        ],
      },
      {
        id: "description",
        title: "2. Description of Services",
        content: [
          "aryariap is an independent software portfolio created and maintained by Arya Rizky Ardhi Pratama, featuring several dedicated tools:",
          "ForUnair: A productivity application for UNAIR students to view class schedules, tasks, and campus info in one unified interface in real time.",
          "KontrakPaham: An AI-assisted contract review tool that translates legal text into plain language summaries and risk flags.",
          "GriyaLapor: A financial ledger and bookkeeping tool tailored for PPOB agents to record daily transactions and track revenue.",
          "VPN aryariap: A private WireGuard VPN service provided on request for secure network routing.",
        ],
      },
      {
        id: "disclaimers",
        title: "3. Important Disclaimers",
        content: [
          "Please review the specific disclaimers for each product below:",
        ],
        subsections: [
          {
            title: "KontrakPaham",
            items: [
              "Not legal advice: Analysis generated by KontrakPaham is powered by automated artificial intelligence models and is provided strictly for educational and informational purposes.",
              "No attorney-client relationship: Using KontrakPaham does not create a lawyer-client relationship.",
              "Professional consultation: Always consult a licensed advocate or legal professional before signing binding contracts or making legal decisions.",
              "No liability for decisions: Arya Rizky Ardhi Pratama is not liable for actions taken or agreements entered into based on AI-generated summaries.",
            ],
          },
          {
            title: "ForUnair",
            items: [
              "Independent integration: ForUnair is developed independently and is not affiliated with, authorized by, or endorsed by Universitas Airlangga.",
              "Trademarks and data ownership: All logos, names, and academic records belonging to Universitas Airlangga remain the exclusive intellectual property of Universitas Airlangga.",
              "Data source reliance: Academic data accuracy depends entirely on UNAIR's official server responses. Arya is not responsible for delayed, missing, or inaccurate information originating from university systems.",
              "Integration tool: This tool serves as an independent client interface for student convenience.",
            ],
          },
          {
            title: "GriyaLapor",
            items: [
              "User responsibility: All transaction records, numbers, and bookkeeping entries entered into GriyaLapor are the sole responsibility of the user.",
              "No financial advice: Arya does not provide accounting, tax, investment, or financial advisory services through GriyaLapor.",
            ],
          },
          {
            title: "VPN aryariap",
            items: [
              "Lawful use only: The VPN must be used exclusively for lawful networking purposes.",
              "No liability for misuse: Arya is not responsible for any misuse, unauthorized activity, or violations committed through the VPN connection.",
              "Revocation of access: Access may be revoked immediately and without prior notice in the event of suspected abuse or policy violations.",
            ],
          },
        ],
      },
      {
        id: "user-responsibilities",
        title: "4. User Responsibilities",
        content: [
          "When using aryariap products, you agree to:",
          "Comply with all applicable laws and regulations in the Republic of Indonesia.",
          "Refrain from attempting to breach, reverse-engineer, overload, or disrupt application infrastructure.",
          "Never attempt to access data belonging to other users or bypass authentication barriers.",
          "Maintain the confidentiality of your account credentials.",
        ],
      },
      {
        id: "service-availability",
        title: "5. Service Availability",
        content: [
          "All services are provided on an 'as-is' and 'as-available' basis without uptime warranties of any kind.",
          "As an independent developer, I do not guarantee uninterrupted uptime or error-free operation. I reserve the right to modify, suspend, or discontinue any product or feature at any time without prior notice.",
        ],
      },
      {
        id: "intellectual-property",
        title: "6. Intellectual Property",
        content: [
          "All products, codebases, user interfaces, branding, visual designs, and written content across aryariap are the intellectual property of Arya Rizky Ardhi Pratama unless explicitly stated otherwise.",
          "Third-party trademarks and names, such as the name, logo, and academic systems of Universitas Airlangga, remain the sole property of their respective owners.",
          "You may not copy, reproduce, distribute, or create derivative works from these assets without prior written consent.",
        ],
      },
      {
        id: "limitation-of-liability",
        title: "7. Limitation of Liability",
        content: [
          "To the maximum extent permitted by applicable Indonesian law, Arya Rizky Ardhi Pratama shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of or inability to use the services.",
        ],
      },
      {
        id: "governing-law",
        title: "8. Governing Law",
        content: [
          "These Terms of Service are governed by and construed in accordance with the laws of the Republic of Indonesia.",
          "Any disputes arising from these terms or your use of the services shall be resolved within the jurisdiction of the competent courts of Indonesia.",
        ],
      },
    ],
  },
  id: {
    metaTitle: "Syarat dan Ketentuan · aryariap",
    pageTitle: "Syarat dan Ketentuan",
    eyebrow: "Hukum & Ketentuan",
    lastUpdated: "Terakhir diperbarui: 26 Agustus 2026",
    backToHub: "Kembali ke aryariap",
    contactHeading: "9. Kontak",
    contactLead: "Jika ada pertanyaan mengenai Syarat dan Ketentuan ini atau butuh bantuan, silakan hubungi langsung lewat email atau media sosial (kontak nomor telepon dapat diberikan atas permintaan via email):",
    labels: {
      email: "Email",
      instagram: "Instagram",
      linkedin: "LinkedIn",
    },
    sections: [
      {
        id: "acceptance",
        title: "1. Penerimaan Ketentuan",
        content: [
          "Dengan mengakses atau menggunakan situs, aplikasi, maupun layanan di bawah aryariap (termasuk ForUnair, KontrakPaham, GriyaLapor, dan VPN aryariap), kamu menyetujui seluruh isi Syarat dan Ketentuan ini.",
          "Jika kamu tidak menyetujui bagian manapun dari ketentuan ini, silakan hentikan penggunaan layanan.",
        ],
      },
      {
        id: "description",
        title: "2. Deskripsi Layanan",
        content: [
          "aryariap adalah portofolio produk perangkat lunak independen yang dibuat dan dikelola oleh Arya Rizky Ardhi Pratama, mencakup beberapa aplikasi:",
          "ForUnair: Aplikasi produktivitas untuk mahasiswa UNAIR untuk melihat jadwal kuliah, tugas, dan info kampus dalam satu tampilan terpadu secara waktu nyata (real-time).",
          "KontrakPaham: Alat bantu analisis kontrak berbasis kecerdasan buatan (AI) untuk menerjemahkan klausul hukum menjadi penjelasan sederhana dan catatan risiko.",
          "GriyaLapor: Aplikasi pembukuan harian untuk agen PPOB dalam mencatat transaksi dan memantau pendapatan.",
          "VPN aryariap: Layanan WireGuard VPN privat berbasis permohonan untuk kebutuhan perantara jaringan (network relay) yang aman.",
        ],
      },
      {
        id: "disclaimers",
        title: "3. Batasan dan Tanggung Jawab Khusus",
        content: [
          "Harap perhatikan batasan penting untuk tiap produk berikut:",
        ],
        subsections: [
          {
            title: "KontrakPaham",
            items: [
              "Bukan nasihat hukum: Hasil analisis KontrakPaham diproses oleh model kecerdasan buatan dan bersifat murni informatif serta edukatif.",
              "Tidak menciptakan hubungan hukum advokat-klien: Penggunaan tools ini tidak menggantikan peran advokat atau konsultan hukum profesional.",
              "Konsultasi profesional: Selalu konsultasikan dokumen penting kepada advokat berlisensi sebelum menandatangani perjanjian yang mengikat.",
              "Bebas tanggung jawab: Arya Rizky Ardhi Pratama tidak bertanggung jawab atas keputusan bisnis, hukum, atau kerugian yang timbul akibat penggunaan analisis AI.",
            ],
          },
          {
            title: "ForUnair",
            items: [
              "Integrasi independen: ForUnair dikembangkan secara mandiri dan tidak terafiliasi resmi, diotorisasi, atau dinaungi oleh Universitas Airlangga.",
              "Kepemilikan merek dan data: Seluruh logo, nama, merek, dan data akademik milik Universitas Airlangga merupakan hak kekayaan intelektual penuh dari Universitas Airlangga.",
              "Ketergantungan server: Keakuratan dan kelancaran data jadwal atau nilai bergantung pada server resmi UNAIR. Arya tidak bertanggung jawab atas data kampus yang terlambat, keliru, atau tidak terbarui dari server universitas.",
              "Alat integrasi pembantu: Aplikasi ini berfungsi sebagai antarmuka alternatif untuk kemudahan mahasiswa.",
            ],
          },
          {
            title: "GriyaLapor",
            items: [
              "Tanggung jawab catatan: Seluruh data pembukuan dan transaksi yang dimasukkan merupakan tanggung jawab penuh pengguna.",
              "Bukan nasihat keuangan: Arya tidak menyediakan layanan konsultasi akuntansi, perpajakan, atau nasihat keuangan melalui GriyaLapor.",
            ],
          },
          {
            title: "VPN aryariap",
            items: [
              "Hanya untuk tujuan yang sah: VPN wajib digunakan untuk aktivitas internet yang sesuai hukum yang berlaku.",
              "Bebas tanggung jawab penyalahgunaan: Arya tidak bertanggung jawab atas penyalahgunaan akses oleh pengguna.",
              "Pencabutan akses: Akses VPN dapat dicabut sewaktu-waktu tanpa pemberitahuan jika terjadi indikasi pelanggaran.",
            ],
          },
        ],
      },
      {
        id: "user-responsibilities",
        title: "4. Kewajiban Pengguna",
        content: [
          "Saat menggunakan layanan aryariap, kamu setuju untuk:",
          "Mematuhi seluruh peraturan perundang-undangan yang berlaku di Republik Indonesia.",
          "Tidak mencoba merusak, membobol, membebani secara berlebih, atau merekayasa balik sistem aplikasi.",
          "Tidak mencoba mengakses data pengguna lain atau melewati pembatasan keamanan.",
          "Menjaga kerahasiaan akun dan data login pribadi.",
        ],
      },
      {
        id: "service-availability",
        title: "5. Ketersediaan Layanan",
        content: [
          "Layanan disediakan apa adanya (as-is) dan selama tersedia (as-available) tanpa jaminan ketersediaan tanpa henti (no uptime guarantee).",
          "Sebagai pengembang independen, saya berhak mengubah, memperbarui, menghentikan sementara, atau menutup layanan kapan saja tanpa kewajiban pemberitahuan sebelumnya.",
        ],
      },
      {
        id: "intellectual-property",
        title: "6. Hak Kekayaan Intelektual",
        content: [
          "Seluruh kode, desain antarmuka, aset visual, logo, dan konten tertulis pada aryariap merupakan hak cipta milik Arya Rizky Ardhi Pratama kecuali dinyatakan lain.",
          "Merek dagang, nama, dan logo pihak ketiga seperti nama dan logo Universitas Airlangga tetap merupakan hak milik eksklusif dari pemiliknya masing-masing.",
          "Dilarang menduplikasi, menyalin, atau mendistribusikan ulang aset tanpa izin tertulis sebelumnya.",
        ],
      },
      {
        id: "limitation-of-liability",
        title: "7. Batasan Tanggung Jawab",
        content: [
          "Sepanjang diizinkan oleh hukum Republik Indonesia, Arya Rizky Ardhi Pratama tidak bertanggung jawab atas kerugian tidak langsung, kerugian insidental, atau hilangnya keuntungan yang timbul dari penggunaan atau ketidakmampuan menggunakan layanan.",
        ],
      },
      {
        id: "governing-law",
        title: "8. Hukum yang Berlaku",
        content: [
          "Syarat dan Ketentuan ini diatur dan ditafsirkan sesuai dengan hukum yang berlaku di Negara Kesatuan Republik Indonesia.",
          "Segala perselisihan yang timbul akan diselesaikan melalui yurisdiksi pengadilan yang berwenang di Indonesia.",
        ],
      },
    ],
  },
};
