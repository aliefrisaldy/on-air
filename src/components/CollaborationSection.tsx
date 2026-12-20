import { COLLABORATORS, type CollaboratorItem } from '../data/siteData';

const MIDPOINT = Math.ceil(COLLABORATORS.length / 2);
const ROW_ONE = COLLABORATORS.slice(0, MIDPOINT);
const ROW_TWO = COLLABORATORS.slice(MIDPOINT);

function MarqueeItem({
  item,
  duplicate = false,
}: {
  item: CollaboratorItem;
  duplicate?: boolean;
}) {
  return (
    <li
      className="marquee-item"
      aria-hidden={duplicate || undefined}
      title={item.name}
    >
      {item.logo ? (
        <div className="marquee-logo">
          <img
            src={encodeURI(item.logo)}
            alt={duplicate ? '' : `Logo ${item.name}`}
            decoding="async"
          />
        </div>
      ) : (
        <div className="marquee-text-logo">
          <span>{item.name}</span>
        </div>
      )}
      <span
        className="marquee-tooltip"
        role={duplicate ? undefined : 'tooltip'}
      >
        {item.name}
      </span>
    </li>
  );
}

function MarqueeRow({
  items,
  direction,
}: {
  items: CollaboratorItem[];
  direction: 'left' | 'right';
}) {
  return (
    <div
      className={
        direction === 'left'
          ? 'marquee-row marquee-left'
          : 'marquee-row marquee-right'
      }
    >
      <div className="marquee-track">
        <ul className="marquee-group">
          {items.map((item) => (
            <MarqueeItem key={`a-${item.name}`} item={item} />
          ))}
        </ul>
        <ul className="marquee-group" aria-hidden="true">
          {items.map((item) => (
            <MarqueeItem key={`b-${item.name}`} item={item} duplicate />
          ))}
        </ul>
      </div>
    </div>
  );
}

export function CollaborationSection() {
  return (
    <section
      id="kolaborasi"
      className="section collaboration"
      aria-labelledby="judul-kolaborasi"
    >
      <div className="wrap">
        <div className="collab-head">
          <div>
            <p className="eyebrow collab-eyebrow">Our Partners</p>
            <h2 id="judul-kolaborasi">Kolaborasi</h2>
            <p className="section-intro">
              Organisasi mahasiswa, komunitas, lembaga, dan media yang menjadi
              mitra kolaborasi bersama On-Air.
            </p>
          </div>
          <p className="collab-count" aria-hidden="true">
            {COLLABORATORS.length} mitra
          </p>
        </div>
      </div>

      <div
        className="marquee-shell"
        aria-label="Daftar logo mitra kolaborasi On-Air"
      >
        <MarqueeRow items={ROW_ONE} direction="left" />
        <MarqueeRow items={ROW_TWO} direction="right" />
      </div>
    </section>
  );
}
