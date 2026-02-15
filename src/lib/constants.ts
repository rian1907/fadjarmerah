import type { NavLink, CompanyInfo, Stat, TeamMember, TimelineEvent, Certification, USPItem } from '@/src/types';
import type { ServiceCategory } from '@/src/types/services';

export const COMPANY_INFO: CompanyInfo = {
  name: 'PT Fadjar Merah Indonesia',
  legalName: 'PT Fadjar Merah Indonesia',
  logoUrl: 'https://media.dunianobi.com/IMG_3192.JPG.jpeg',
  mapsUrl: 'https://maps.app.goo.gl/Yf8ZRoFwtRNP5bJj7',
  coordinates: {
    lat: -6.3236,
    lng: 106.8655,
  },
  tagline: 'Solusi Terpadu untuk Keamanan, SDM, dan Bisnis Anda',
  description:
    'PT Fadjar Merah Indonesia adalah perusahaan penyedia jasa keamanan, sumber daya manusia, konsultasi bisnis, perdagangan, dan konstruksi yang berpengalaman dan terpercaya di Indonesia.',
  address: {
    street: 'Jl. Al-Hikmah RT-02 RW-008, No.B-141, Kel. Rangkapan Jaya Baru, Kec. Pancoran Mas',
    city: 'Kota Depok',
    province: 'Jawa Barat',
    postalCode: '16434',
    country: 'Indonesia',
  },
  phone: '+62-21-8765-4321',
  whatsapp: '6281234567890',
  email: 'info@fadjarmerah.co.id',
  website: 'https://fadjarmerah.co.id',
  foundedYear: 2010,
  npwp: '01.234.567.8-012.000',
  siup: '503/12345/SIUP/2010',
};

export const NAV_LINKS: NavLink[] = [
  { label: 'Beranda', href: '/' },
  { label: 'Tentang Kami', href: '/tentang-kami' },
  {
    label: 'Layanan',
    href: '/layanan',
    children: [
      { label: 'Keamanan & Penyelidikan', href: '/layanan/keamanan-penyelidikan' },
      { label: 'Sumber Daya Manusia', href: '/layanan/sumber-daya-manusia' },
      { label: 'Jasa & Konsultasi', href: '/layanan/jasa-konsultasi' },
      { label: 'Perdagangan & Konstruksi', href: '/layanan/perdagangan-konstruksi' },
    ],
  },
  { label: 'Blog', href: '/blog' },
  { label: 'Kontak', href: '/kontak' },
];

export const STATS: Stat[] = [
  { value: 15, suffix: '+', label: 'Tahun Pengalaman' },
  { value: 500, suffix: '+', label: 'Klien Puas' },
  { value: 5000, suffix: '+', label: 'Tenaga Kerja' },
  { value: 50, suffix: '+', label: 'Proyek Selesai' },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Ahmad Fadjar',
    position: 'Direktur Utama',
    image: '/images/team/placeholder.svg',
    bio: 'Berpengalaman lebih dari 20 tahun dalam industri keamanan dan manajemen bisnis.',
  },
  {
    name: 'Siti Nurhaliza',
    position: 'Direktur Operasional',
    image: '/images/team/placeholder.svg',
    bio: 'Ahli dalam pengelolaan operasional dan sumber daya manusia.',
  },
  {
    name: 'Budi Santoso',
    position: 'Direktur Keuangan',
    image: '/images/team/placeholder.svg',
    bio: 'Profesional keuangan dengan latar belakang perbankan dan konsultasi.',
  },
  {
    name: 'Dewi Lestari',
    position: 'Manajer SDM',
    image: '/images/team/placeholder.svg',
    bio: 'Spesialis dalam rekrutmen dan pengembangan sumber daya manusia.',
  },
];

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    year: '2010',
    title: 'Pendirian Perusahaan',
    description: 'PT Fadjar Merah Indonesia resmi didirikan di Jakarta dengan fokus pada jasa keamanan.',
  },
  {
    year: '2013',
    title: 'Ekspansi Layanan SDM',
    description: 'Memperluas layanan ke bidang outsourcing dan manajemen sumber daya manusia.',
  },
  {
    year: '2016',
    title: 'Divisi Konsultasi',
    description: 'Membuka divisi konsultasi bisnis dan manajemen untuk melayani kebutuhan korporat.',
  },
  {
    year: '2019',
    title: 'Perdagangan & Konstruksi',
    description: 'Memasuki bidang perdagangan umum dan jasa konstruksi.',
  },
  {
    year: '2022',
    title: 'Sertifikasi ISO',
    description: 'Meraih sertifikasi ISO 9001:2015 untuk sistem manajemen mutu.',
  },
  {
    year: '2024',
    title: 'Jaringan Nasional',
    description: 'Beroperasi di lebih dari 15 kota besar di seluruh Indonesia.',
  },
];

