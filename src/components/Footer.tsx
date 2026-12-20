import { SOCIAL_LINKS, type SocialLink } from '../data/siteData';

function SocialIcon({ id }: { id: SocialLink['id'] }) {
  switch (id) {
    case 'instagram':
      return (
        <svg
          viewBox="0 0 24 24"
          width={20}
          height={20}
          aria-hidden="true"
          focusable="false"
        >
          <rect x={3} y={3} width={18} height={18} rx={5} />
          <circle cx={12} cy={12} r={4.2} />
          <circle
            cx={17.2}
            cy={6.8}
            r={1.1}
            fill="currentColor"
            stroke="none"
          />
        </svg>
      );
    case 'youtube':
      return (
        <svg
          viewBox="0 0 24 24"
          width={20}
          height={20}
          aria-hidden="true"
          focusable="false"
        >
          <rect x={2.5} y={6} width={19} height={12} rx={3.5} />
          <path d="M10.4 9.3 16 12l-5.6 2.7Z" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'email':
      return (
        <svg
          viewBox="0 0 24 24"
          width={20}
          height={20}
          aria-hidden="true"
          focusable="false"
        >
          <rect x={3} y={5} width={18} height={14} rx={2} />
          <path d="m3.6 6.4 8.4 6 8.4-6" />
        </svg>
      );
  }
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-id">
          <p>On-Air, Organisasi Pecinta Televisi dan Radio.</p>
          <p>Fakultas Ilmu Sosial dan Ilmu Politik, Universitas Tadulako.</p>
        </div>
        <div className="footer-social">
          <p className="social-label" id="saluran-label">
            Saluran resmi
          </p>
          <ul className="social" aria-labelledby="saluran-label">
            {SOCIAL_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  rel={link.external ? 'noopener' : undefined}
                >
                  <SocialIcon id={link.id} />
                  <span className="label">
                    <span className="name">{link.name}</span>{' '}
                    <span className="handle">{link.handle}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
