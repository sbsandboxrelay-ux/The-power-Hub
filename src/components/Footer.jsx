import { Link } from "react-router-dom";
import { Dumbbell, MapPin, Clock, Phone, MessageCircle, ExternalLink } from "lucide-react";
import { GYM_INFO, WHATSAPP_MESSAGES, openWhatsApp } from "../data/config";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-charcoal-900 border-t border-zinc-800 mt-16">
      <div className="led-line" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {/* Brand Summary */}
        <div>
          <Link to="/" className="flex items-center gap-2.5 mb-4">
            <span className="w-9 h-9 rounded-lg bg-power-orange flex items-center justify-center text-charcoal-950">
              <Dumbbell className="w-5 h-5" />
            </span>
            <span className="text-lg font-bold text-white">{GYM_INFO.shortName}</span>
          </Link>
          <p className="text-sm text-zinc-400 leading-relaxed mb-4">
            {GYM_INFO.name} — a welcoming, energetic space in Chandannagar built
            for strength, stamina, and real progress for both men and women.
          </p>
          <button
            onClick={() => openWhatsApp(WHATSAPP_MESSAGES.general)}
            className="inline-flex items-center gap-2 text-sm font-bold text-power-amber hover:text-power-orange transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            Get Details on WhatsApp
          </button>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
            Quick Links
          </h3>
          <ul className="space-y-2.5 text-sm text-zinc-400">
            <li>
              <Link to="/" className="hover:text-power-amber transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-power-amber transition-colors">
                About Us
              </Link>
            </li>
            <li>
              <Link to="/health" className="hover:text-power-amber transition-colors">
                Health &amp; Fitness
              </Link>
            </li>
            <li>
              <Link to="/booking" className="hover:text-power-amber transition-colors">
                Book a Trial
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-power-amber transition-colors">
                Contact Us
              </Link>
            </li>
          </ul>
        </div>

        {/* Location & Contact */}
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
            Visit &amp; Contact Us
          </h3>
          <div className="space-y-3 text-sm text-zinc-400">
            <p className="flex items-start gap-2.5">
              <Phone className="w-4 h-4 text-power-orange shrink-0 mt-0.5" />
              <span>
                <span className="text-zinc-200 font-semibold">Call:</span>{" "}
                <a
                  href={GYM_INFO.phoneHref}
                  className="hover:text-power-amber transition-colors"
                >
                  {GYM_INFO.phoneDisplay}
                </a>
              </span>
            </p>
            <p className="flex items-start gap-2.5">
              <MessageCircle className="w-4 h-4 text-[#25D366] shrink-0 mt-0.5" />
              <span>
                <span className="text-zinc-200 font-semibold">WhatsApp:</span>{" "}
                <button
                  type="button"
                  onClick={() => openWhatsApp(WHATSAPP_MESSAGES.general)}
                  className="hover:text-emerald-400 transition-colors"
                >
                  {GYM_INFO.whatsappDisplay}
                </button>
              </span>
            </p>
            <p className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-power-orange shrink-0 mt-0.5" />
              <span>{GYM_INFO.location}</span>
            </p>
            <div className="flex items-start gap-2.5">
              <Clock className="w-4 h-4 text-power-orange shrink-0 mt-0.5" />
              <div className="space-y-1">
                {GYM_INFO.openingHours.map((item) => (
                  <p key={item.day}>
                    <span className="text-zinc-200 font-semibold">{item.day}:</span>{" "}
                    {item.time}
                  </p>
                ))}
              </div>
            </div>
            <a
              href={GYM_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-power-amber hover:text-power-orange font-semibold transition-colors pt-1"
            >
              Open in Google Maps
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-zinc-800/80 py-5 px-4 text-center text-xs text-zinc-500">
        &copy; {currentYear} {GYM_INFO.name}. All rights reserved.
      </div>
    </footer>
  );
}
