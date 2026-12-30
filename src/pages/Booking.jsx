import { useState } from "react";
import { MessageCircle, CheckCircle2, AlertCircle } from "lucide-react";
import PageWrapper from "../components/PageWrapper";
import FadeIn from "../components/FadeIn";
import { GYM_INFO, openWhatsApp } from "../data/config";

const goals = [
  "Weight Loss",
  "Muscle Gain",
  "General Fitness",
  "Stamina & Cardio",
  "Strength & Toning",
];

const timeSlots = ["Morning", "Evening"];

export default function Booking() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [goal, setGoal] = useState("Weight Loss");
  const [slot, setSlot] = useState("Morning");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Simple beginner-friendly validation
    const cleanName = name.trim();
    const cleanPhone = phone.trim().replace(/\s+/g, "");

    if (!cleanName) {
      setError("Please enter your full name.");
      setSubmitted(false);
      return;
    }

    if (!/^\d{10,12}$/.test(cleanPhone.replace(/^\+/, ""))) {
      setError("Please enter a valid 10-digit phone number.");
      setSubmitted(false);
      return;
    }

    setError("");
    setSubmitted(true);

    const message = [
      `Hi! I want to book a trial / membership inquiry at ${GYM_INFO.name}.`,
      "",
      `Name: ${cleanName}`,
      `Phone: ${cleanPhone}`,
      `Fitness Goal: ${goal}`,
      `Preferred Time Slot: ${slot}`,
      "",
      "Please share the available plans and next steps!",
    ].join("\n");

    openWhatsApp(message);
  };

  return (
    <PageWrapper>
      {/* Page Header */}
      <section className="bg-charcoal-900 border-b border-zinc-800 py-14 sm:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-power-amber mb-2">
            Membership &amp; Trial Inquiry
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold text-white mb-4">
            Book Your Trial Session
          </h1>
          <p className="text-base text-zinc-300 leading-relaxed">
            Fill in your basic details below and click the button to send your
            inquiry directly to our team on WhatsApp — no account or payment
            needed online.
          </p>
        </div>
      </section>

      {/* Booking Form */}
      <section className="max-w-2xl mx-auto px-4 sm:px-6 py-16">
        <FadeIn>
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-2xl bg-charcoal-900 border border-zinc-800 p-6 sm:p-9 space-y-6 shadow-xl"
          >
            {/* Name */}
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-bold text-zinc-200 mb-2"
              >
                Full Name
              </label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="w-full rounded-lg bg-charcoal-950 border border-zinc-700 focus:border-power-orange focus:outline-none px-4 py-3 text-sm text-white placeholder-zinc-500 transition-colors"
              />
            </div>

            {/* Phone */}
            <div>
              <label
                htmlFor="phone"
                className="block text-sm font-bold text-zinc-200 mb-2"
              >
                Phone Number
              </label>
              <input
                id="phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. 9876543210"
                className="w-full rounded-lg bg-charcoal-950 border border-zinc-700 focus:border-power-orange focus:outline-none px-4 py-3 text-sm text-white placeholder-zinc-500 transition-colors"
              />
            </div>

            {/* Fitness Goal Dropdown */}
            <div>
              <label
                htmlFor="goal"
                className="block text-sm font-bold text-zinc-200 mb-2"
              >
                Fitness Goal
              </label>
              <select
                id="goal"
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                className="w-full rounded-lg bg-charcoal-950 border border-zinc-700 focus:border-power-orange focus:outline-none px-4 py-3 text-sm text-white transition-colors"
              >
                {goals.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            {/* Preferred Time Slot */}
            <div>
              <span className="block text-sm font-bold text-zinc-200 mb-2">
                Preferred Time Slot
              </span>
              <div className="grid grid-cols-2 gap-3">
                {timeSlots.map((item) => {
                  const selected = slot === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setSlot(item)}
                      className={`py-3 px-4 rounded-lg text-sm font-bold border transition-colors ${
                        selected
                          ? "bg-power-orange/20 border-power-orange text-power-amber"
                          : "bg-charcoal-950 border-zinc-700 text-zinc-300 hover:border-zinc-500"
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Inline Validation Error */}
            {error && (
              <div className="flex items-center gap-2 text-sm text-red-400 bg-red-500/10 border border-red-500/30 rounded-lg px-4 py-3">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Confirmation Notice */}
            {submitted && !error && (
              <div className="flex items-center gap-2 text-sm text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 rounded-lg px-4 py-3">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>
                  Opening WhatsApp with your details! Simply press Send in the
                  WhatsApp chat.
                </span>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-base px-6 py-3.5 rounded-lg shadow-lg transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              Book via WhatsApp
            </button>

            <p className="text-xs text-center text-zinc-400">
              Prefer calling directly?{" "}
              <a
                href={GYM_INFO.phoneHref}
                className="text-power-amber font-bold hover:text-power-orange transition-colors"
              >
                {GYM_INFO.phoneDisplay}
              </a>{" "}
              (Phone &amp; WhatsApp)
            </p>
            <p className="text-xs text-center text-zinc-500">
              Your details are only used to pre-fill your WhatsApp message and
              are not stored on any server.
            </p>
          </form>
        </FadeIn>
      </section>
    </PageWrapper>
  );
}
