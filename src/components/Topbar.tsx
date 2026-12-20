import { useEffect, useRef, useState } from 'react';

export function Topbar() {
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = Math.max(0, window.scrollY);
      const shouldHide = y > 160 && y > lastScrollY.current;
      lastScrollY.current = y;
      setHidden(shouldHide);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={hidden ? 'topbar is-hidden' : 'topbar'}>
      <a
        className="brand"
        href="#atas"
        aria-label="On-Air FISIP Untad, kembali ke atas"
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
      <nav className="nav" aria-label="Bagian halaman">
        <a href="#tentang">Tentang</a>
        <a href="#divisi">Divisi</a>
        <a href="#kegiatan">Kegiatan</a>
        <a href="#kolaborasi">Kolaborasi</a>
        <a href="#galeri">Galeri</a>
      </nav>
    </header>
  );
}
