import { motion } from "framer-motion";

export default function AnimatedBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-slate-50 dark:bg-[#030712]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(34,211,238,0.20),transparent_28%),radial-gradient(circle_at_80%_20%,rgba(168,85,247,0.20),transparent_30%),radial-gradient(circle_at_50%_90%,rgba(59,130,246,0.18),transparent_32%)]" />
      <div className="absolute inset-0 opacity-[0.18] dark:opacity-[0.22] bg-[linear-gradient(rgba(14,165,233,0.25)_1px,transparent_1px),linear-gradient(90deg,rgba(14,165,233,0.25)_1px,transparent_1px)] bg-[size:72px_72px]" />
      {Array.from({ length: 22 }).map((_, index) => (
        <motion.span
          key={index}
          className="absolute h-1 w-1 rounded-full bg-cyan-300/70 shadow-[0_0_18px_rgba(34,211,238,0.95)]"
          style={{ left: `${(index * 37) % 100}%`, top: `${(index * 19) % 100}%` }}
          animate={{ y: [0, -28, 0], opacity: [0.15, 0.9, 0.15], scale: [1, 1.8, 1] }}
          transition={{ duration: 4 + (index % 5), repeat: Infinity, delay: index * 0.18, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}