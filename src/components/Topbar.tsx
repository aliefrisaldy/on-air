import { useEffect, useRef, useState } from 'react';

const NAV_LINKS = [
  { href: '#tentang', label: 'Tentang' },
  { href: '#divisi', label: 'Divisi' },
  { href: '#kegiatan', label: 'Kegiatan' },
  { href: '#kolaborasi', label: 'Kolaborasi' },
  { href: '#galeri', label: 'Galeri' },
];

export function Topbar() {
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = Math.max(0, window.scrollY);
      const shouldHide = y > 160 && y > lastScrollY.current;
      lastScrollY.current = y;
      setHidden(shouldHide);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    const onResize = () => {
      if (window.innerWidth >= 760) {
        setMenuOpen(false);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const headerClass = [
    'topbar',
    hidden ? 'is-hidden' : '',
    menuOpen ? 'is-menu-open' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <header className={headerClass}>
      <a
        className="brand"
        href="#atas"
        aria-label="On-Air FISIP Untad, kembali ke atas"
        onClick={() => setMenuOpen(false)}
      >
        <img
          className="brand-onair"
          src="/assets/img/logo-on-air.webp"
          width={192}
          height={80}
          alt="On-Air"
        />
        <span className="brand-div" aria-hidden="true" />
        <img
          className="brand-untad"
          src="/assets/img/logo-untad.webp"
          width={190}
          height={196}
          alt="Universitas Tadulako"
        />
      </a>

      <button
        type="button"
        className="nav-toggle"
        aria-expanded={menuOpen}
        aria-controls="primary-nav"
        aria-label={menuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
        onClick={() => setMenuOpen((prev) => !prev)}
      >
        <span className="nav-toggle-bar" aria-hidden="true" />
        <span className="nav-toggle-bar" aria-hidden="true" />
        <span className="nav-toggle-bar" aria-hidden="true" />
      </button>

      <nav id="primary-nav" className="nav" aria-label="Bagian halaman">
        {NAV_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
