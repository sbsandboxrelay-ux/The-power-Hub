import {
  MapPin,
  Clock,
  Phone,
  MessageCircle,
  ExternalLink,
  Navigation,
} from "lucide-react";
import PageWrapper from "../components/PageWrapper";
import FadeIn from "../components/FadeIn";
import { GYM_INFO, WHATSAPP_MESSAGES, openWhatsApp } from "../data/config";

export default function Contact() {
  return (
    <PageWrapper>
      {/* Page Header */}
      <section className="bg-charcoal-900 border-b border-zinc-800 py-14 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-power-amber mb-2">
            Contact Us
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold text-white mb-4">
            Visit The Power Hub Gym
          </h1>
          <p className="text-base text-zinc-300 leading-relaxed max-w-2xl mx-auto">
            Find us in {GYM_INFO.shortLocation}. Call us, chat on WhatsApp, or
            stop by for a quick tour and batch timing details.
          </p>
        </div>
      </section>

      {/* Contact Details + Map */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 grid lg:grid-cols-12 gap-8 items-start">
        {/* Info Cards */}
        <FadeIn className="lg:col-span-5 space-y-5">
          {/* Phone & WhatsApp Card */}
          <div className="rounded-xl bg-charcoal-900 border border-power-orange/40 p-6 shadow-amberGlow">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-10 h-10 rounded-lg bg-power-orange/15 border border-power-orange/30 flex items-center justify-center text-power-amber">
                <Phone className="w-5 h-5" />
              </span>
              <h2 className="text-lg font-bold text-white">
                Phone &amp; WhatsApp
              </h2>
            </div>

            <div className="space-y-3 mb-5">
              <div className="flex items-center justify-between gap-3 rounded-lg bg-charcoal-950 border border-zinc-800 px-4 py-3">
                <div>
                  <p className="text-xs uppercase tracking-wider text-zinc-400">
                    Phone Number
                  </p>
                  <a
                    href={GYM_INFO.phoneHref}
                    className="text-base font-bold text-white hover:text-power-amber transition-colors"
                  >
                    {GYM_INFO.phoneDisplay}
                  </a>
                </div>
                <a
                  href={GYM_INFO.phoneHref}
                  className="inline-flex items-center gap-1.5 bg-power-orange hover:bg-power-orangeDark text-white font-bold text-xs px-3.5 py-2 rounded-lg transition-colors shrink-0"
                >
                  <Phone className="w-3.5 h-3.5" />
                  Call Now
                </a>
              </div>

              <div className="flex items-center justify-between gap-3 rounded-lg bg-charcoal-950 border border-zinc-800 px-4 py-3">
                <div>
                  <p className="text-xs uppercase tracking-wider text-zinc-400">
                    WhatsApp Number
                  </p>
                  <button
                    type="button"
                    onClick={() => openWhatsApp(WHATSAPP_MESSAGES.general)}
                    className="text-base font-bold text-emerald-400 hover:text-emerald-300 transition-colors"
                  >
                    {GYM_INFO.whatsappDisplay}
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => openWhatsApp(WHATSAPP_MESSAGES.general)}
                  className="inline-flex items-center gap-1.5 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-xs px-3.5 py-2 rounded-lg transition-colors shrink-0"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  Chat
                </button>
              </div>
            </div>

            <button
              onClick={() => openWhatsApp(WHATSAPP_MESSAGES.general)}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-sm px-5 py-3 rounded-lg transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              Get Details on WhatsApp
            </button>
          </div>

          {/* Location Card */}
          <div className="rounded-xl bg-charcoal-900 border border-zinc-800 p-6">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-10 h-10 rounded-lg bg-power-orange/15 border border-power-orange/30 flex items-center justify-center text-power-amber">
                <MapPin className="w-5 h-5" />
              </span>
              <h2 className="text-lg font-bold text-white">Verified Address</h2>
            </div>
            <p className="text-sm font-bold text-zinc-100 mb-1">
              {GYM_INFO.name}
            </p>
            <p className="text-sm text-zinc-300 leading-relaxed">
              {GYM_INFO.addressLine1}
            </p>
            <p className="text-sm text-zinc-400 leading-relaxed mb-4">
              {GYM_INFO.addressLine2}
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={GYM_INFO.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-power-orange hover:bg-power-orangeDark text-white font-bold text-sm px-4 py-2.5 rounded-lg transition-colors"
              >
                <Navigation className="w-4 h-4" />
                Get Directions
              </a>
              <a
                href={GYM_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-charcoal-800 hover:bg-charcoal-700 border border-zinc-700 text-zinc-100 font-bold text-sm px-4 py-2.5 rounded-lg transition-colors"
              >
                Open Map
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Opening Hours Card */}
          <div className="rounded-xl bg-charcoal-900 border border-zinc-800 p-6">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-10 h-10 rounded-lg bg-power-orange/15 border border-power-orange/30 flex items-center justify-center text-power-amber">
                <Clock className="w-5 h-5" />
              </span>
              <h2 className="text-lg font-bold text-white">Opening Hours</h2>
            </div>
            <div className="space-y-2.5 text-sm">
              {GYM_INFO.openingHours.map((item) => (
                <div
                  key={item.day}
                  className="border-b border-zinc-800/80 last:border-b-0 pb-2 last:pb-0"
                >
                  <p className="font-bold text-zinc-200">{item.day}</p>
                  <p className="text-zinc-400">{item.time}</p>
                </div>
              ))}
            </div>
            {/* <p className="text-xs text-zinc-500 mt-3">
              Tip: You can update your phone, WhatsApp number, and timings
              anytime in <code className="text-power-amber">src/data/config.js</code>.
            </p> */}
          </div>
        </FadeIn>

        {/* Interactive Google Maps Embed */}
        <FadeIn delay={0.1} className="lg:col-span-7 space-y-3">
          <div className="rounded-2xl overflow-hidden border border-zinc-800 bg-charcoal-900 shadow-xl">
            <div className="h-1 bg-gradient-to-r from-power-orange via-power-amber to-power-orange" />
            <div className="px-5 py-3.5 flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 bg-charcoal-900">
              <div className="flex items-center gap-2 text-sm font-bold text-white">
                <MapPin className="w-4 h-4 text-power-orange" />
                <span>{GYM_INFO.name}</span>
              </div>
              <span className="text-xs text-zinc-400">
                Near Sarat Sangha Club, Sarishapara
              </span>
            </div>
            <iframe
              title="The Power Hub Gym and Fitness Centre Map"
              src={GYM_INFO.googleMapsEmbedUrl}
              className="w-full h-[400px] sm:h-[500px] lg:h-[560px] border-0"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <p className="text-xs text-zinc-500 text-center sm:text-left px-1">
            Map now searches the exact gym listing at Sarat Sangha Club,
            Sarishapara, Chandannagar (712136).
            
          </p>
        </FadeIn>
      </section>
    </PageWrapper>
  );
}
