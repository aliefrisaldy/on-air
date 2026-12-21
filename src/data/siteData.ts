export interface FactItem {
  label: string;
  value: string;
}

export interface MeaningItem {
  id: string;
  className: string;
  term: string;
  description: string;
}

export interface DivisionItem {
  num: string;
  name: string;
  description: string;
}

export interface GalleryShot {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export interface FounderItem {
  name: string;
  year: string;
}

export interface SocialLink {
  id: 'instagram' | 'youtube' | 'email';
  name: string;
  handle: string;
  href: string;
  external?: boolean;
}

export interface CollaboratorItem {
  name: string;
  logo?: string;
  note?: string;
}

export interface ActivityItem {
  num: string;
  name: string;
}

export const FACTS: FactItem[] = [
  { label: 'Tahun berdiri', value: '2016' },
  { label: 'Induk', value: 'FISIP Untad' },
  { label: 'Divisi', value: '4' },
];

export const SYMBOL_MEANINGS: MeaningItem[] = [
  {
    id: 'merah',
    className: 'note note-merah',
    term: 'Merah',
    description: 'Semangat dan keberanian untuk menggapai tujuan.',
  },
  {
    id: 'biru',
    className: 'note note-biru',
    term: 'Biru',
    description: 'Komunikasi, inspirasi, dan kreativitas.',
  },
  {
    id: 'o',
    className: 'note note-o',
    term: 'Huruf o',
    description: 'Bentuk tombol power, simbol yang identik dengan penyiaran.',
  },
];

export const DIVISIONS: DivisionItem[] = [
  {
    num: '01',
    name: 'Televisi',
    description:
      'Pembinaan anggota di bidang pertelevisian, dari produksi sampai siaran.',
  },
  {
    num: '02',
    name: 'Radio',
    description:
      'Pembinaan anggota di bidang radio, termasuk produksi program dan siaran.',
  },
  {
    num: '03',
    name: 'Digital Media',
    description: 'Membentuk branding organisasi lewat platform media digital.',
  },
  {
    num: '04',
    name: 'Public Relations',
    description:
      'Menjaga citra organisasi dan membangun relasi dengan lembaga internal maupun eksternal kampus.',
  },
];

export const GALLERY_SHOTS: GalleryShot[] = [
  {
    src: '/assets/img/galeri-studio.webp',
    width: 733,
    height: 790,
    alt: 'Anggota On-Air di ruang kontrol studio, dengan monitor dan kamera.',
  },
  {
    src: '/assets/img/galeri-lorong.webp',
    width: 736,
    height: 795,
    alt: 'Anggota On-Air difoto dengan ponsel di lorong gedung.',
  },
];

export const FOUNDERS: FounderItem[] = [
  { name: 'Andi Syaifullah Kadekoh, S.I.Kom', year: '2013' },
  { name: 'Bachrul, S.I.Kom', year: '2010' },
  { name: 'Nur Komariah, S.I.Kom', year: '2013' },
  { name: 'Nurliana, S.I.Kom', year: '2012' },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'instagram',
    name: 'Instagram',
    handle: '@on_air.fisip',
    href: 'https://www.instagram.com/on_air.fisip',
    external: true,
  },
  {
    id: 'youtube',
    name: 'YouTube',
    handle: '@onairfisipuntad2733',
    href: 'https://www.youtube.com/@onairfisipuntad2733',
    external: true,
  },
  {
    id: 'email',
    name: 'Email',
    handle: 'onairfisipuntad98@gmail.com',
    href: 'mailto:onairfisipuntad98@gmail.com',
  },
];

