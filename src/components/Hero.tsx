export function Hero() {
  return (
    <section className="hero" aria-labelledby="judul">
      <div className="hero-media-wrap" aria-hidden="true">
        <img
          className="hero-media"
          src="/assets/img/latar.webp"
          width={1400}
          height={933}
          alt=""
          fetchPriority="high"
        />
      </div>
      <div className="hero-copy">
        <p className="eyebrow">UKM FISIP Universitas Tadulako</p>
        <h1 id="judul">Organisasi Pecinta Televisi dan Radio</h1>
        <p className="moto">
          <span className="moto-text">
            Membangun Dengan Visi, <em>Berkreasi Dengan Hati.</em>
          </span>
        </p>
      </div>
    </section>
  );
}
