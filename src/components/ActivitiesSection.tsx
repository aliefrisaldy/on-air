import { ACTIVITIES } from '../data/siteData';

export function ActivitiesSection() {
  return (
    <section
      id="kegiatan"
      className="section activities"
      aria-labelledby="judul-kegiatan"
    >
      <div className="wrap">
        <div className="activities-head">
          <div>
            <p className="eyebrow activities-eyebrow">Program &amp; Produksi</p>
            <h2 id="judul-kegiatan">Kegiatan</h2>
            <p className="section-intro">
              Rangkaian program organisasi, produksi siaran, dan konten digital
              yang telah dijalankan oleh On-Air.
            </p>
          </div>
          <p className="activities-count" aria-hidden="true">
            {ACTIVITIES.length} kegiatan
          </p>
        </div>

        <ul className="activity-stream">
          {ACTIVITIES.map((item) => (
            <li key={item.num} className="activity-pill">
              <span className="activity-dot" aria-hidden="true" />
              <span className="activity-num">{item.num}</span>
              <span className="activity-name">{item.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
