import { Dumbbell, HeartPulse, Users, CheckCircle2, MessageCircle } from "lucide-react";
import PageWrapper from "../components/PageWrapper";
import FadeIn from "../components/FadeIn";
import { GYM_INFO, WHATSAPP_MESSAGES, openWhatsApp } from "../data/config";
import { IMAGES } from "../data/images";

const facilities = [
  {
    icon: Dumbbell,
    title: "Strength Training Floor",
    image: IMAGES.heroMain,
    aspect: "aspect-[3/4]",
    description:
      "Equipped with weight benches, dumbbells, cable stations, and racks so you can safely build strength and lean muscle at your own pace.",
    message:
      "Hi! I would like to know more about the Strength Training Floor at The Power Hub Gym.",
  },
  {
    icon: HeartPulse,
    title: "Cardio / Treadmill Zone",
    image: IMAGES.cardioZone,
    aspect: "aspect-[3/4]",
    description:
      "Dedicated treadmills and stationary cycling setup designed for warm-ups, endurance training, heart health, and steady fat loss.",
    message:
      "Hi! I would like to know more about the Cardio & Treadmill Zone at The Power Hub Gym.",
  },
  {
    icon: Users,
    title: "Functional / Group Workout Studio",
    image: IMAGES.groupStudio,
    aspect: "aspect-[4/3]",
    description:
      "Energetic guided group classes, core sessions, and mobility warm-ups that keep workouts fun, consistent, and motivating.",
    message:
      "Hi! I would like to know more about the Functional & Group Workout Studio at The Power Hub Gym.",
  },
];

const welcomingPoints = [
  "Friendly, respectful atmosphere for both men and women",
  "Clear beginner orientation so you never feel lost on day one",
  "Supportive coaching on proper exercise form and safety",
  "Encouraging community where regulars motivate newcomers",
];

export default function About() {
  return (
    <PageWrapper>
      {/* Page Header */}
      <section className="bg-charcoal-900 border-b border-zinc-800 py-14 sm:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-power-amber mb-2">
            About Us
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold text-white mb-4">
            Our Story &amp; Mission
          </h1>
          <p className="text-base text-zinc-300 leading-relaxed">
            Built for the people of {GYM_INFO.shortLocation}, {GYM_INFO.name} is more
            than a place with weights — it is a supportive space to build
            strength, confidence, and lifelong healthy habits.
          </p>
        </div>
      </section>

      {/* Story + Welcoming Environment */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 grid lg:grid-cols-12 gap-10 items-center">
        <FadeIn className="lg:col-span-6 space-y-5">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            A Gym Built for Both Beginners and Regulars
          </h2>
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
            Walking into a gym for the first time can feel intimidating. Our
            mission at The Power Hub Gym and Fitness Centre is to replace that
            hesitation with clear guidance, honest encouragement, and practical
            routines that fit real life.
          </p>
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
            Whether your goal is weight loss, building muscle, improving
            stamina, or simply staying active after work or college, our
            trainers and members make every session focused and enjoyable.
          </p>

          <ul className="space-y-3 pt-2">
            {welcomingPoints.map((point) => (
              <li key={point} className="flex items-start gap-3 text-sm text-zinc-200">
                <CheckCircle2 className="w-5 h-5 text-power-orange shrink-0 mt-0.5" />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="pt-3">
            <button
              onClick={() => openWhatsApp(WHATSAPP_MESSAGES.general)}
              className="inline-flex items-center gap-2 bg-power-orange hover:bg-power-orangeDark text-white font-bold text-sm px-6 py-3 rounded-lg transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Know More on WhatsApp
            </button>
          </div>
        </FadeIn>

        <FadeIn delay={0.12} className="lg:col-span-6 grid grid-cols-2 gap-4">
          <div className="rounded-xl overflow-hidden border border-zinc-800 bg-charcoal-900">
            <img
              src={IMAGES.guidanceSession}
              alt="Trainer guiding members during an orientation session"
              className="w-full aspect-[3/4] object-cover object-center"
            />
          </div>
          <div className="rounded-xl overflow-hidden border border-zinc-800 bg-charcoal-900 mt-6">
            <img
              src={IMAGES.membersMirror}
              alt="Smiling members training together at The Power Hub Gym"
              className="w-full aspect-[3/4] object-cover object-center"
            />
          </div>
        </FadeIn>
      </section>

      <div className="led-line max-w-6xl mx-auto" />

      {/* Facility Cards */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <FadeIn className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-bold uppercase tracking-widest text-power-amber mb-2">
            Our Facilities
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            Dedicated Zones for Complete Fitness
          </h2>
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-6 items-start">
          {facilities.map((facility, index) => {
            const Icon = facility.icon;
            return (
              <FadeIn key={facility.title} delay={index * 0.1}>
                <div className="rounded-xl overflow-hidden bg-charcoal-900 border border-zinc-800 hover:border-power-orange/50 transition-all duration-300 hover:-translate-y-1 flex flex-col h-full">
                  <div className={`${facility.aspect} overflow-hidden bg-charcoal-950`}>
                    <img
                      src={facility.image}
                      alt={facility.title}
                      loading="lazy"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-2.5 mb-3">
                      <span className="w-9 h-9 rounded-lg bg-power-orange/15 border border-power-orange/30 flex items-center justify-center text-power-amber shrink-0">
                        <Icon className="w-4 h-4" />
                      </span>
                      <h3 className="text-lg font-bold text-white">
                        {facility.title}
                      </h3>
                    </div>
                    <p className="text-sm text-zinc-400 leading-relaxed mb-5 flex-1">
                      {facility.description}
                    </p>
                    <button
                      onClick={() => openWhatsApp(facility.message)}
                      className="w-full inline-flex items-center justify-center gap-2 bg-charcoal-800 hover:bg-power-orange text-white font-bold text-sm px-4 py-2.5 rounded-lg border border-zinc-700 hover:border-power-orange transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Know More
                    </button>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </section>
    </PageWrapper>
  );
}
