import { serviceCopy } from '../data/customerContent';
import { money, startingRate } from '../lib/pricing';
import type { ServiceItem } from '../types';
import { Home, UtensilsCrossed, Droplets, Armchair, PaintRoller, Waves, ArrowUpRight } from 'lucide-react';
interface ServicesGridProps {
  services: ServiceItem[];


}
const serviceIcons = { 'full-home': Home, kitchen: UtensilsCrossed, bathroom: Droplets, 'sofa-carpet': Armchair, painting: PaintRoller, 'water-tank': Waves };
export const ServicesGrid = ({ services }: ServicesGridProps) => (
  <section id="services" className="bg-white border-b border-slate-100">
    <div className="page-width">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-9">
        <div><span className="eyebrow !mb-3">A CLEANER SPACE STARTS HERE</span><h2 className="font-bold text-[#152f45]">A little help. A whole lot of care.</h2><p className="text-sm text-slate-500 mt-3 leading-relaxed">From your favourite sofa to every corner of your home.</p></div>
        <a href="#pricing" className="text-button shrink-0">Find your estimate <ArrowUpRight size={17} /></a>
      </div>
      <div className="service-grid">
        {services.filter(service => service.id !== 'express-addons').map(service => {
          const Icon = serviceIcons[service.id as keyof typeof serviceIcons] || Home;
          return <a key={service.id} className="service-card" href={`/services/${service.id}`} aria-label={`View ${service.title} packages and pricing`}>
            <div className="service-image"><img src={service.image} alt="" loading="lazy" /></div>
            <div className="service-card-body"><div className="service-card-title"><Icon /><h3>{service.title}</h3></div><p>{serviceCopy[service.id]?.summary || service.tagline}</p><div className="service-card-footer"><span>From {money(startingRate(service))} · View service</span><span><ArrowUpRight size={16} /></span></div></div>
          </a>;
        })}
      </div>
    </div>
  </section>
);
