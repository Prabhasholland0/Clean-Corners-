import { useState } from 'react';
import type { PricingConfig } from '../types';
import { defaultSelection } from '../lib/pricing';
import type { QuoteSelection } from '../lib/pricing';
import { ServiceConfigurator, QuoteSummary } from './ServiceConfigurator';
export const PricingCalculator = ({ pricingConfig, onProceedToBook }: { pricingConfig: PricingConfig; onProceedToBook: (selection: QuoteSelection) => void }) => {
  const [selection, setSelection] = useState(() => defaultSelection(pricingConfig));
  return <section id="pricing" className="bg-white"><div className="page-width"><div className="section-heading"><span className="eyebrow">NO GUESSWORK</span><h2>Build your cleaning estimate.</h2><p>Choose your service and scope. Review the price before sending a booking request.</p></div><div className="estimate-layout"><ServiceConfigurator config={pricingConfig} selection={selection} onChange={setSelection} /><div><QuoteSummary config={pricingConfig} selection={selection} /><button className="primary-button w-full mt-4" onClick={() => onProceedToBook(selection)}>Continue with this estimate →</button></div></div></div></section>;
};
