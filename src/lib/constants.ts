/** Centralised site-wide constants for LPK Kayla Cipta Mandiri Sriwijaya */

export const SITE = {
  name: "KAYLA HOTEL ACADEMY",
  fullName: "KAYLA HOTEL ACADEMY",
  tagline: "Kuliah Singkat Kerja Mendunia",
  address:
    "Jalan Boulevard Raya Kav. 1, Perumahan Citraland, Kelurahan Keramasan, Kecamatan Kertapati, Kota Palembang, Provinsi Sumatera Selatan, Kode Pos 30259",
  phone: "085121289388",
  phoneHref: "https://wa.me/6285121289388",
  email: "kaylaciptamandiri@gmail.com",
  registrationPeriod: "November–Desember",
  copyrightYear: 2026,
} as const;

export const FEES = {
  total: "Rp12.500.000",
  feeItems: [
    { label: "Sertifikasi", icon: "certificate" },
    { label: "Buku diklat", icon: "book" },
    { label: "Seragam", icon: "shirt" },
    { label: "Bahan baku praktik", icon: "tools" },
    { label: "Field trip", icon: "map" },
  ],
} as const;

export const PROGRAMS = [
  {
    id: "front-office",
    icon: "person",
    title: "Front Office",
    units: [
      "Menyediakan layanan resepsionis untuk akomodasi.",
      "Mengoperasikan sistem reservasi terkomputerisasi.",
      "Memelihara catatan keuangan tamu.",
      "Menerima dan meneruskan panggilan telepon dalam bahasa Inggris, Jepang, dan Korea.",
    ],
  },
  {
    id: "housekeeping",
    icon: "housekeeping",
    title: "Housekeeping",
    units: [
      "Membersihkan dan menyiapkan kamar bagi tamu.",
      "Membersihkan area publik, fasilitas, dan peralatan.",
      "Mencuci linen dan pakaian tamu.",
      "Menyediakan fasilitas untuk barang hilang dan ditemukan.",
    ],
  },
  {
    id: "kitchen",
    icon: "kitchen",
    title: "Kitchen",
    units: [
      "Menerapkan teknik dasar memasak secara komersial.",
      "Menerapkan prosedur keselamatan saat menangani bahan makanan.",
      "Membersihkan dan merawat peralatan dapur.",
      "Merencanakan, menyiapkan, dan menyajikan hidangan prasmanan.",
    ],
  },
  {
    id: "fnb",
    icon: "restaurant",
    title: "Food and Beverage Service",
    units: [
      "Menerima pesanan makanan dan memberikan pelayanan di meja.",
      "Menyiapkan dan menyajikan minuman nonalkohol.",
      "Menyediakan layanan kamar.",
      "Menangani dan menyelesaikan keluhan pelanggan.",
    ],
  },
  {
    id: "barista",
    icon: "coffee",
    title: "Barista",
    units: [
      "Menyiapkan bahan baku dan perlengkapan kopi.",
      "Menyiapkan dan memelihara peralatan kopi.",
      "Membuat dan menyajikan minuman berbasis espresso.",
      "Membuat dan menyajikan kopi dengan metode manual brew.",
    ],
  },
  {
    id: "language",
    icon: "chat",
    title: "Basic English, Japanese, and Korean for Hospitality",
  },
] as const;

export type ProgramIconKey = (typeof PROGRAMS)[number]["icon"];

export const HEALTH_REQUIREMENTS = [
  "Tidak buta warna, tidak bertato, tidak bertindik, dan bebas narkoba",
  "Tidak memiliki mata minus/silinder tinggi",
] as const;

export const REQUIRED_DOCUMENTS = [
  { label: "KTP", variant: "default" as const },
  { label: "Kartu Keluarga (KK)", variant: "default" as const },
  { label: "Akta Kelahiran", variant: "default" as const },
  { label: "Ijazah SD, SMP, SMA/SMK", variant: "highlight" as const },
] as const;

