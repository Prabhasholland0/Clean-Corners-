import { faqs } from '../data/customerContent';
export function FAQ() { return <section className="faq-section page-width" id="faq"><div className="section-heading"><span className="eyebrow">BEFORE WE VISIT</span><h2>A few things you might be wondering.</h2></div>{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</section>; }
