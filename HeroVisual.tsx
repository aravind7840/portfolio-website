import { motion } from "framer-motion";

export default function HeroVisual() {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      <motion.div
        className="absolute inset-0 bg-[radial-gradient(circle_at_60%_30%,rgba(14,165,233,0.15),transparent_30%),radial-gradient(circle_at_30%_70%,rgba(168,85,247,0.1),transparent_30%),linear-gradient(to_br,rgba(3,7,18,0.9),rgba(3,7,18,0.6))]"
        animate={{ opacity: [0.9, 1, 0.9] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03]" />
      <motion.div
        className="absolute right-[-5%] top-[-5%] h-[60rem] w-[60rem] rounded-full border border-cyan-500/10"
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute right-[5%] top-[15%] h-[40rem] w-[40rem] rounded-full border border-indigo-500/10"
        animate={{ rotate: -360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-transparent to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#030712] via-transparent to-[#030712]/50" />
      <motion.div
        className="absolute right-[6%] top-[22%] hidden h-[28rem] w-[28rem] md:block"
        initial={{ opacity: 0, x: 80 }}
        animate={{ opacity: 1, x: 0, y: [0, -16, 0] }}
        transition={{ opacity: { duration: 1 }, x: { duration: 1 }, y: { duration: 6, repeat: Infinity, ease: "easeInOut" } }}
      >
        <div className="absolute inset-12 rounded-[2rem] border border-cyan-300/20 bg-white/[0.04] backdrop-blur-md shadow-[0_0_80px_rgba(34,211,238,0.2)]" />
        <div className="absolute left-24 top-24 h-52 w-64 rounded-2xl border border-white/10 bg-slate-950/70 p-5 font-mono text-xs text-cyan-100 shadow-2xl shadow-cyan-950/60">
          <p className="text-fuchsia-300">const developer = &#123;</p>
          <p className="ml-4">name: "Renu",</p>
          <p className="ml-4">stack: ["React", "Python"],</p>
          <p className="ml-4">status: "Available"</p>
          <p className="text-fuchsia-300">&#125;;</p>
        </div>
        <div className="absolute bottom-20 right-14 h-40 w-56 rounded-2xl border border-white/10 bg-slate-950/60 p-4 shadow-2xl shadow-violet-950/50">
          <div className="mb-4 h-2 w-24 rounded-full bg-cyan-300/70" />
          <div className="space-y-3">
            <div className="h-2 rounded-full bg-white/15" />
            <div className="h-2 w-4/5 rounded-full bg-white/15" />
            <div className="h-2 w-3/5 rounded-full bg-white/15" />
          </div>
        </div>
      </motion.div>
    </div>
  );
}