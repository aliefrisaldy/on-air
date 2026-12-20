import { GALLERY_SHOTS } from '../data/siteData';

export function GallerySection() {
  return (
    <section
      id="galeri"
      className="section gallery"
      aria-labelledby="judul-galeri"
    >
      <div className="wrap">
        <h2 id="judul-galeri">Galeri</h2>
        <ul className="shots">
          {GALLERY_SHOTS.map((shot) => (
            <li key={shot.src}>
              <img
                src={shot.src}
                width={shot.width}
                height={shot.height}
                alt={shot.alt}
                decoding="async"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
