import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Linkedin, Instagram, Facebook, ChevronRight, Clock } from "lucide-react";
import { COMPANY, SERVICES, INDUSTRIES, LOCATIONS, AUTHORITY_LOGOS, OFFICES } from "../data/siteData";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      {/* Authority logos strip */}
      <div className="bg-slate-800 border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="text-center text-slate-400 text-xs uppercase tracking-wider mb-4">Authorities We Submit To</div>
          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6">
            {AUTHORITY_LOGOS.map((auth) => (
              <div key={auth.short} className="flex flex-col items-center gap-1">
                <div className="bg-white rounded-lg p-2 shadow-md w-14 h-14 flex items-center justify-center">
                  <img src={auth.logo} alt={auth.name} width={48} height={36} loading="lazy" decoding="async" className="max-w-full max-h-full object-contain" style={{ maxHeight: '36px' }} />
                </div>
                <span className="text-xs text-slate-400 font-medium">{auth.short}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 pt-12 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
          {/* Brand */}
          <div className="lg:col-span-3">
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/assets/images/megavolt-logo.webp"
                alt="Megavolt Technical Services"
                width={46}
                height={56}
                loading="lazy"
                className="h-14 w-auto object-contain bg-white rounded-lg p-1"
              />
              <div>
                <div className="font-bold text-white text-lg" style={{ fontFamily: "Montserrat, Inter, system-ui, sans-serif" }}>
                  Megavolt
                </div>
                <div className="text-xs text-slate-400">Technical Services Co. LLC</div>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Electrical and MEP contracting in Dubai since {COMPANY.founded}. DEWA registered
              contractor. Authority approvals through{" "}
              <a href="https://www.uaeapprovalhub.com/" className="text-amber-400 underline underline-offset-2 hover:text-amber-300">UAE Approval Hub</a>.
            </p>
            <div className="flex gap-3 mt-4">
              {[
                { Icon: Instagram, href: COMPANY.instagram, label: "Megavolt on Instagram" },
                { Icon: Linkedin, href: COMPANY.linkedin, label: "UAE Approval Hub on LinkedIn" },
                { Icon: Facebook, href: COMPANY.facebook, label: "Megavolt on Facebook" },
              ].map(({ Icon, href, label }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-amber-500 hover:text-slate-900 transition-all"
                  aria-label={label}
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h2 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">Services</h2>
            <ul className="space-y-1 text-sm">
              {SERVICES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to={`/services/${cat.slug}`}
                    className="flex items-center gap-1 py-1.5 text-slate-400 hover:text-amber-400 transition-colors"
                  >
                    <ChevronRight size={14} /> {cat.category}
                  </Link>
                </li>
              ))}
              {[
                ["/electrical-contractor-dubai", "DEWA Approved Electrical Contractor Dubai"],
                ["/mep-contractor-dubai", "MEP Contractor Dubai"],
                ["/ev-charger-installation-dubai", "EV Charger Installation"],
                ["/power-upgrade-dubai", "Power Upgrade & Load Increase"],
                ["/db-lv-panel-installation-dubai", "DB & LV Panel Installation"],
              ].map(([to, label]) => (
                <li key={to}>
                  <Link to={to} className="flex items-center gap-1 py-1.5 text-slate-400 hover:text-amber-400 transition-colors">
                    <ChevronRight size={14} /> {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Industries */}
          <div className="lg:col-span-2">
            <h2 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">Industries</h2>
            <ul className="space-y-1 text-sm">
              {INDUSTRIES.slice(0, 8).map((ind) => (
                <li key={ind.slug}>
                  <Link
                    to={`/industries/${ind.slug}`}
                    className="flex items-center gap-1 py-1.5 text-slate-400 hover:text-amber-400 transition-colors"
                  >
                    <ChevronRight size={14} /> {ind.name.split(" ")[0]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Locations */}
          <div className="lg:col-span-2">
            <h2 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">Locations</h2>
            <ul className="space-y-1 text-sm">
              {LOCATIONS.map((loc) => (
                <li key={loc.slug}>
                  <Link
                    to={`/locations/${loc.slug}`}
                    className="flex items-center gap-1 py-1.5 text-slate-400 hover:text-amber-400 transition-colors"
                  >
                    <ChevronRight size={14} /> {loc.city}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-2">
            <h2 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">Contact</h2>
            <ul className="space-y-3 text-sm">
              {OFFICES.map((office) => (
                <li key={office.name} className="flex items-start gap-2">
                  <MapPin size={16} className="text-amber-400 mt-0.5 flex-shrink-0" />
                  <a href={office.mapsUrl} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-amber-400 transition-colors">
                    <span className="block text-slate-300">{office.name}</span>
                    {office.address}
                  </a>
                </li>
              ))}
              <li className="flex items-center gap-2 text-slate-400">
                <Clock size={16} className="text-amber-400" /> {COMPANY.hours}
              </li>
              <li>
                <a href={`tel:+${COMPANY.whatsapp}`} data-track="call_click" data-track-place="footer" className="flex items-center gap-2 py-1.5 text-slate-400 hover:text-amber-400 transition-colors">
                  <Phone size={16} className="text-amber-400" /> <bdi dir="ltr" className="ltr-num">{COMPANY.phone}</bdi>
                </a>
              </li>
              <li>
                <a href={`mailto:${COMPANY.email}`} data-track="email_click" data-track-place="footer" className="flex items-center gap-2 py-1.5 text-slate-400 hover:text-amber-400 transition-colors">
                  <Mail size={16} className="text-amber-400" /> <bdi dir="ltr" className="ltr-num">{COMPANY.email}</bdi>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-slate-800 mt-10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-400">
          <div>
            © {new Date().getFullYear()} {COMPANY.brand}. All rights reserved. | {COMPANY.legal}
          </div>
          <div className="flex items-center gap-4">
            <Link to="/privacy" className="py-2 hover:text-amber-400 transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="py-2 hover:text-amber-400 transition-colors">Terms of Use</Link>
            <Link to="/cookies" className="py-2 hover:text-amber-400 transition-colors">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