export const CERTIFICATIONS: Certification[] = [
  { name: 'ISO 9001:2015', issuer: 'Badan Sertifikasi Nasional', year: '2022', icon: 'shield-check' },
  { name: 'SIUJK', issuer: 'Kementerian PUPR', year: '2019', icon: 'building' },
  { name: 'SBU Konstruksi', issuer: 'LPJK', year: '2020', icon: 'hard-hat' },
  { name: 'Izin Operasional BUJP', issuer: 'Kepolisian RI', year: '2010', icon: 'badge-check' },
];

export const USP_ITEMS: USPItem[] = [
  {
    icon: 'shield',
    title: 'Berpengalaman & Terpercaya',
    description: 'Lebih dari 15 tahun pengalaman melayani berbagai sektor industri di Indonesia.',
  },
  {
    icon: 'users',
    title: 'Tenaga Profesional',
    description: 'Tim yang terlatih, bersertifikat, dan berkomitmen pada standar kualitas tinggi.',
  },
  {
    icon: 'clock',
    title: 'Layanan 24/7',
    description: 'Siap melayani kebutuhan Anda kapan saja dengan respons cepat dan tanggap.',
  },
  {
    icon: 'award',
    title: 'Bersertifikat ISO',
    description: 'Sistem manajemen mutu berstandar internasional ISO 9001:2015.',
  },
  {
    icon: 'handshake',
    title: 'Solusi Terpadu',
    description: 'Satu mitra untuk keamanan, SDM, konsultasi, dan konstruksi.',
  },
  {
    icon: 'map-pin',
    title: 'Jangkauan Nasional',
    description: 'Beroperasi di lebih dari 15 kota besar di seluruh Indonesia.',
  },
];

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    slug: 'keamanan-penyelidikan',
    title: 'Jasa Keamanan & Penyelidikan',
    shortTitle: 'Keamanan & Penyelidikan',
    description: 'Layanan keamanan profesional dan jasa penyelidikan terpercaya untuk melindungi aset dan kepentingan Anda.',
    longDescription:
      'Kami menyediakan layanan keamanan menyeluruh dengan tenaga profesional yang terlatih dan bersertifikat. Mulai dari penjagaan fisik, pengamanan acara, hingga jasa penyelidikan dan investigasi yang didukung teknologi modern.',
    icon: 'shield',
    image: 'https://media.dunianobi.com/jasakeamanan.png',
    imagePosition: 'center 22%',
    color: 'red',
    features: [
      'Tenaga keamanan bersertifikat Polri',
      'Sistem pengawasan 24/7',
      'Pelatihan berkala dan evaluasi rutin',
      'Asuransi dan jaminan keamanan',
      'Teknologi keamanan terkini',
    ],
    subServices: [
      {
        title: 'Penjagaan & Pengamanan (Security Guard)',
        description: 'Tenaga keamanan terlatih untuk gedung, pabrik, perumahan, dan area komersial.',
      },
      {
        title: 'Pengamanan Acara (Event Security)',
        description: 'Pengamanan profesional untuk acara korporat, konser, pameran, dan kegiatan publik.',
      },
      {
        title: 'Jasa Penyelidikan & Investigasi',
        description: 'Layanan investigasi profesional untuk kasus korporat, fraud, dan due diligence.',
      },
      {
        title: 'Konsultasi Keamanan',
        description: 'Audit dan konsultasi sistem keamanan untuk meningkatkan proteksi aset Anda.',
      },
      {
        title: 'Pengawalan (VIP Protection)',
        description: 'Layanan pengawalan personal untuk eksekutif dan tamu penting.',
      },
    ],
  },
  {
    slug: 'sumber-daya-manusia',
    title: 'Penyedia Sumber Daya Manusia',
    shortTitle: 'Sumber Daya Manusia',
    description: 'Solusi tenaga kerja profesional dan manajemen SDM untuk memenuhi kebutuhan operasional bisnis Anda.',
    longDescription:
      'Kami menyediakan layanan outsourcing dan manajemen sumber daya manusia yang komprehensif. Dengan database tenaga kerja yang luas dan proses rekrutmen yang ketat, kami memastikan Anda mendapatkan SDM berkualitas.',
    icon: 'users',
    image: 'https://media.dunianobi.com/penyedia.png',
    imagePosition: 'center 28%',
    color: 'blue',
    features: [
      'Proses rekrutmen terstandarisasi',
      'Pelatihan dan sertifikasi karyawan',
      'Manajemen payroll dan benefit',
      'Pengelolaan kontrak kerja',
      'Evaluasi kinerja berkala',
    ],
    subServices: [
      {
        title: 'Outsourcing Tenaga Kerja',
        description: 'Penyediaan tenaga kerja untuk cleaning service, driver, resepsionis, dan office boy.',
      },
      {
        title: 'Rekrutmen & Seleksi',
        description: 'Layanan rekrutmen end-to-end untuk menemukan kandidat terbaik sesuai kebutuhan Anda.',
      },
      {
        title: 'Manajemen Payroll',
        description: 'Pengelolaan gaji, BPJS, pajak, dan administrasi karyawan secara profesional.',
      },
      {
        title: 'Pelatihan & Pengembangan',
        description: 'Program pelatihan untuk meningkatkan kompetensi dan produktivitas karyawan.',
      },
    ],
  },
  {
    slug: 'jasa-konsultasi',
    title: 'Jasa & Konsultasi',
    shortTitle: 'Jasa & Konsultasi',
    description: 'Layanan konsultasi bisnis dan manajemen profesional untuk mendukung pertumbuhan perusahaan Anda.',
    longDescription:
      'Tim konsultan berpengalaman kami siap membantu perusahaan Anda dalam perencanaan strategis, efisiensi operasional, dan pengembangan bisnis. Kami memberikan solusi yang terukur dan berorientasi hasil.',
    icon: 'briefcase',
    image: 'https://media.dunianobi.com/jasakonsultasi.png',
    imagePosition: 'center 24%',
    color: 'amber',
    features: [
      'Konsultan berpengalaman di berbagai industri',
      'Pendekatan berbasis data dan riset',
      'Solusi customized sesuai kebutuhan',
      'Implementasi dan pendampingan',
      'Evaluasi dan pelaporan berkala',
    ],
    subServices: [
      {
        title: 'Konsultasi Manajemen',
        description: 'Strategi bisnis, restrukturisasi organisasi, dan peningkatan efisiensi operasional.',
      },
      {
        title: 'Konsultasi Hukum Bisnis',
        description: 'Pendampingan hukum untuk kontrak, perizinan, dan kepatuhan regulasi.',
      },
      {
        title: 'Konsultasi Keuangan',
        description: 'Perencanaan keuangan, analisis investasi, dan optimasi pajak.',
      },
      {
        title: 'Studi Kelayakan',
        description: 'Analisis kelayakan proyek dan bisnis untuk pengambilan keputusan yang tepat.',
      },
    ],
  },
  {
    slug: 'perdagangan-konstruksi',
    title: 'Perdagangan Umum & Konstruksi',
    shortTitle: 'Perdagangan & Konstruksi',
    description: 'Layanan perdagangan umum dan jasa konstruksi terintegrasi dengan standar kualitas tinggi.',
    longDescription:
      'Kami menyediakan layanan perdagangan umum dan jasa konstruksi yang terintegrasi. Dengan pengalaman dalam pengadaan barang dan pelaksanaan proyek konstruksi, kami menjadi mitra terpercaya untuk berbagai kebutuhan bisnis Anda.',
    icon: 'building-2',
    image: 'https://media.dunianobi.com/perdaganganumum.png',
    imagePosition: 'center 26%',
    color: 'emerald',
    features: [
      'Jaringan supplier terpercaya',
      'Sertifikasi SBU Konstruksi',
      'Tim teknis berpengalaman',
      'Manajemen proyek profesional',
      'Jaminan kualitas dan ketepatan waktu',
    ],
    subServices: [
      {
        title: 'Perdagangan Umum',
        description: 'Pengadaan barang dan peralatan untuk kebutuhan industri, perkantoran, dan proyek.',
      },
      {
        title: 'Konstruksi Bangunan',
        description: 'Pembangunan gedung, renovasi, dan pekerjaan sipil dengan standar mutu tinggi.',
      },
      {
        title: 'Interior & Fit Out',
        description: 'Desain dan pengerjaan interior kantor, retail, dan ruang komersial.',
      },
      {
        title: 'Mekanikal & Elektrikal',
        description: 'Instalasi dan pemeliharaan sistem mekanikal dan elektrikal gedung.',
      },
    ],
  },
];
