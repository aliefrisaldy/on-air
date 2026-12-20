import { FOUNDERS } from '../data/siteData';

export function FoundersSection() {
  return (
    <section className="origin" aria-labelledby="judul-pendiri">
      <div className="wrap">
        <h2 id="judul-pendiri">Pendiri</h2>
        <p className="origin-note">
          Empat mahasiswa Ilmu Komunikasi FISIP Untad.
        </p>
        <div className="founders-head">
          <span>Nama</span>
          <span>Angkatan</span>
        </div>
        <ul className="founders">
          {FOUNDERS.map((founder) => (
            <li key={founder.name}>
              <span>{founder.name}</span>
              <span className="year">{founder.year}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
