import { TrackBooking } from './components/TrackBooking';
import { HomeGuide } from './components/HomeGuide';
import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesGrid } from './components/ServicesGrid';
import { PricingCalculator } from './components/PricingCalculator';
import { ServiceAreas } from './components/ServiceAreas';
import { WhyCleanCorners } from './components/WhyCleanCorners';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { AdminPortal } from './components/AdminPortal';
import { PrivacyPolicyModal } from './components/PrivacyPolicyModal';
import { TermsConditionsModal } from './components/TermsConditionsModal';
import { ServicePage } from './components/ServicePage';
import { CustomerProof } from './components/CustomerProof';
import { FAQ } from './components/FAQ';
import { DEFAULT_PRICING } from './data/defaultPricing';
import { fetchPricing } from './services/api';
import { defaultSelection } from './lib/pricing';
import type { QuoteSelection } from './lib/pricing';
import type { PricingConfig } from './types';
export function App() {
  const [pricingConfig, setPricingConfig] = useState<PricingConfig>(DEFAULT_PRICING);
  const [booking, setBooking] = useState<QuoteSelection | null>(null);
  const [adminOpen, setAdminOpen] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [termsOpen, setTermsOpen] = useState(false);
  const [pricingAvailable, setPricingAvailable] = useState(false);
  useEffect(() => { fetchPricing().then(data => { setPricingConfig(data); setPricingAvailable(true); }).catch(() => setPricingAvailable(false)); }, []);
  const openBooking = (serviceId?: string, packageId?: string) => setBooking(defaultSelection(pricingConfig, serviceId, packageId));
  const servicePath = window.location.pathname.match(/^\/services\/([^/]+)\/?$/)?.[1];
  const service = pricingConfig.services.find(s => s.id === servicePath);
  const tracking = window.location.pathname === '/track';
  const notFound = window.location.pathname !== '/' && !service && !tracking;
  const explorePricing = () => { if (service || notFound || tracking) window.location.href = '/#pricing'; else document.getElementById('pricing')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); };
  return <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#1E252D] font-sans antialiased">
    <Header onOpenBooking={() => openBooking(service?.id)} onOpenAdmin={() => setAdminOpen(true)} />
    <main id="main-content" className="grow" tabIndex={-1}>
      {!pricingAvailable && <p className="pricing-notice" role="status">Showing reference rates while live pricing is unavailable. Your request is saved only when the server confirms it.</p>}
      {tracking ? <TrackBooking /> : notFound ? <section className="page-width py-20"><h1>We couldn’t find that page.</h1><a className="text-button" href="/">Return to home →</a></section> : service ? <ServicePage service={service} onBook={openBooking} /> : <>
        <Hero onOpenBooking={() => openBooking()} onExplorePricing={explorePricing} />
        <ServicesGrid services={pricingConfig.services} />
        <HomeGuide />
        <CustomerProof />
        <WhyCleanCorners />
        <PricingCalculator pricingConfig={pricingConfig} onProceedToBook={setBooking} />
        <FAQ />
        <ServiceAreas onOpenBooking={() => openBooking()} />
      </>}
    </main>
    <Footer onOpenPrivacy={() => setPrivacyOpen(true)} onOpenTerms={() => setTermsOpen(true)} onOpenBooking={() => openBooking(service?.id)} />
    {!booking && !adminOpen && !privacyOpen && !termsOpen && <div className="mobile-action-bar"><button className="primary-button" onClick={explorePricing}>Get an estimate</button><a href="https://wa.me/919515447834?text=Hello%20Clean%20Corners%2C%20I%20would%20like%20a%20cleaning%20estimate." target="_blank" rel="noopener noreferrer">WhatsApp ↗</a></div>}
    {booking && <BookingModal pricingConfig={pricingConfig} initialSelection={booking} onClose={() => setBooking(null)} />}
    <AdminPortal isOpen={adminOpen} onClose={() => setAdminOpen(false)} pricingConfig={pricingConfig} onPricingUpdated={data => { setPricingConfig(data); setPricingAvailable(true); }} />
    <PrivacyPolicyModal isOpen={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    <TermsConditionsModal isOpen={termsOpen} onClose={() => setTermsOpen(false)} />
  </div>;
}
export default App;
