import { useState } from 'react';
import Background from './components/Background.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Stats from './components/Stats.jsx';
import Services from './components/Services.jsx';
import Pricing from './components/Pricing.jsx';
import Process from './components/Process.jsx';
import Work from './components/Work.jsx';
import WhyUs from './components/WhyUs.jsx';
import Testimonials from './components/Testimonials.jsx';
import Faq from './components/Faq.jsx';
import Cta from './components/Cta.jsx';
import Footer from './components/Footer.jsx';
import StickyBar from './components/StickyBar.jsx';
import OfferPopup from './components/OfferPopup.jsx';

export default function App() {
  const [slide, setSlide] = useState(0);

  return (
    <>
      <Background slide={slide} setSlide={setSlide} />
      <Header />
      <main id="top">
        <Hero slide={slide} />
        <Stats />
        <Services />
        <Pricing />
        <Process />
        <Work />
        <WhyUs />
        <Testimonials />
        <Faq />
        <Cta />
      </main>
      <Footer />
      <StickyBar />
      <OfferPopup />
    </>
  );
}