export const COLLABORATORS: CollaboratorItem[] = [
  { name: 'BEM FISIP UNTAD', logo: '/assets/img/BEM Fisip.webp' },
  { name: 'HIMAP FISIP UNTAD', logo: '/assets/img/HIMAP FISIP.webp' },
  { name: 'SPOT FISIP UNTAD', logo: '/assets/img/SPOT FISIP UNTAD.webp' },
  {
    name: 'LPM NASIONAL FISIP UNTAD',
    logo: '/assets/img/LPM NASIONAL FISIP UNTAD.webp',
  },
  {
    name: 'LEMBAGA STUDI ADVOKASI MAHASISWA UNTAD',
    logo: '/assets/img/LEMBAGA STUDI ADVOKASI MAHASISWA UNTAD.webp',
  },
  { name: 'HIMIP UNTAD', logo: '/assets/img/HIMIP UNTAD.webp' },
  { name: 'HMTI UNTAD', logo: '/assets/img/HMTI UNTAD.webp' },
  { name: 'UKOF FISIP UNTAD', logo: '/assets/img/UKOF FISIP UNTAD.webp' },
  { name: 'PMF UNTAD', logo: '/assets/img/PMF UNTAD.webp' },
  { name: 'MPM AL-JIHAD FISIP UNTAD' },
  { name: 'eLSAM FISIP UNTAD', logo: '/assets/img/eLSAM FISIP UNTAD.webp' },
  { name: 'BEM UNIVERSITAS TADULAKO', logo: '/assets/img/Bem UNTAD.webp' },
  { name: 'BEM FAKULTAS HUKUM UNTAD', logo: '/assets/img/BEM Hukum.webp' },
  {
    name: 'Rubalang (Yayasan Rumah Bahari Sulteng)',
    logo: '/assets/img/Rubalang (Yayasan Rumah Bahari Sulteng).webp',
  },
  { name: 'RRI KOTA PALU', logo: '/assets/img/rripalu.webp' },
  { name: 'KPID PROV SULTENG', logo: '/assets/img/KPID PROV SULTENG.webp' },
  {
    name: 'TVRI STASIUN SULTENG',
    logo: '/assets/img/TVRI STASIUN SULTENG.webp',
  },
  { name: 'Rindang Id', logo: '/assets/img/Rindang Id.webp', note: 'Instagram' },
  {
    name: 'Festival Titik Temu',
    logo: '/assets/img/Festival Titik Temu.webp',
  },
  { name: 'POKDARWIS TOWALE', note: 'Instagram' },
  {
    name: 'Ruang Setara',
    logo: '/assets/img/Ruang Setara.webp',
    note: 'Ig. @raseraproject',
  },
  {
    name: 'KORPS-HMI WATI KOMISARIAT FISIP UNTAD',
    logo: '/assets/img/KORPS-HMI WATI KOMISARIAT FISIP UNTAD.webp',
  },
  { name: 'hi.tadulako', logo: '/assets/img/hi.untad.webp', note: 'Instagram' },
  {
    name: 'anakuntaddotcom',
    logo: '/assets/img/anakuntaddotcom.webp',
    note: 'Instagram',
  },
  {
    name: 'mahasiswasulteng',
    logo: '/assets/img/MahasiswaSulteng.webp',
    note: 'Instagram',
  },
  {
    name: 'Cafepalu',
    logo: '/assets/img/Dam Cafepalu.webp',
    note: 'Instagram',
  },
  {
    name: 'Rayverse | Konveksi & Sablon',
    logo: '/assets/img/Rayverse _ Konveksi & Sablon.webp',
    note: 'Instagram',
  },
  { name: 'Informatic Festival', logo: '/assets/img/IFEST.webp' },
];

export const ACTIVITIES: ActivityItem[] = [
  { num: '01', name: 'OREO' },
  { num: '02', name: 'Rapat Kerja' },
  { num: '03', name: 'Upgrading' },
  { num: '04', name: 'On - Jurnal' },
  { num: '05', name: 'News Focus' },
  { num: '06', name: 'On - Air Corps' },
  { num: '07', name: 'Class Sharing' },
  { num: '08', name: 'Media Visit' },
  { num: '09', name: 'On - Call' },
  { num: '10', name: 'Blog Soft' },
  { num: '11', name: 'News Update' },
  { num: '12', name: 'On - Site' },
  { num: '13', name: 'ILM' },
  { num: '14', name: 'Podcast' },
  { num: '15', name: 'VO' },
  { num: '16', name: 'Remember Day' },
  { num: '17', name: 'Story Apresiasi' },
  { num: '18', name: 'On - Point' },
];
