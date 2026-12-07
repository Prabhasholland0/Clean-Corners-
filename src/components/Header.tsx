import { useEffect, useState } from 'react';
import { BrandLogo } from './BrandLogo';
import { Phone, MapPin, Menu, X, ArrowUpRight } from 'lucide-react';
interface HeaderProps {
  onOpenBooking: (serviceId?: string, packageId?: string) => void;
  onOpenAdmin: () => void;

}
const links = [['Services', '/#services'], ['How it works', '/#how-it-works'], ['Pricing', '/#pricing'], ['Track booking', '/track']];
export const Header = ({ onOpenBooking, onOpenAdmin }: HeaderProps) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  useEffect(() => {
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape') setMobileMenuOpen(false); };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, []);
  return (
    <header className="site-header">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="utility-bar"><div className="page-width">
        <span><MapPin size={13} /> Your local home-care team in Sainikpuri</span>
        <a href="tel:+919515447834"><Phone size={13} /> 95154 47834 <span className="utility-hours"> · Mon–Sun, 8am–7:30pm</span></a>
      </div></div>
      <div className="main-navigation page-width">
        <a href="/" aria-label="Clean Corners home"><BrandLogo /><span className="header-wordmark"><strong>Clean Corners<span>.</span></strong><small>HOME CARE, DONE WITH CARE</small></span></a>
        <nav className="desktop-navigation" aria-label="Main navigation">{links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</nav>
        <div className="nav-actions"><button className="staff-button" onClick={onOpenAdmin}>Staff login</button><button className="nav-book primary-button" onClick={() => onOpenBooking()}>Book a cleaning <ArrowUpRight size={17} /></button>
          <button className="menu-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'} aria-expanded={mobileMenuOpen} aria-controls="mobile-navigation">{mobileMenuOpen ? <X /> : <Menu />}</button>
        </div>
      </div>
      {mobileMenuOpen && <nav id="mobile-navigation" className="mobile-navigation" aria-label="Mobile navigation">
        {links.map(([label, href]) => <a key={href} href={href} onClick={() => setMobileMenuOpen(false)}>{label}<ArrowUpRight size={16} /></a>)}
        <button className="primary-button" onClick={() => { setMobileMenuOpen(false); onOpenBooking(); }}>Book a cleaning <ArrowUpRight size={17} /></button>
        <div className="staff-links"><button onClick={() => { setMobileMenuOpen(false); onOpenAdmin(); }}>Staff portal</button></div>
      </nav>}
    </header>
  );
};
