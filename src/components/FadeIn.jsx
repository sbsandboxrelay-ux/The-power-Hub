import { motion } from "framer-motion";

/**
 * Simple scroll fade-in wrapper using Framer Motion.
 * Keeps animation code clean and easy to reuse across pages.
 */
export default function FadeIn({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
