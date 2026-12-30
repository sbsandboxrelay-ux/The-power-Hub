import {
  Dumbbell,
  CalendarCheck,
  Apple,
  Moon,
  Brain,
  MessageCircle,
} from "lucide-react";
import PageWrapper from "../components/PageWrapper";
import FadeIn from "../components/FadeIn";
import { WHATSAPP_MESSAGES, openWhatsApp } from "../data/config";

const lifestylePillars = [
  {
    icon: Dumbbell,
    title: "Strength Training",
    subtitle: "For both men & women",
    tips: [
      "Builds lean muscle, protects joints, and boosts daily metabolism.",
      "Helps women tone up safely and improves long-term bone strength.",
      "Start with light weights, master good form, and increase gradually.",
    ],
  },
  {
    icon: CalendarCheck,
    title: "Consistency & Discipline",
    subtitle: "Small steps add up",
    tips: [
      "3 to 5 focused workouts per week beat occasional extreme sessions.",
      "Stick to a fixed morning or evening batch to build a solid habit.",
      "Track small wins like better stamina, improved mood, and stronger reps.",
    ],
  },
  {
    icon: Apple,
    title: "Balanced Nutrition",
    subtitle: "Fuel your workouts",
    tips: [
      "Include protein in every meal (eggs, dal, paneer, fish, chicken, or curd).",
      "Stay hydrated throughout the day, especially around workout hours.",
      "Cut back on sugary drinks and late-night junk food without starving yourself.",
    ],
  },
  {
    icon: Moon,
    title: "Recovery & Sleep",
    subtitle: "Where muscles actually grow",
    tips: [
      "Aim for 7 to 8 hours of restful sleep every night for energy and repair.",
      "Include at least one light stretching or rest day every week.",
      "Listen to your body — proper recovery prevents soreness and injury.",
    ],
  },
  {
    icon: Brain,
    title: "Mental Focus",
    subtitle: "Train the mind too",
    tips: [
      "Exercise is one of the best natural stress relievers after a busy day.",
      "Focus on your own progress instead of comparing yourself to others.",
      "Set realistic 30-day and 90-day goals to keep motivation high.",
    ],
  },
];

export default function Health() {
  return (
    <PageWrapper>
      {/* Header Section */}
      <section className="bg-charcoal-900 border-b border-zinc-800 py-14 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-power-amber mb-2">
            Health &amp; Fitness Guide
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold text-white mb-4">
            What Makes a Healthy &amp; Strong Lifestyle
          </h1>
          <p className="text-base text-zinc-300 leading-relaxed max-w-2xl mx-auto">
            Lasting fitness is not about shortcuts. Here are the five core
            pillars we encourage every member — men and women alike — to focus
            on inside and outside the gym.
          </p>
        </div>
      </section>

      {/* Five Pillars Cards */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {lifestylePillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <FadeIn key={pillar.title} delay={index * 0.08}>
                <div className="h-full rounded-xl bg-charcoal-900 border border-zinc-800 hover:border-power-orange/50 p-6 transition-all duration-300 hover:-translate-y-1 flex flex-col">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="w-11 h-11 rounded-lg bg-power-orange/15 border border-power-orange/30 flex items-center justify-center text-power-amber shrink-0">
                      <Icon className="w-5 h-5" />
                    </span>
                    <div>
                      <h2 className="text-lg font-bold text-white">
                        {pillar.title}
                      </h2>
                      <p className="text-xs text-power-amber font-semibold">
                        {pillar.subtitle}
                      </p>
                    </div>
                  </div>

                  <ul className="space-y-2.5 text-sm text-zinc-300 leading-relaxed flex-1">
                    {pillar.tips.map((tip) => (
                      <li key={tip} className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-power-orange shrink-0 mt-2" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            );
          })}

          {/* Friendly CTA Card matching the grid */}
          <FadeIn delay={0.4}>
            <div className="h-full rounded-xl bg-gradient-to-br from-power-orange/20 via-charcoal-900 to-charcoal-900 border border-power-orange/50 p-6 flex flex-col justify-between">
              <div>
                <h2 className="text-xl font-bold text-white mb-3">
                  Need Personal Guidance?
                </h2>
                <p className="text-sm text-zinc-300 leading-relaxed mb-6">
                  Every body and schedule is different. Have a question about
                  fat loss, muscle building, or where to begin as a newcomer?
                  Message our trainer directly on WhatsApp.
                </p>
              </div>
              <button
                onClick={() => openWhatsApp(WHATSAPP_MESSAGES.trainer)}
                className="w-full inline-flex items-center justify-center gap-2 bg-power-orange hover:bg-power-orangeDark text-white font-bold text-sm px-5 py-3.5 rounded-lg shadow-amberGlow transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                Ask Our Trainer on WhatsApp
              </button>
            </div>
          </FadeIn>
        </div>
      </section>
    </PageWrapper>
  );
}
