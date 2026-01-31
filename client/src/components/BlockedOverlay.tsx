import { motion } from "framer-motion";
import { ShieldAlert } from "lucide-react";

export function BlockedOverlay({ onDismiss }: { onDismiss: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="absolute inset-0 z-50 bg-red-600 flex flex-col items-center justify-center text-white p-8 text-center"
      onClick={onDismiss}
    >
      <motion.div
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
        className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mb-6"
      >
        <ShieldAlert className="w-12 h-12" />
      </motion.div>
      <h2 className="text-3xl font-display font-bold mb-2">BLOCKED</h2>
      <p className="text-white/80 font-medium">Incognito Mode is disabled on this device.</p>
      <div className="mt-12 text-sm opacity-60">Tap anywhere to close</div>
    </motion.div>
  );
}
