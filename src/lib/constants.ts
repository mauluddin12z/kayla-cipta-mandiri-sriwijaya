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
  registrationPeriod: "Januari - Februari",
  copyrightYear: 2026,
} as const;

export type FeeFacilityIconKey =
  | "certificate"
  | "book"
  | "shirt"
  | "tools"
  | "map";

export const FEES = {
  total: "Rp12.500.000",
  totalDuration: "1 Tahun (12 Bulan)",
  durationSummary: "6 Bulan Pendidikan & Pelatihan + 6 Bulan Magang di Malaysia",
  whatsappConsultMessage:
    "Halo Admin Kayla Hotel Academy, saya ingin berkonsultasi mengenai biaya dan alur program 1 tahun (6 bulan pelatihan & 6 bulan program magang di Malaysia).",
  phases: [
    {
      step: "Tahap 1",
      months: "Bulan 1–6",
      duration: "6 Bulan",
      title: "Pendidikan dan Pelatihan",
      location: "Kayla Hotel Academy, Palembang",
      description:
        "Peserta menjalani pendidikan dan pelatihan di Kayla Hotel Academy untuk menguasai kompetensi kerja serta praktik perhotelan berstandar industri.",
    },
    {
      step: "Tahap 2",
      months: "Bulan 7–12",
      duration: "6 Bulan",
      title: "Program Magang di Malaysia",
      location: "Hotel-Hotel di Malaysia",
      badge: "🇲🇾 Internasional",
      description:
        "Setelah menyelesaikan pendidikan, peserta diarahkan untuk mengikuti program magang di hotel-hotel Malaysia sesuai persyaratan, ketentuan, dan ketersediaan penempatan.",
    },
  ],
  facilities: [
    {
      label: "Sertifikasi",
      description: "Uji dan sertifikasi kompetensi pelatihan kerja perhotelan",
      icon: "certificate" as FeeFacilityIconKey,
    },
    {
      label: "Buku diklat",
      description: "Modul materi dan panduan pembelajaran terstruktur",
      icon: "book" as FeeFacilityIconKey,
    },
    {
      label: "Seragam",
      description: "Seragam resmi peserta selama masa pendidikan & praktik",
      icon: "shirt" as FeeFacilityIconKey,
    },
    {
      label: "Bahan Baku Praktik",
      description: "Kebutuhan bahan praktik langsung di laboratorium pelatihan",
      icon: "tools" as FeeFacilityIconKey,
    },
    {
      label: "Field trip",
      description: "Kunjungan lapangan untuk mengenal operasional industri nyata",
      icon: "map" as FeeFacilityIconKey,
    },
  ],
  feeItems: [
    "Sertifikasi",
    "Buku diklat",
    "Seragam",
    "Bahan Baku Praktik",
    "Field trip",
  ],
  placementNote:
    "Program magang di hotel-hotel Malaysia diikuti setelah peserta menyelesaikan masa pendidikan 6 bulan, sesuai persyaratan, ketentuan, dan ketersediaan penempatan.",
} as const;

export const SOCIAL_LINKS = [
  {
    label: "TikTok",
    handle: "@kaylahotelacademy",
    href: "https://www.tiktok.com/@kaylahotelacademy",
  },
  {
    label: "Instagram",
    handle: "@kaylahotelacademy",
    href: "https://www.instagram.com/kaylahotelacademy/",
  },
] as const;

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
  {
    label: "Jenis Kelamin",
    value: "Laki-laki / Perempuan",
    color: "navy" as const,
  },
  { label: "Usia", value: "18 – 38 tahun", color: "blue" as const },
  {
    label: "Pendidikan Minimal",
    value: "SMA/SMK atau sederajat",
    color: "navy" as const,
  },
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
  date?: string;
  variant?: "featured" | "default";
  mediaType: "image" | "video";
  image?: string;
  imageAlt?: string;
  imagePosition?: string;
  gallery?: readonly {
    src: string;
    alt: string;
    width: number;
    height: number;
    objectPosition?: string;
  }[];
  video?: ActivityVideo;
  content: readonly string[];
}

export const BATIQA_MOU_SLUG =
  "mou-lpk-kayla-cipta-mandiri-dengan-hotel-batiqa";

