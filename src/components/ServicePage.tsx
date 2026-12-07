import { useEffect } from 'react';
import type { ServiceItem } from '../types';
import { money, startingRate } from '../lib/pricing';
import { serviceCopy } from '../data/customerContent';
import { CustomerProof } from './CustomerProof';
import { FAQ } from './FAQ';
export function ServicePage({ service, onBook }: { service: ServiceItem; onBook: (id: string, packageId?: string) => void }) {
  const copy = serviceCopy[service.id];
  useEffect(() => {
    const previous = document.title;
    const description = document.querySelector('meta[name="description"]');
    const canonical = document.querySelector('link[rel="canonical"]');
    const oldDescription = description?.getAttribute('content') || '';
    const oldCanonical = canonical?.getAttribute('href') || '';
    document.title = `${service.title} in Sainikpuri | Clean Corners`;
    description?.setAttribute('content', copy?.summary || service.tagline);
    canonical?.setAttribute('href', `https://cleancorners.in/services/${service.id}`);
    return () => { document.title = previous; description?.setAttribute('content', oldDescription); canonical?.setAttribute('href', oldCanonical); };
  }, [service, copy]);
  return <><section className="service-page page-width"><nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/#services">Services</a> / {service.title}</nav><div className="service-intro"><div><span className="eyebrow">HOME CARE, MADE SIMPLE</span><h1>{service.title}</h1><p>{copy?.summary || service.tagline}</p><p className="service-facts">From {money(startingRate(service))} · {service.unitLabel}<br />Typical duration: {service.durationEst}</p><button className="primary-button" onClick={() => onBook(service.id)}>Choose a package →</button><small>Illustrative service image. Scope and availability confirmed before booking.</small></div><img src={service.image} alt={`${service.title} illustration`} /></div><div className="service-detail-grid"><section><h2>What’s included</h2><ul>{service.inclusions.map(item => <li key={item}>{item}</li>)}</ul></section><section><h2>What’s not included</h2><ul>{service.exclusions.map(item => <li key={item}>{item}</li>)}</ul></section></div><section className="service-packages"><h2>Choose your scope</h2><p>Rates are per stated unit. Minimum visit: {money(service.minOrderAmount)}; see your full estimate before requesting.</p><div>{service.packages.map(pkg => <article key={pkg.id}><h3>{pkg.name}</h3><strong>{money(pkg.price)} <small>{service.id === 'painting' ? '/ sq ft' : pkg.unit}</small></strong><ul>{pkg.features.map(feature => <li key={feature}>{feature}</li>)}</ul>{(pkg.requiresInspection || service.inspectionRequired) && <p>Inspection required for a final quote.</p>}<button className="primary-button" onClick={() => onBook(service.id, pkg.id)}>Select package</button></article>)}</div></section><section className="preparation"><h2>Before the team arrives</h2><ul>{copy?.preparation.map(item => <li key={item}>{item}</li>)}</ul></section><details className="equipment-details"><summary>Equipment & detailed cleaning methods</summary><ul>{service.equipment.map(item => <li key={item}>{item}</li>)}</ul></details></section><CustomerProof serviceId={service.id} /><FAQ /></>;
}
