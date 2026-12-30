import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Dumbbell,
  Users,
  HeartPulse,
  Clock,
  ArrowRight,
  MessageCircle,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import PageWrapper from "../components/PageWrapper";
import FadeIn from "../components/FadeIn";
import GoogleReviews from "../components/GoogleReviews";
import { GYM_INFO, WHATSAPP_MESSAGES, openWhatsApp } from "../data/config";
import { IMAGES, GALLERY_PORTRAIT, GALLERY_LANDSCAPE } from "../data/images";

const highlights = [
  {
    icon: Dumbbell,
    title: "Modern Equipment",
    description:
      "Well-maintained strength benches, free weights, cables, and racks for full-body training.",
  },
  {
    icon: Users,
    title: "Personal Guidance",
    description:
      "Friendly trainer support and structured routines tailored for beginners and regulars.",
  },
  {
    icon: HeartPulse,
    title: "Cardio & Strength Zone",
    description:
      "Dedicated treadmills, cycling bike, and open mat floor for fat loss and conditioning.",
  },
  {
    icon: Clock,
    title: "Flexible Timings",
    description:
      "Convenient morning and evening slots designed to fit students and working schedules.",
  },
];

export default function Home() {
  return (
    <PageWrapper>
      {/* ===================== HERO SECTION ===================== */}
      <section className="relative overflow-hidden bg-charcoal-950">
        {/* Full-width background gym interior photo */}
        <div className="absolute inset-0">
          <img
            src={IMAGES.heroMain}
            alt="The Power Hub Gym and Fitness Centre interior"
            className="w-full h-full object-cover object-center opacity-45"
          />
          {/* Dark charcoal + subtle warm amber gradient overlay for crisp text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal-950 via-charcoal-950/85 to-charcoal-950/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-transparent to-charcoal-950/60" />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-28 lg:py-32 grid lg:grid-cols-12 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-power-amber bg-power-orange/15 border border-power-orange/35 px-3.5 py-1.5 rounded-full mb-5">
              <Sparkles className="w-3.5 h-3.5" />
              {GYM_INFO.shortLocation}
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight mb-5">
              Build Real Strength at{" "}
              <span className="text-power-orange">The Power Hub</span>
            </h1>

            <p className="text-base sm:text-lg text-zinc-300 leading-relaxed max-w-xl mb-8">
              A focused, supportive gym and fitness centre where beginners feel
              welcome and dedicated members achieve lasting results through
              strength training, cardio, and guided workouts.
            </p>

            <div className="flex flex-wrap gap-3.5">
              <Link
                to="/booking"
                className="inline-flex items-center gap-2 bg-power-orange hover:bg-power-orangeDark text-white font-bold text-sm sm:text-base px-6 py-3.5 rounded-lg shadow-amberGlow transition-colors"
              >
                Book a Trial
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href="#gallery"
                className="inline-flex items-center gap-2 bg-charcoal-800/90 hover:bg-charcoal-700 text-white border border-zinc-600 font-bold text-sm sm:text-base px-6 py-3.5 rounded-lg transition-colors"
              >
                Explore Programs
              </a>
            </div>
          </motion.div>

          {/* Featured Interior Card (shows the full vertical framing clearly on desktop) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
            className="hidden lg:block lg:col-span-5"
          >
            <div className="rounded-2xl overflow-hidden border border-power-orange/35 shadow-amberGlow bg-charcoal-900">
              <img
                src={IMAGES.heroMain}
                alt="Inside The Power Hub Gym and Fitness Centre"
                className="w-full aspect-[3/4] object-cover object-center"
              />
            </div>
          </motion.div>
        </div>

        <div className="led-line relative" />
      </section>

      {/* ===================== HIGHLIGHTS STRIP ===================== */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <FadeIn className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-bold uppercase tracking-widest text-power-amber mb-2">
            Why Train With Us
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            Everything You Need for Consistent Progress
          </h2>
        </FadeIn>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item, index) => {
            const Icon = item.icon;
            return (
              <FadeIn key={item.title} delay={index * 0.08}>
                <div className="h-full rounded-xl bg-charcoal-900 border border-zinc-800 hover:border-power-orange/50 p-6 transition-all duration-300 hover:-translate-y-1">
                  <div className="w-11 h-11 rounded-lg bg-power-orange/15 border border-power-orange/30 flex items-center justify-center text-power-amber mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </section>

      {/* ===================== REAL TRANSFORMATION SHOWCASE ===================== */}
      <section className="bg-charcoal-900/70 border-y border-zinc-800/80 py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <FadeIn className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-power-amber bg-power-orange/10 border border-power-orange/30 px-3 py-1 rounded-full mb-3">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Real Member Result
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-white mb-3">
              Real Transformation Journey
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              Dedicated effort, proper workout guidance, and steady consistency
              at The Power Hub Gym bring visible, confidence-building results.
            </p>
          </FadeIn>

          {/* Side-by-side Before & After Photos */}
          <div className="grid sm:grid-cols-2 gap-6 sm:gap-8 max-w-3xl mx-auto">
            {/* Before Photo */}
            <FadeIn delay={0.05}>
              <div className="rounded-2xl overflow-hidden bg-charcoal-950 border border-zinc-700 hover:border-zinc-500 transition-colors">
                <div className="relative aspect-[3/4] overflow-hidden bg-charcoal-900">
                  <img
                    src={IMAGES.transformationBefore}
                    alt="Female member before starting her fitness journey"
                    className="w-full h-full object-cover object-top"
                  />
                  <span className="absolute top-4 left-4 bg-charcoal-950/85 border border-zinc-500 text-zinc-100 text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full">
                    Before
                  </span>
                </div>
                <div className="p-4 text-center border-t border-zinc-800">
                  <p className="text-sm font-bold text-zinc-200">
                    Starting Point
                  </p>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    Taking the first brave step toward better health.
                  </p>
                </div>
              </div>
            </FadeIn>

            {/* After Photo */}
            <FadeIn delay={0.15}>
              <div className="rounded-2xl overflow-hidden bg-charcoal-950 border-2 border-power-orange/70 shadow-amberGlow">
                <div className="relative aspect-[3/4] overflow-hidden bg-charcoal-900">
                  <img
                    src={IMAGES.transformationAfter}
                    alt="Female member after her fitness transformation at The Power Hub Gym"
                    className="w-full h-full object-cover object-top"
                  />
                  <span className="absolute top-4 left-4 bg-power-orange text-white text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full shadow">
                    After
                  </span>
                </div>
                <div className="p-4 text-center border-t border-power-orange/30 bg-power-orange/5">
                  <p className="text-sm font-bold text-power-amber">
                    Consistent Progress
                  </p>
                  <p className="text-xs text-zinc-300 mt-0.5">
                    Stronger, fitter, and more confident through regular training.
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>

          <FadeIn delay={0.2} className="text-center mt-10">
            <button
              onClick={() => openWhatsApp(WHATSAPP_MESSAGES.transformation)}
              className="inline-flex items-center gap-2 bg-power-orange hover:bg-power-orangeDark text-white font-bold text-sm sm:text-base px-7 py-3.5 rounded-lg shadow-amberGlow transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              Start Your Journey
            </button>
          </FadeIn>
        </div>
      </section>

      {/* ===================== GOOGLE REVIEWS SECTION ===================== */}
      <GoogleReviews />

      <div className="led-line max-w-6xl mx-auto" />

      {/* ===================== GYM GALLERY PREVIEW ===================== */}
      <section id="gallery" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <FadeIn className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-power-amber mb-2">
              Inside The Power Hub
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Training Zones &amp; Gym Gallery
            </h2>
          </div>
          <button
            onClick={() => openWhatsApp(WHATSAPP_MESSAGES.programs)}
            className="inline-flex items-center gap-2 self-start sm:self-auto text-sm font-bold text-power-amber hover:text-power-orange transition-colors"
          >
            Get Details on WhatsApp
            <ArrowRight className="w-4 h-4" />
          </button>
        </FadeIn>

        {/* Portrait Photos Row (3:4 natural aspect ratio) */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
          {GALLERY_PORTRAIT.map((photo, index) => (
            <FadeIn key={photo.title} delay={index * 0.08}>
              <div className="group h-full rounded-xl overflow-hidden bg-charcoal-900 border border-zinc-800 hover:border-power-orange/50 transition-all duration-300 hover:-translate-y-1">
                <div className="aspect-[3/4] overflow-hidden bg-charcoal-950">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-base font-bold text-white mb-1">
                    {photo.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-400">
                    {photo.caption}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Landscape Photos Row (4:3 natural aspect ratio) */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_LANDSCAPE.map((photo, index) => (
            <FadeIn key={photo.title} delay={index * 0.08}>
              <div className="group h-full rounded-xl overflow-hidden bg-charcoal-900 border border-zinc-800 hover:border-power-orange/50 transition-all duration-300 hover:-translate-y-1">
                <div className="aspect-[4/3] overflow-hidden bg-charcoal-950">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-base font-bold text-white mb-1">
                    {photo.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-400">
                    {photo.caption}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Bottom Call-to-Action Banner */}
        <FadeIn className="mt-14">
          <div className="rounded-2xl bg-gradient-to-r from-charcoal-900 via-charcoal-800 to-charcoal-900 border border-power-orange/35 p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                Ready to experience The Power Hub in person?
              </h3>
              <p className="text-sm sm:text-base text-zinc-300">
                Drop by Sarishapara, Chandannagar or message us directly for
                membership fees and batch timings.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                onClick={() => openWhatsApp(WHATSAPP_MESSAGES.trial)}
                className="inline-flex items-center gap-2 bg-power-orange hover:bg-power-orangeDark text-white font-bold text-sm px-5 py-3 rounded-lg transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Book Now
              </button>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-charcoal-950 hover:bg-charcoal-700 border border-zinc-600 text-white font-bold text-sm px-5 py-3 rounded-lg transition-colors"
              >
                View Location
              </Link>
            </div>
          </div>
        </FadeIn>
      </section>
    </PageWrapper>
  );
}