export const ACTIVITIES: readonly Activity[] = [
  {
    id: "act-8",
    slug: "orientasi-peserta-dan-penutupan-pelatihan-vokasi-terintegrasi-dengan-industri",
    category: "Kegiatan",
    title:
      'Kayla Hotel Academy Menghadiri Undangan "Orientasi Peserta dan Penutupan Pelatihan Vokasi Terintegrasi dengan Industri"',
    excerpt:
      "Perwakilan Kayla Hotel Academy menghadiri kegiatan Orientasi Peserta dan Penutupan Pelatihan Vokasi Terintegrasi dengan Industri serta berfoto bersama Menteri Ketenagakerjaan RI.",
    date: "7 Desember 2026",
    mediaType: "image",
    image: "/activities/orientasi-pelatihan-vokasi-kemnaker-sampul.jpeg",
    imageAlt:
      "Panggung utama kegiatan Orientasi Peserta dan Penutupan Pelatihan Vokasi Terintegrasi dengan Industri pada Senin, 7 Desember 2026.",
    gallery: [
      {
        src: "/activities/orientasi-pelatihan-vokasi-kemnaker-1.jpeg",
        alt: "Perwakilan Kayla Hotel Academy berfoto bersama Menteri Ketenagakerjaan RI yang hadir dalam acara tersebut.",
        width: 768,
        height: 1024,
      },
      {
        src: "/activities/orientasi-pelatihan-vokasi-kemnaker-2.jpeg",
        alt: "Perwakilan Kayla Hotel Academy berfoto bersama tamu undangan dan pejabat daerah di lokasi kegiatan.",
        width: 576,
        height: 1024,
        objectPosition: "center 65%",
      },
    ],
    content: [
      'Pada Senin, 7 Desember 2026, perwakilan Kayla Hotel Academy menghadiri undangan kegiatan "Orientasi Peserta dan Penutupan Pelatihan Vokasi Terintegrasi dengan Industri" yang diselenggarakan oleh Kementerian Ketenagakerjaan (Kemnaker).',
      "Kegiatan tersebut turut dihadiri langsung oleh Menteri Ketenagakerjaan Republik Indonesia. Dalam kesempatan ini, perwakilan Kayla Hotel Academy mengabadikan momen foto bersama Menteri Ketenagakerjaan serta bersilaturahmi dengan jajaran pejabat dan pemangku kepentingan bidang pelatihan vokasi.",
      "Kehadiran Kayla Hotel Academy pada acara ini menjadi wujud komitmen lembaga dalam mendukung ekosistem pelatihan vokasi yang terintegrasi erat dengan kebutuhan dunia industri.",
    ],
  },
  {
    id: "act-5",
    slug: "sosialisasi-smk-negeri-1-palembang",
    category: "Kegiatan",
    title: "Sosialisasi LPK Kayla Hotel Academy di SMK Negeri 1 Palembang",
    excerpt:
      "LPK Kayla Hotel Academy memperkenalkan pelatihan perhotelan kepada siswa SMK Negeri 1 Palembang melalui kegiatan sosialisasi.",
    date: "7 Desember 2026",
    mediaType: "image",
    image: "/activities/sosialisasi-smkn-1-palembang-sampul.jpeg",
    imageAlt: "Sejumlah siswa SMK Negeri 1 Palembang mengangkat tangan saat sosialisasi.",
    imagePosition: "center 70%",
    gallery: [
      {
        src: "/activities/sosialisasi-smkn-1-palembang-1.jpeg",
        alt: "Seorang siswa berfoto bersama pemateri di ruang sosialisasi.",
        width: 1200,
        height: 1600,
      },
      {
        src: "/activities/sosialisasi-smkn-1-palembang-2.jpeg",
        alt: "Seorang siswi berdiri di samping pemateri yang memegang mikrofon.",
        width: 1200,
        height: 1600,
      },
      {
        src: "/activities/sosialisasi-smkn-1-palembang-3.jpeg",
        alt: "Pemateri menyerahkan benda kepada seorang siswi saat sosialisasi.",
        width: 1200,
        height: 1600,
      },
    ],
    content: [
      "LPK Kayla Hotel Academy mengadakan sosialisasi di SMK Negeri 1 Palembang untuk memperkenalkan pelatihan perhotelan kepada para siswa.",
      "Selama kegiatan, sejumlah siswa mengangkat tangan dan berinteraksi langsung dengan pemateri.",
    ],
  },
  {
    id: "act-6",
    slug: "sosialisasi-smk-negeri-8-palembang",
    category: "Kegiatan",
    title: "Sosialisasi LPK Kayla Hotel Academy di SMK Negeri 8 Palembang",
    excerpt:
      "LPK Kayla Hotel Academy memperkenalkan pelatihan perhotelan dan pariwisata kepada siswa SMK Negeri 8 Palembang.",
    date: "7 Desember 2026",
    mediaType: "image",
    image: "/activities/sosialisasi-smkn-8-palembang-sampul.jpeg",
    imageAlt:
      "Siswa SMK Negeri 8 Palembang mengikuti presentasi Kayla Hotel Academy.",
    content: [
      "LPK Kayla Hotel Academy mengadakan sosialisasi di SMK Negeri 8 Palembang pada 7 Desember 2026. Para siswa mengikuti presentasi tentang pelatihan kerja di bidang perhotelan dan pariwisata.",
    ],
  },
  {
    id: "act-7",
    slug: "sosialisasi-smk-negeri-1-indralaya-selatan",
    category: "Kegiatan",
    title:
      "Sosialisasi LPK Kayla Hotel Academy di SMK Negeri 1 Indralaya Selatan",
    excerpt:
      "LPK Kayla Hotel Academy memperkenalkan pelatihan perhotelan kepada siswa SMK Negeri 1 Indralaya Selatan.",
    date: "Kamis, 3 Desember 2026",
    mediaType: "image",
    image: "/activities/sosialisasi-smkn-1-indralaya-selatan-sampul.jpeg",
    imageAlt: "Pemateri berbicara dengan mikrofon di SMK Negeri 1 Indralaya Selatan.",
    imagePosition: "center 54%",
    gallery: [
      {
        src: "/activities/sosialisasi-smkn-1-indralaya-selatan-1.jpeg",
        alt: "Siswi berkerudung cokelat berfoto bersama pemateri.",
        width: 1200,
        height: 1600,
      },
      {
        src: "/activities/sosialisasi-smkn-1-indralaya-selatan-2.jpeg",
        alt: "Siswi berkerudung krem berfoto bersama pemateri.",
        width: 1200,
        height: 1600,
      },
      {
        src: "/activities/sosialisasi-smkn-1-indralaya-selatan-3.jpeg",
        alt: "Seorang siswa berdiri di samping pemateri yang memegang mikrofon.",
        width: 1200,
        height: 1600,
      },
    ],
    content: [
      "Pada Kamis, 3 Desember 2026, LPK Kayla Hotel Academy mengadakan sosialisasi di SMK Negeri 1 Indralaya Selatan untuk memperkenalkan pelatihan perhotelan kepada para siswa.",
    ],
  },
  {
    id: "act-1",
    slug: "workshop-pengembangan-model-pembelajaran-industri",
    category: "Kegiatan",
    title:
      "Workshop Model Pembelajaran Berstandar Industri bersama Dr. (Cand) Hadi Sutrisno, S.E., M.M., CHA",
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
    ],
  },
  {
    id: "act-2",
    slug: "video-dokumentasi-workshop-pengembangan-model-pembelajaran-industri",
    category: "Kegiatan",
    title:
      "Video Dokumentasi Workshop bersama Dr. (Cand) Hadi Sutrisno, S.E., M.M., CHA",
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
    ],
  },
  {
    id: "act-3",
    slug: "kunjungan-kepala-dinas-pendidikan-provinsi-sumsel",
    category: "Kegiatan",
    title:
      "Kunjungan Kepala Dinas Pendidikan Provinsi Sumatera Selatan, Ibu Hj. Mondyaboni, S.E., S.Kom., M.Si., M.Pd",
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
    slug: BATIQA_MOU_SLUG,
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
  { href: "/#magang-jepang", label: "Persiapan Magang Jepang" },
] as const;
