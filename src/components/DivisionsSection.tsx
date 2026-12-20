import { DIVISIONS } from '../data/siteData';

export function DivisionsSection() {
  return (
    <section
      id="divisi"
      className="section divisions"
      aria-labelledby="judul-divisi"
    >
      <div className="wrap">
        <h2 id="judul-divisi">Divisi</h2>
        <p className="section-intro">
          Empat divisi menjalankan kerja organisasi.
        </p>
        <ol className="div-list">
          {DIVISIONS.map((division) => (
            <li key={division.num}>
              <p className="div-num">{division.num}</p>
              <h3>{division.name}</h3>
              <p>{division.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
