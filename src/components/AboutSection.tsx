import { FACTS, SYMBOL_MEANINGS } from '../data/siteData';

export function AboutSection() {
  return (
    <section
      id="tentang"
      className="section about"
      aria-labelledby="judul-tentang"
      tabIndex={-1}
    >
      <div className="wrap">
        <h2 id="judul-tentang">Tentang</h2>
        <div className="about-body">
          <p className="lede">
            On-Air adalah Unit Kegiatan Mahasiswa otonom di Fakultas Ilmu
            Sosial dan Ilmu Politik, Universitas Tadulako.
          </p>
          <p>
            Sejak 2016 organisasi ini bergerak di bidang produksi penyiaran
            dengan memanfaatkan televisi, radio, dan platform media digital.
            On-Air menjadi wadah pengembangan minat dan bakat mahasiswa di
            bidang penyiaran, sekaligus ruang berkarya, berinovasi, dan
            meningkatkan kompetensi di dunia media dan komunikasi.
          </p>
          <dl className="facts">
            {FACTS.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lambang">
          <h3>Makna lambang</h3>
          <div className="lambang-stage">
            <img
              className="lambang-mark"
              src="/assets/img/logo-on-air.webp"
              width={192}
              height={80}
              alt="Logo On-Air"
            />
            <svg
              className="lambang-lines"
              viewBox="0 0 1000 280"
              aria-hidden="true"
              focusable="false"
            >
              <path d="M318 41 379 56.6" />
              <path d="M318 181 394.9 112.6" />
              <path d="M690 30H456.5V83.1" />
              <rect x={373.5} y={51.1} width={11} height={11} />
              <rect x={389.4} y={107.1} width={11} height={11} />
              <rect x={451} y={83.1} width={11} height={11} />
            </svg>
            <dl className="meanings">
              {SYMBOL_MEANINGS.map((item) => (
                <div key={item.id} className={item.className}>
                  <dt>{item.term}</dt>
                  <dd>{item.description}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
