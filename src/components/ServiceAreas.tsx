import { MapPin, Navigation, CheckCircle2, Building } from 'lucide-react';

interface ServiceAreasProps {
  onOpenBooking: () => void;
}

export const ServiceAreas = ({ onOpenBooking }: ServiceAreasProps) => {
  const primaryLocalities = [
    { name: 'Sainikpuri (Central Hub)', desc: 'Operational base & dispatch center', distance: '0 km' },
    { name: 'Defence Colony', desc: 'Full home & sofa sanitization daily', distance: '1.2 km' },
    { name: 'Yapral & Kowkoor', desc: 'Villas & gated communities', distance: '2.5 km' },
    { name: 'AS Rao Nagar', desc: 'Commercial & residential apartments', distance: '2.8 km' },
    { name: 'Neredmet & RK Puram', desc: 'Deep cleaning & tank cleaning', distance: '3.4 km' },
    { name: 'Vayupuri', desc: 'Regular housekeeping & painting', distance: '1.8 km' },
    { name: 'Kapra & ECIL', desc: 'Industrial & family residences', distance: '4.2 km' },
    { name: 'Alwal & Lothkunta', desc: 'Independent houses & duplexes', distance: '5.5 km' },
  ];

  const secondaryLocalities = [
    'Moula Ali',
    'Malkajgiri',
    'Trimulgherry',
    'Karkhana',
    'East & West Marredpally',
    'Tarnaka',
    'Habsiguda',
    'Secunderabad Cantonment',
    'Padmarao Nagar',
    'Bolarum',
  ];

  return (
    <section id="coverage" className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-[#0875CF] mb-2 bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
            <Navigation className="w-3.5 h-3.5" />
            <span>Operational Service Coverage</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1E252D] tracking-tight">
            Serving Sainikpuri, Secunderabad & Hyderabad
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-2">
            Headquartered at Sainikpuri, our mobile housekeeping teams operate with dedicated equipment vans across Secunderabad and the twin cities.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Primary Locality Cards */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800 mb-4 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#0875CF]" />
                Primary Daily Coverage Zones (Zero Travel Surcharge)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {primaryLocalities.map((loc, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 bg-white border border-slate-200 rounded-xl hover:border-[#0875CF]/40 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-sm text-slate-900">{loc.name}</span>
                      <span className="text-[10px] font-extrabold bg-slate-100 text-slate-600 px-2 py-0.5 rounded">
                        {loc.distance}
                      </span>
                    </div>
                    <div className="text-xs text-slate-500 mt-1">{loc.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Extended Zones */}
            <div className="p-5 bg-white border border-slate-200 rounded-2xl">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-800 mb-3 flex items-center gap-2">
                <Building className="w-4 h-4 text-[#0875CF]" />
                Extended Secunderabad Service Corridor (Scheduled Daily)
              </h4>
              <div className="flex flex-wrap gap-2">
                {secondaryLocalities.map((sec, idx) => (
                  <span
                    key={idx}
                    className="text-xs font-semibold bg-slate-100 text-slate-700 px-3 py-1 rounded-lg border border-slate-200/60"
                  >
                    {sec}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Physical Address & Logistics Guarantee */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs">
            <div className="flex items-start gap-3.5 pb-6 border-b border-slate-200">
              <div className="p-3 bg-[#0875CF]/10 text-[#0875CF] rounded-xl shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400 block">
                  Registered Service Base
                </span>
                <h4 className="text-base font-bold text-slate-900 mt-0.5">CLEAN CORNERS</h4>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  Sainikpuri, Secunderabad, Telangana – 500094
                </p>
              </div>
            </div>

            <div className="py-6 space-y-3.5 border-b border-slate-200 text-xs text-slate-700">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Full Equipment On-Board:</strong> Our mobile van carries industrial single-disc floor scrubbers, slurry pumps, and injection shampoo units.
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>On-Time Arrival Guarantee:</strong> Punctual reporting to your home in Sainikpuri / Secunderabad at your selected morning or afternoon slot.
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Zero Travel Hidden Surcharge:</strong> Quoted price includes equipment mobilization throughout our core service region.
                </span>
              </div>
            </div>

            <div className="pt-6">
              <button
                onClick={onOpenBooking}
                className="w-full py-3 bg-[#0875CF] hover:bg-[#055CA7] text-white font-bold text-sm rounded-xl shadow-xs transition-colors"
              >
                Book Service in Your Area
              </button>

              <div className="text-center mt-3 text-xs text-slate-500">
                Questions about your locality? Call <a href="tel:+919515447834" className="font-bold text-[#0875CF]">95154 47834</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
