import { useCallback, useEffect, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LenisProvider } from './providers/LenisProvider';
import { PageShell } from '../components/layout/PageShell';
import { HaninLoader } from '../components/home/HaninLoader';
import { OrbitHero } from '../components/ui/orbit-cards-hero';
import { CollectionsSection } from '../components/collections/CollectionsSection';
import { EducationPage } from '../pages/EducationPage';
import { AwardsPage } from '../pages/AwardsPage';
import { ContactSection } from '../components/contact/ContactSection';

export function App() {
  const [loaderDone, setLoaderDone] = useState(false);

  const handleLoaderComplete = useCallback(() => {
    setLoaderDone(true);
  }, []);

  useEffect(() => {
    if (!loaderDone) return;
    const rafId = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => cancelAnimationFrame(rafId);
  }, [loaderDone]);

  return (
    <LenisProvider>
      {!loaderDone ? <HaninLoader onComplete={handleLoaderComplete} /> : null}
      <PageShell>
        <OrbitHero ready={loaderDone} />
        <CollectionsSection />
        <EducationPage />
        <AwardsPage />
        <ContactSection />
      </PageShell>
    </LenisProvider>
  );
}

export default App;
