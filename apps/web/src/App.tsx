import { useEffect } from 'react';
import { ComingSoon } from '@/components/ComingSoon';
import { Connect } from '@/components/Connect';
import { Faq } from '@/components/Faq';
import { Film } from '@/components/Film';
import { Flavours } from '@/components/Flavours';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { Highlights } from '@/components/Highlights';
import { Story } from '@/components/Story';
import { Moments } from '@/components/Moments';
import { Ticker } from '@/components/Ticker';
import { Values } from '@/components/Values';
import { WhatsAppFab } from '@/components/WhatsAppFab';
import { WhatsAppSprite } from '@/components/WhatsAppIcon';
import { VideoProvider } from '@/context/VideoContext';
import { useScrollProgress } from '@/hooks/useScrollProgress';

export function App() {
  const [progressRef, pastHero] = useScrollProgress<HTMLDivElement>();

  useEffect(() => {
    // Two frames so the initial (hidden) state paints before intro animations start.
    let inner = 0;
    const outer = requestAnimationFrame(() => {
      inner = requestAnimationFrame(() => document.documentElement.classList.add('ready'));
    });
    return () => {
      cancelAnimationFrame(outer);
      cancelAnimationFrame(inner);
    };
  }, []);

  return (
    <VideoProvider>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <WhatsAppSprite />
      <div className="progress" ref={progressRef} />
      <Film />
      <Header pastHero={pastHero} />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Ticker />
        <Highlights />
        <Flavours />
        <ComingSoon />
        <Moments />
        <Story />
        <Values />
        <Faq />
        <Connect />
      </main>
      <Footer />
      <WhatsAppFab />
    </VideoProvider>
  );
}
