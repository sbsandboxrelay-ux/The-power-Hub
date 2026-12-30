import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Dumbbell, Menu, X, MessageCircle } from "lucide-react";
import { GYM_INFO, WHATSAPP_MESSAGES, openWhatsApp } from "../data/config";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Health & Fitness", path: "/health" },
  { name: "Booking", path: "/booking" },
  { name: "Contact Us", path: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `text-sm font-semibold transition-colors px-3 py-2 rounded-lg ${
      isActive
        ? "text-power-amber bg-white/5"
        : "text-zinc-300 hover:text-white hover:bg-white/5"
    }`;

  return (
    <header className="sticky top-0 z-50 bg-charcoal-950/95 backdrop-blur-md border-b border-zinc-800/90">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="flex items-center gap-2.5 group"
        >
          <span className="w-9 h-9 rounded-lg bg-power-orange flex items-center justify-center text-charcoal-950 shadow-amberGlow group-hover:bg-power-amber transition-colors">
            <Dumbbell className="w-5 h-5" />
          </span>
          <div className="leading-tight">
            <span className="block text-base font-bold tracking-wide text-white">
              {GYM_INFO.shortName}
            </span>
            <span className="block text-[11px] uppercase tracking-wider text-power-amber">
              Gym &amp; Fitness
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
          {navLinks.map((item) => (
            <NavLink key={item.path} to={item.path} className={linkClass}>
              {item.name}
            </NavLink>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <button
            onClick={() => openWhatsApp(WHATSAPP_MESSAGES.trial)}
            className="inline-flex items-center gap-2 bg-power-orange hover:bg-power-orangeDark text-white text-sm font-bold px-4 py-2 rounded-lg transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            Join Now
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-2 rounded-lg text-zinc-200 hover:bg-zinc-800 transition-colors"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="md:hidden overflow-hidden bg-charcoal-900 border-t border-zinc-800"
            aria-label="Mobile navigation"
          >
            <div className="px-4 py-4 flex flex-col gap-1">
              {navLinks.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-lg text-sm font-semibold transition-colors ${
                      isActive
                        ? "bg-power-orange/15 text-power-amber border border-power-orange/30"
                        : "text-zinc-200 hover:bg-zinc-800"
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              ))}
              <button
                onClick={() => {
                  setMenuOpen(false);
                  openWhatsApp(WHATSAPP_MESSAGES.trial);
                }}
                className="mt-2 w-full inline-flex items-center justify-center gap-2 bg-power-orange hover:bg-power-orangeDark text-white text-sm font-bold px-4 py-3 rounded-lg transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Join Now on WhatsApp
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
