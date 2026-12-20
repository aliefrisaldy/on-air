import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollSmoother } from 'gsap/ScrollSmoother';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger, ScrollSmoother, ScrollToPlugin);

function revealGroup(
  targets: gsap.TweenTarget,
  trigger: string,
  options?: { stagger?: number; y?: number; duration?: number; start?: string }
) {
  const { stagger = 0.1, y = 28, duration = 0.85, start = 'top 84%' } =
    options ?? {};

  gsap.from(targets, {
    y,
    opacity: 0,
    duration,
    stagger,
    ease: 'power3.out',
    clearProps: 'transform,opacity',
    scrollTrigger: {
      trigger,
      start,
      once: true,
    },
  });
}

export function useGsapAnimations() {
  useLayoutEffect(() => {
    let smoother: ScrollSmoother | undefined;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      smoother = ScrollSmoother.create({
        wrapper: '#smooth-wrapper',
        content: '#smooth-content',
        smooth: 1.8,
        effects: true,
        smoothTouch: 0.2,
      });

      // Set initial hero state synchronously before first paint so font/image loading never causes a visible jolt
      gsap.set('.hero-media', { scale: 1.04, opacity: 0, force3D: true });
      gsap.set('.hero .eyebrow, .hero h1, .hero .moto', {
        y: 16,
        opacity: 0,
        force3D: true,
      });

      let cancelled = false;
      const playHeroEntrance = () => {
        if (cancelled) return;
        const heroTl = gsap.timeline({ defaults: { force3D: true } });
        heroTl
          .to('.hero-media', {
            scale: 1,
            opacity: 1,
            duration: 1.5,
            ease: 'power2.out',
            clearProps: 'willChange',
          })
          .to(
            '.hero .eyebrow, .hero h1, .hero .moto',
            {
              y: 0,
              opacity: 1,
              duration: 1.0,
              stagger: 0.13,
              ease: 'expo.out',
              clearProps: 'transform,opacity,willChange',
            },
            0.14
          );
        ScrollTrigger.refresh();
      };

      const heroImg = document.querySelector<HTMLImageElement>('.hero-media');
      const imgReady =
        heroImg && !heroImg.complete
          ? heroImg.decode().catch(() => undefined)
          : Promise.resolve();
      const fontsReady = document.fonts?.ready ?? Promise.resolve();
      const maxWait = new Promise<void>((resolve) =>
        window.setTimeout(resolve, 400)
      );

      Promise.race([Promise.all([fontsReady, imgReady]), maxWait]).then(() => {
        requestAnimationFrame(playHeroEntrance);
      });

      // Subtle parallax on hero background wrapper while scrolling
      gsap.to('.hero-media-wrap', {
        yPercent: 10,
        ease: 'none',
        force3D: true,
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.5,
        },
      });

      // Section: Tentang
      revealGroup('#judul-tentang, .about-body > p', '.about', {
        stagger: 0.12,
      });
      revealGroup('.facts > div', '.facts', {
        stagger: 0.1,
        y: 22,
        duration: 0.75,
      });
      revealGroup('.lambang h3, .lambang-mark, .lambang-lines', '.lambang', {
        stagger: 0.12,
        y: 24,
      });
      revealGroup('.meanings .note', '.meanings', {
        stagger: 0.12,
        y: 20,
        duration: 0.75,
      });

      // Section: Divisi
      revealGroup('#judul-divisi, .divisions .section-intro', '.divisions', {
        stagger: 0.1,
      });
      revealGroup('.div-list li', '.div-list', {
        stagger: 0.12,
        y: 28,
      });

      // Section: Kegiatan
      revealGroup(
        '.activities-eyebrow, #judul-kegiatan, .activities .section-intro, .activities-count',
        '.activities',
        { stagger: 0.09 }
      );
      revealGroup('.activity-pill', '.activity-stream', {
        stagger: 0.035,
        y: 20,
        duration: 0.65,
        start: 'top 86%',
      });

      // Section: Kolaborasi
      revealGroup(
        '.collab-eyebrow, #judul-kolaborasi, .collaboration .section-intro, .collab-count',
        '.collaboration',
        { stagger: 0.1 }
      );
      revealGroup('.marquee-shell', '.marquee-shell', {
        stagger: 0,
        y: 20,
        duration: 0.85,
        start: 'top 90%',
      });

      // Section: Galeri
      revealGroup('#judul-galeri', '.gallery');
      gsap.from('.shots li', {
        y: 32,
        scale: 0.97,
        opacity: 0,
        duration: 0.95,
        stagger: 0.16,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.shots',
          start: 'top 84%',
          once: true,
        },
      });

      // Section: Pendiri
      revealGroup('#judul-pendiri, .origin-note, .founders-head', '.origin', {
        stagger: 0.1,
        y: 22,
      });
      revealGroup('.founders li', '.founders', {
        stagger: 0.08,
        y: 20,
        duration: 0.75,
      });

      // Footer
      revealGroup('.footer-id, .footer-social .social-label, .social li', '.footer', {
        stagger: 0.09,
        y: 20,
        duration: 0.75,
        start: 'top 92%',
      });

      return () => {
        cancelled = true;
      };
    });

    const handleAnchorClick = (event: MouseEvent) => {
      const target = (event.target as HTMLElement | null)?.closest('a[href^="#"]');
      if (!target) return;

      const href = target.getAttribute('href');
      if (!href || href === '#') return;

      const destination = document.querySelector(href);
      if (!destination) return;

      event.preventDefault();
      if (smoother) {
        smoother.scrollTo(destination, true, 'top top');
      } else {
        destination.scrollIntoView({ behavior: 'auto' });
      }
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      mm.revert();
    };
  }, []);
}