export const GENERAL_REQUIREMENTS = [
  { label: "Jenis Kelamin", value: "Laki-laki / Perempuan", color: "navy" as const },
  { label: "Usia", value: "18 – 38 tahun", color: "blue" as const },
  { label: "Pendidikan Minimal", value: "SMA/SMK atau sederajat", color: "navy" as const },
] as const;

export const HEIGHT_REQUIREMENTS = [
  { label: "Laki-laki", value: "160 cm", variant: "subtle" as const },
  { label: "Perempuan", value: "150 cm", variant: "yellow" as const },
] as const;

export type ActivityVideo = {
  type: "youtube" | "tiktok";
  url: string;
  videoId?: string;
};

export interface Activity {
  id: string;
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  date: string;
  variant?: "featured" | "default";
  mediaType: "image" | "video";
  image?: string;
  video?: ActivityVideo;
  content: readonly string[];
}

export const ACTIVITIES: readonly Activity[] = [
  {
    id: "act-1",
    slug: "workshop-pengembangan-model-pembelajaran-industri",
    category: "Kegiatan",
    title: "Workshop Model Pembelajaran Berstandar Industri bersama Dr. (Cand) Hadi Sutrisno, S.E., M.M., CHA",
    excerpt:
      "Workshop 'Pengembangan Model Pembelajaran Berstandar Dunia Industri' bagi para instruktur LPK, dengan narasumber Dr. (Cand) Hadi Sutrisno, S.E., M.M., CHA.",
    date: "28 Oktober 2026",
    variant: "featured",
    mediaType: "image",
    image: "/activities/workshop.jpg",
    content: [
      "LPK-LN Kayla Cipta Mandiri Sriwijaya menggelar workshop 'Pengembangan Model Pembelajaran Berstandar Dunia Industri' yang diikuti seluruh instruktur dan pengajar. Tujuannya meningkatkan mutu pembelajaran serta menyelaraskan pelatihan dengan kebutuhan industri dan standar kompetensi internasional.",
      "Narasumber utama, Dr. (Cand) Hadi Sutrisno, S.E., M.M., CHA, seorang praktisi perhotelan sekaligus pakar pengembangan sumber daya manusia, memaparkan materi dan kurikulum pelatihan berbasis standar ASEAN dan internasional untuk bidang perhotelan dan hospitality. Pembahasan mencakup penyelarasan kompetensi, standar pelayanan, dan pembelajaran vokasi yang berorientasi pada dunia kerja global.",
      "Materi juga menekankan kompetensi praktis hospitality, standar kebersihan dan sanitasi, komunikasi lintas budaya, serta etos kerja profesional. Para instruktur didorong menerapkan standar tersebut dalam pembelajaran agar peserta memiliki keterampilan, sikap, dan profesionalisme yang dibutuhkan industri.",
      "Workshop ini juga menjadi forum diskusi internal untuk mengevaluasi pelatihan, membahas pengembangan kurikulum, dan mengidentifikasi tantangan lembaga. Melalui kegiatan ini, LPK-LN Kayla Cipta Mandiri Sriwijaya berkomitmen meningkatkan kualitas instruktur dan menerapkan kurikulum berstandar ASEAN dan internasional, agar lulusannya kompeten, disiplin, adaptif, dan siap bersaing di pasar kerja global.",
    ]
  },
  {
    id: "act-2",
    slug: "video-dokumentasi-workshop-pengembangan-model-pembelajaran-industri",
    category: "Kegiatan",
    title: "Video Dokumentasi Workshop bersama Dr. (Cand) Hadi Sutrisno, S.E., M.M., CHA",
    excerpt:
      "Rekaman workshop 'Pengembangan Model Pembelajaran Berstandar Dunia Industri' bagi para instruktur LPK, dengan narasumber Dr. (Cand) Hadi Sutrisno, S.E., M.M., CHA.",
    date: "28 Oktober 2026",
    variant: "featured",
    mediaType: "video",
    video: {
      type: "tiktok",
      url: "https://www.tiktok.com/@zulfikritvchannel/video/7702404293399219476",
      videoId: "7702404293399219476",
    },
    // Optional fallback image for card thumbnail / SEO preview
    image: "/activities/workshop.jpg",
    content: [
      "Video ini mendokumentasikan workshop 'Pengembangan Model Pembelajaran Berstandar Dunia Industri' yang digelar LPK-LN Kayla Cipta Mandiri Sriwijaya bagi seluruh instruktur dan pengajar, dengan narasumber Dr. (Cand) Hadi Sutrisno, S.E., M.M., CHA.",
      "Dalam rekaman ini, Anda dapat menyaksikan suasana kegiatan, pemaparan kurikulum pelatihan berstandar ASEAN dan internasional untuk bidang perhotelan, serta diskusi internal para instruktur.",
    ]
  },
  {
    id: "act-3",
    slug: "kunjungan-kepala-dinas-pendidikan-provinsi-sumsel",
    category: "Kegiatan",
    title: "Kunjungan Kepala Dinas Pendidikan Provinsi Sumatera Selatan, Ibu Hj. Mondyaboni, S.E., S.Kom., M.Si., M.Pd",
    excerpt:
      "Kepala Dinas Pendidikan Provinsi Sumatera Selatan, Ibu Hj. Mondyaboni, S.E., S.Kom., M.Si., M.Pd, berkunjung ke LPK-LN Kayla Cipta Mandiri Sriwijaya dan memberikan arahan kepada para instruktur.",
    date: "28 Oktober 2026",
    variant: "default",
    mediaType: "image",
    image: "/activities/kunjungan.jpeg",
    content: [
      "LPK-LN Kayla Cipta Mandiri Sriwijaya menerima kunjungan kerja resmi Kepala Dinas Pendidikan Provinsi Sumatera Selatan, Ibu Hj. Mondyaboni, S.E., S.Kom., M.Si., M.Pd.",
      "Dalam kunjungan ini, beliau meninjau langsung sarana dan prasarana pelatihan, kelayakan laboratorium praktik (Front Office, Housekeeping, Restaurant, dan Barista), serta kesiapan sistem pembelajaran lembaga dalam menyalurkan tenaga kerja ke luar negeri.",
      "Ibu Hj. Mondyaboni mengapresiasi komitmen LPK-LN Kayla Cipta Mandiri Sriwijaya dalam mendukung program pemerintah daerah untuk menekan angka pengangguran terbuka melalui pendidikan vokasi yang terarah dan bersertifikasi resmi.",
      "Beliau juga memotivasi para instruktur dan staf untuk menjaga mutu pelatihan dan memperluas jejaring kemitraan, agar putra-putri Sumatera Selatan memiliki daya saing yang unggul di pasar tenaga kerja internasional.",
    ],
  },
  {
    id: "act-4",
    slug: "mou-lpk-kayla-cipta-mandiri-dengan-hotel-batiqa",
    category: "MoU",
    title: "MoU LPK-LN Kayla Cipta Mandiri Sriwijaya dengan Hotel Batiqa",
    excerpt:
      "LPK-LN Kayla Cipta Mandiri Sriwijaya dan Hotel Batiqa menandatangani MoU kerja sama di bidang pendidikan dan pelatihan perhotelan.",
    date: "28 Oktober 2026",
    variant: "default",
    mediaType: "image",
    image: "/activities/mou.jpeg",
    content: [
      "LPK-LN Kayla Cipta Mandiri Sriwijaya dan manajemen Hotel Batiqa Palembang menandatangani nota kesepahaman (MoU) di bidang pendidikan dan pelatihan perhotelan.",
      "Ruang lingkup MoU mencakup tempat praktik kerja lapangan bagi peserta didik, program dosen tamu dari praktisi hotel, dan peluang rekrutmen bagi lulusan terbaik.",
    ],
  },
];

export const NAV_LINKS = [
  { href: "/#tentang-kami", label: "Tentang Kami" },
  { href: "/#program", label: "Bidang Kerja" },
  { href: "/#biaya", label: "Biaya" },
  { href: "/#kegiatan", label: "Kegiatan" },
  { href: "/#persyaratan", label: "Persyaratan" },
] as const;
