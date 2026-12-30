import { Star, ExternalLink, Quote, CheckCircle2, MessageCircle } from "lucide-react";
import FadeIn from "./FadeIn";
import { GYM_INFO, WHATSAPP_MESSAGES, openWhatsApp } from "../data/config";
import { REVIEW_SUMMARY, REVIEW_HIGHLIGHTS } from "../data/reviews";

// Simple Google "G" SVG icon for instant recognition
function GoogleBadgeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.5 12.27c0-.85-.08-1.68-.22-2.48H12v4.69h6.45a5.52 5.52 0 0 1-2.39 3.62v3h3.87c2.26-2.08 3.57-5.15 3.57-8.83z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.96-1.07 7.95-2.91l-3.87-3c-1.07.72-2.45 1.15-4.08 1.15-3.14 0-5.8-2.12-6.75-4.97H1.25v3.1A12 12 0 0 0 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.25 14.27a7.2 7.2 0 0 1 0-4.54v-3.1h-4a12 12 0 0 0 0 10.74l4-3.1z"
      />
      <path
        fill="#EA4335"
        d="M12 4.76c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.25 6.63l4 3.1C6.2 6.88 8.86 4.76 12 4.76z"
      />
    </svg>
  );
}

// Reusable 5-star row
function StarRow({ count = 5, size = "w-4 h-4" }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${count} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`${size} ${
            star <= count
              ? "text-power-amber fill-power-amber"
              : "text-zinc-600"
          }`}
        />
      ))}
    </div>
  );
}

export default function GoogleReviews() {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
      {/* Section Heading */}
      <FadeIn className="text-center max-w-2xl mx-auto mb-10">
        <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-power-amber bg-power-orange/10 border border-power-orange/30 px-3.5 py-1.5 rounded-full mb-3">
          <CheckCircle2 className="w-3.5 h-3.5" />
          Trusted Locally in Chandannagar
        </span>
        <h2 className="text-2xl sm:text-4xl font-bold text-white mb-3">
          Google &amp; Member Reviews
        </h2>
        <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
          See why local fitness enthusiasts rate {GYM_INFO.name} so highly for
          supportive coaching, friendly vibe, and real progress.
        </p>
      </FadeIn>

      {/* Rating Summary Card */}
      <FadeIn delay={0.06}>
        <div className="rounded-2xl bg-charcoal-900 border border-power-orange/40 shadow-amberGlow overflow-hidden mb-8">
          <div className="h-1 bg-gradient-to-r from-power-orange via-power-amber to-power-orange" />
          <div className="p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            {/* Left: Google Badge + Big Score */}
            <div className="flex items-center gap-5">
              <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center shadow-md shrink-0">
                <GoogleBadgeIcon />
              </div>
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl sm:text-5xl font-bold text-white leading-none">
                    {REVIEW_SUMMARY.rating.toFixed(1)}
                  </span>
                  <span className="text-sm text-zinc-400 font-semibold">
                    / {REVIEW_SUMMARY.outOf}
                  </span>
                </div>
                <div className="mt-2 flex flex-wrap items-center gap-2.5">
                  <StarRow count={5} size="w-4 h-4" />
                  <span className="text-xs sm:text-sm font-bold text-zinc-200">
                    {REVIEW_SUMMARY.countLabel}
                  </span>
                </div>
                <p className="text-xs text-zinc-400 mt-1">
                  {REVIEW_SUMMARY.sourceNote}
                </p>
              </div>
            </div>

            {/* Right: Direct Google Maps Review Buttons */}
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={GYM_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-power-orange hover:bg-power-orangeDark text-white font-bold text-sm px-5 py-3 rounded-lg transition-colors"
              >
                Read All on Google
                <ExternalLink className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() => openWhatsApp(WHATSAPP_MESSAGES.general)}
                className="inline-flex items-center gap-2 bg-charcoal-800 hover:bg-charcoal-700 border border-zinc-700 text-white font-bold text-sm px-5 py-3 rounded-lg transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
                Ask on WhatsApp
              </button>
            </div>
          </div>

          {/* Real Review Sentiment Pills */}
          <div className="px-6 sm:px-8 pb-6 pt-0 flex flex-wrap gap-2">
            {REVIEW_SUMMARY.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-200 bg-charcoal-950 border border-zinc-800 px-3 py-1.5 rounded-full"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-power-orange" />
                {tag}
              </span>
            ))}
          </div>
        </div>
      </FadeIn>

      {/* Review Highlight Cards */}
      <div className="grid gap-6 md:grid-cols-3">
        {REVIEW_HIGHLIGHTS.map((item, index) => (
          <FadeIn key={item.id} delay={index * 0.08}>
            <div className="h-full rounded-xl bg-charcoal-900 border border-zinc-800 hover:border-power-orange/50 p-6 transition-all duration-300 hover:-translate-y-1 flex flex-col">
              <div className="flex items-center justify-between gap-2 mb-4">
                <StarRow count={item.rating} size="w-4 h-4" />
                <Quote className="w-5 h-5 text-power-orange/70 shrink-0" />
              </div>

              <h3 className="text-lg font-bold text-white mb-2">
                {item.title}
              </h3>

              {item.quote && (
                <blockquote className="text-sm italic text-power-amber bg-power-orange/5 border-l-2 border-power-orange pl-3 py-2 mb-3">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              )}

              <p className="text-sm text-zinc-300 leading-relaxed flex-1">
                {item.summary}
              </p>

              <div className="mt-5 pt-4 border-t border-zinc-800 flex items-center justify-between text-xs">
                <span className="font-semibold text-zinc-200">
                  {item.label}
                </span>
                <span className="text-zinc-500">{item.source}</span>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>

      {/* Transparent Disclaimer Note */}
      <FadeIn delay={0.2} className="text-center mt-6">
        <p className="text-xs text-zinc-500">
          Ratings and feedback themes reflect publicly available listings. Tap{" "}
          <a
            href={GYM_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-power-amber hover:text-power-orange underline underline-offset-2"
          >
            Read All on Google
          </a>{" "}
          to view every individual Google Maps review live.
        </p>
      </FadeIn>
    </section>
  );
}
