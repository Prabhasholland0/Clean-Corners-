import { ArrowUpRight, ArrowRight, Check, ShieldCheck, Sparkles, ClipboardCheck, Wallet, MapPin } from 'lucide-react';
interface HeroProps { onOpenBooking: () => void; onExplorePricing: () => void; }
export const Hero = ({ onOpenBooking, onExplorePricing }: HeroProps) => (
  <section className="home-hero">
    <div className="hero-layout page-width">
      <div className="hero-copy">
        <div className="eyebrow"><span className="status-dot" /> A FRESH START, IN EVERY CORNER</div>
        <h1>A cleaner home.<br />A little more<br /><span>peace of mind.</span></h1>
        <p>Come home to a space that feels good. Thoughtful cleaning and home care, delivered by your local Clean Corners team.</p>
        <div className="hero-actions"><button className="primary-button" onClick={onOpenBooking}>Book your cleaning <ArrowUpRight size={19} /></button><button className="text-button" onClick={onExplorePricing}>Explore pricing <ArrowRight size={17} /></button></div>
        <div className="hero-details">
          <ul className="hero-reassurance" aria-label="Booking benefits">
            <li><Check size={16} aria-hidden="true" /> No advance payment</li>
            <li><Check size={16} aria-hidden="true" /> Upfront estimates</li>
          </ul>
          <div className="hero-location"><MapPin size={17} aria-hidden="true" /><div><span>YOUR LOCAL CLEANING TEAM</span><p>Sainikpuri, Secunderabad &amp; Hyderabad</p></div></div>
        </div>
      </div>
      <div className="hero-visual">
        <img className="hero-photo" src="/images/hero-specialist-clean.webp" alt="Cleaning specialist carefully wiping a glass table in a bright living room" fetchPriority="high" width="3840" height="2160" />
        <div className="photo-label"><Sparkles size={16} /> A little care. A big difference.</div>
        <div className="hero-note"><span className="note-icon"><ShieldCheck size={25} /></span><div><strong>Your home, cared for.</strong><span>Inspect the clean. Then pay.</span></div><span className="note-check"><Check size={15} /></span></div>
        <div className="image-caption">FRESH SPACES. HAPPIER EVERYDAYS.</div>
      </div>
    </div>
    <div className="trust-strip page-width">
      <div><ShieldCheck /><span><strong>Care in every detail</strong><small>Surface-safe cleaning methods</small></span></div>
      <div><ClipboardCheck /><span><strong>Know what’s included</strong><small>An itemized scope for every visit</small></span></div>
      <div><Wallet /><span><strong>Pay after inspection</strong><small>Convenient UPI or cash payment</small></span></div>
    </div>
  </section>
);
