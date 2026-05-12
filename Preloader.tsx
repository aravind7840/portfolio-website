import { AnimatePresence, motion } from "framer-motion";

type PreloaderProps = {
  loading: boolean;
};

export default function Preloader({ loading }: PreloaderProps) {
  return (
    <AnimatePresence>
      {loading ? (
        <motion.div
          className="fixed inset-0 z-[100] grid place-items-center bg-[#030712] text-white"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45 }}
        >
          <div className="relative flex h-28 w-28 items-center justify-center">
            <motion.div
              className="absolute inset-0 rounded-full border border-cyan-300/30"
              animate={{ rotate: 360 }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
              className="absolute inset-3 rounded-full border-t-2 border-cyan-300"
              animate={{ rotate: -360 }}
              transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }}
            />
            <span className="text-sm font-semibold tracking-[0.3em] text-cyan-200">RA</span>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}