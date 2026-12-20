import { AboutSection } from './components/AboutSection';
import { ActivitiesSection } from './components/ActivitiesSection';
import { CollaborationSection } from './components/CollaborationSection';
import { DivisionsSection } from './components/DivisionsSection';
import { Footer } from './components/Footer';
import { FoundersSection } from './components/FoundersSection';
import { GallerySection } from './components/GallerySection';
import { Hero } from './components/Hero';
import { Topbar } from './components/Topbar';
import { useGsapAnimations } from './hooks/useGsapAnimations';

export function App() {
  useGsapAnimations();

  return (
    <>
      <a className="skip" href="#tentang">
        Lewati ke isi
      </a>
      <Topbar />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main id="atas">
            <Hero />
            <AboutSection />
            <DivisionsSection />
            <ActivitiesSection />
            <CollaborationSection />
            <GallerySection />
            <FoundersSection />
          </main>
          <Footer />
        </div>
      </div>
    </>
  );
}
