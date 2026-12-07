import { ShieldCheck, Wrench, FileText, CheckCircle2 } from 'lucide-react';

export const WhyCleanCorners = () => {
  const standards = [
    {
      icon: <Wrench className="w-5 h-5 text-[#0875CF]" />,
      title: 'Mechanized Cleaning Technology',
      description:
        'Single-disc rotary scrubbers, injection-extraction upholstery shampooers, and submersible slurry pumps.',
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-emerald-600" />,
      title: 'Tile & Fabric Safe Formulations',
      description:
        'Non-acidic, pH-balanced descalers that dissolve hard-water scale without harming glazed ceramic or chrome.',
    },
    {
      icon: <CheckCircle2 className="w-5 h-5 text-[#0875CF]" />,
      title: 'Explicit Written Checklists',
      description:
        'Every booking follows an itemized scope of work checked off by our squad supervisor before handover.',
    },
    {
      icon: <FileText className="w-5 h-5 text-[#0875CF]" />,
      title: 'Inspection-First Payment Model',
      description:
        'Zero online advance payment required. Walk through and inspect every cleaned room before paying via UPI or Cash.',
    },
  ];

  return (
    <>
      {/* ABOUT US Section matching reference mockup */}
      <section id="about" className="py-12 sm:py-16 bg-[#EEF4FC] border-b border-slate-200 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Text Column */}
            <div className="lg:col-span-5 space-y-3">
              <span className="text-[#0875CF] text-xs font-extrabold uppercase tracking-widest block">
                ABOUT US
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1324] tracking-tight leading-snug">
                More Than Just a Cleaning Company
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                CLEAN CORNERS is more than just a cleaning company. We transform homes into fresh, beautiful and welcoming spaces. From spotless cleaning to stylish interiors, we handle it all with professionalism and care.
              </p>

              <div className="pt-3 grid grid-cols-2 gap-3">
                <div className="bg-white/90 border border-slate-200/80 p-3 rounded-xl">
                  <span className="block text-xs font-extrabold text-[#0B1324]">Sainikpuri Base</span>
                  <span className="text-[11px] text-slate-500">Fast dispatch across Secunderabad & Hyderabad</span>
                </div>
                <div className="bg-white/90 border border-slate-200/80 p-3 rounded-xl">
                  <span className="block text-xs font-extrabold text-[#0B1324]">Pay After Inspection</span>
                  <span className="text-[11px] text-slate-500">100% transparent rate-card billing</span>
                </div>
              </div>
            </div>

            {/* Right Image Column with decorative accents matching reference mockup */}
            <div className="lg:col-span-7 relative">
              {/* Soft decorative corner shapes */}
              <div className="hidden sm:block absolute -bottom-6 -left-6 w-28 h-28 bg-[#BFD9FF] rounded-full -z-10" />
              <div className="hidden sm:block absolute -bottom-4 -right-4 w-20 h-24 bg-[#D9EEFC] rounded-3xl -z-10" />

              <div className="relative rounded-2xl overflow-hidden shadow-xl border-4 border-white bg-white aspect-16/10">
                <img
                  src="/images/about-living-room.jpg"
                  alt="Spotless modern living room by CLEAN CORNERS"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OUR STANDARDS Section */}
      <section id="standards" className="py-12 sm:py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="max-w-2xl mb-8">
            <span className="text-[#0875CF] text-xs font-extrabold uppercase tracking-widest block mb-1">
              OUR STANDARDS
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1324] tracking-tight">
              How We Execute Housekeeping
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Professional equipment, non-corrosive formulations, and strict quality checklists on every visit.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {standards.map((std, idx) => (
              <div
                key={idx}
                className="p-5 bg-slate-50 border border-slate-200 rounded-xl flex flex-col justify-between hover:border-slate-300 transition-colors"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center mb-3.5 shadow-2xs">
                    {std.icon}
                  </div>
                  <h3 className="text-sm font-bold text-[#0B1324] mb-1.5">{std.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{std.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
