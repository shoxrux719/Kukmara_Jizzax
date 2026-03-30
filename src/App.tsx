import { Suspense, useCallback, useState } from 'react';
import { I18nextProvider } from 'react-i18next';
import i18n from './i18n';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import Branches from './sections/Branches';
import Contact from './sections/Contact';
import IntroOverlay from './components/IntroOverlay';
import { useIsMobile } from './hooks/use-mobile';
import './App.css';

// Loading fallback component
const LoadingFallback = () => (
  <div className="min-h-screen bg-rose-50 flex items-center justify-center">
    <div className="w-8 h-8 border-2 border-red-200 border-t-red-600 rounded-full animate-spin" />
  </div>
);

function App() {
  const isMobile = useIsMobile();
  const [showIntro, setShowIntro] = useState(true);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  return (
    <I18nextProvider i18n={i18n}>
      <Suspense fallback={<LoadingFallback />}>
        <div className="min-h-screen bg-rose-50 text-red-950 overflow-x-hidden">
          <IntroOverlay
            isVisible={showIntro}
            isMobile={isMobile}
            onComplete={handleIntroComplete}
          />
          <Navigation />
          <main>
            <Hero />
            <Branches />
            <Contact />
          </main>
          <Footer />
        </div>
      </Suspense>
    </I18nextProvider>
  );
}

export default App;
