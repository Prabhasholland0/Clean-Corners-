import { BrandLogo } from './BrandLogo';
import { Phone, MapPin, MessageSquare, Clock } from 'lucide-react';

interface FooterProps {
  onOpenPrivacy: () => void;
  onOpenTerms: () => void;

  onOpenBooking: () => void;
}

const CURRENT_YEAR = new Date().getFullYear();

export const Footer = ({
  onOpenPrivacy,
  onOpenTerms,

  onOpenBooking,
}: FooterProps) => {
  const phone1 = '95154 47834';
  const phone2 = '93914 59522';
  const cleanPhone1 = '9515447834';
  const cleanPhone2 = '9391459522';
  const whatsappUrl = `https://wa.me/91${cleanPhone1}?text=Hello%20Clean%20Corners%2C%20I%20would%20like%20to%20enquire%20about%20cleaning%20services.`;

  return (
    <footer id="contact" className="bg-[#0B1324] text-white border-t border-slate-800">
      {/* Upper Footer: Contact Callout */}
      <div className="border-b border-slate-800 py-12 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs uppercase font-extrabold tracking-widest text-[#0875CF]">
                Ready for a Spotless Home?
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Book Your Cleaning Service Today
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Serving Sainikpuri, Secunderabad, and Hyderabad with verified equipment and transparent rates.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={onOpenBooking}
              className="py-3 px-6 bg-[#0875CF] hover:bg-[#055CA7] text-white font-bold text-sm rounded-xl shadow-md transition-colors"
            >
              Book Service Now
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="py-3 px-5 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-sm rounded-xl shadow-xs transition-colors flex items-center gap-2"
            >
              <MessageSquare className="w-4 h-4 fill-white" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 text-xs">
        {/* Brand Column */}
        <div className="space-y-4">
          <BrandLogo variant="light" size="md" />
          <p className="text-slate-400 leading-relaxed">
            Professional housekeeping and home improvement services. Mechanized floor scrubbing, injection-extraction sofa shampooing, scientific water tank cleaning, and interior/exterior painting.
          </p>

          <div className="text-[11px] text-slate-400 pt-2 flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#0875CF] shrink-0" />
            <span>Operating Hours: Monday – Sunday, 8:00 AM – 7:30 PM</span>
          </div>
        </div>

        {/* Services Column */}
        <div className="space-y-3">
          <h4 className="text-sm font-bold uppercase tracking-wider text-white">
            Our Services
          </h4>
          <ul className="space-y-2 text-slate-400">
            <li>
              <a href="/#services" className="hover:text-white transition-colors">
                Full Home, Villa & Flat Deep Cleaning
              </a>
            </li>
            <li>
              <a href="/#services" className="hover:text-white transition-colors">
                Sofa & Carpet Upholstery Cleaning
              </a>
            </li>
            <li>
              <a href="/#services" className="hover:text-white transition-colors">
                Water Tank & Sump Mechanized Cleaning
              </a>
            </li>
            <li>
              <a href="/#services" className="hover:text-white transition-colors">
                Interior & Exterior Painting Services
              </a>
            </li>
            <li>
              <a href="/#services" className="hover:text-white transition-colors">
                Targeted Fixture Add-Ons
              </a>
            </li>
          </ul>
        </div>

        {/* Local Service Areas Column */}
        <div className="space-y-3">
          <h4 className="text-sm font-bold uppercase tracking-wider text-white">
            Core Service Localities
          </h4>
          <ul className="space-y-1.5 text-slate-400">
            <li>Sainikpuri & Defence Colony</li>
            <li>Yapral & Kowkoor</li>
            <li>AS Rao Nagar & Vayupuri</li>
            <li>Neredmet & RK Puram</li>
            <li>Kapra & ECIL</li>
            <li>Alwal & Lothkunta</li>
            <li>Moula Ali & Malkajgiri</li>
            <li>Secunderabad & Hyderabad</li>
          </ul>
        </div>

        {/* Contact & Legal Column */}
        <div className="space-y-4">
          <h4 className="text-sm font-bold uppercase tracking-wider text-white">
            Verified Business Information
          </h4>

          <div className="space-y-2 text-slate-300">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#0875CF] shrink-0 mt-0.5" />
              <span>
                <strong>CLEAN CORNERS</strong>
                <br />
                Sainikpuri, Secunderabad,
                <br />
                Telangana – 500094
              </span>
            </div>

            <div className="flex items-center gap-2.5 pt-1">
              <Phone className="w-4 h-4 text-[#0875CF] shrink-0" />
              <div className="flex flex-col">
                <a
                  href={`tel:+91${cleanPhone1}`}
                  className="hover:text-[#0875CF] font-bold transition-colors"
                >
                  {phone1}
                </a>
                <a
                  href={`tel:+91${cleanPhone2}`}
                  className="hover:text-[#0875CF] font-bold transition-colors"
                >
                  {phone2}
                </a>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-800 space-y-1">
            <span className="text-[11px] text-slate-500 block uppercase font-bold tracking-wider">
              Legal & Trust
            </span>
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-slate-400">
              <button
                onClick={onOpenPrivacy}
                className="hover:text-white underline underline-offset-2 transition-colors"
              >
                Privacy Policy
              </button>
              <button
                onClick={onOpenTerms}
                className="hover:text-white underline underline-offset-2 transition-colors"
              >
                Terms and Conditions
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar: Copyright & Attribution Cleanliness */}
      <div className="border-t border-slate-800/80 py-6 px-4 sm:px-8 text-slate-500 text-[11px]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <div>
            © {CURRENT_YEAR} CLEAN CORNERS Housekeeping Services. All rights reserved. Sainikpuri, Secunderabad, Telangana – 500094.
          </div>
          <div className="text-slate-400">
            Payment accepted on completion via UPI & Cash. Zero online pre-payment required.
          </div>
        </div>
      </div>
    </footer>
  );
};
