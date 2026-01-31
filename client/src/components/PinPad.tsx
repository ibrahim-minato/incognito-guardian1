import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LockKeyhole, Delete } from "lucide-react";
import { cn } from "@/lib/utils";

interface PinPadProps {
  correctPin: string;
  onSuccess: () => void;
  onCancel: () => void;
}

export function PinPad({ correctPin, onSuccess, onCancel }: PinPadProps) {
  const [pin, setPin] = useState("");
  const [error, setError] = useState(false);

  useEffect(() => {
    if (pin.length === 4) {
      if (pin === correctPin) {
        onSuccess();
      } else {
        setError(true);
        setTimeout(() => {
          setPin("");
          setError(false);
        }, 400);
      }
    }
  }, [pin, correctPin, onSuccess]);

  const handlePress = (num: string) => {
    if (pin.length < 4 && !error) {
      setPin(prev => prev + num);
    }
  };

  const handleDelete = () => {
    setPin(prev => prev.slice(0, -1));
    setError(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className="absolute inset-0 bg-white/95 backdrop-blur-sm z-40 flex flex-col items-center justify-center p-6"
    >
      <div className="mb-8 flex flex-col items-center">
        <div className="w-16 h-16 bg-zinc-100 rounded-full flex items-center justify-center mb-4 text-zinc-900 shadow-sm">
          <LockKeyhole className="w-6 h-6" />
        </div>
        <h3 className="text-lg font-bold text-zinc-900 font-display">Enter Parent PIN</h3>
        <p className="text-sm text-zinc-500 mt-1">Default is 1234</p>
      </div>

      {/* Dots */}
      <div className="flex gap-4 mb-12">
        {[0, 1, 2, 3].map((i) => (
          <motion.div
            key={i}
            animate={error ? { x: [-5, 5, -5, 5, 0] } : {}}
            transition={{ duration: 0.2 }}
            className={cn(
              "w-4 h-4 rounded-full border-2 border-zinc-300 transition-all duration-200",
              pin.length > i && "bg-zinc-900 border-zinc-900",
              error && "border-red-500 bg-red-100"
            )}
          />
        ))}
      </div>

      {/* Numpad */}
      <div className="grid grid-cols-3 gap-6 w-full max-w-[280px]">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
          <button
            key={num}
            onClick={() => handlePress(num.toString())}
            className="w-16 h-16 rounded-full text-2xl font-medium text-zinc-900 hover:bg-zinc-100 active:bg-zinc-200 transition-colors flex items-center justify-center select-none"
          >
            {num}
          </button>
        ))}
        <button
          onClick={onCancel}
          className="w-16 h-16 rounded-full text-sm font-medium text-zinc-500 hover:text-zinc-900 transition-colors flex items-center justify-center"
        >
          Cancel
        </button>
        <button
          onClick={() => handlePress("0")}
          className="w-16 h-16 rounded-full text-2xl font-medium text-zinc-900 hover:bg-zinc-100 active:bg-zinc-200 transition-colors flex items-center justify-center"
        >
          0
        </button>
        <button
          onClick={handleDelete}
          className="w-16 h-16 rounded-full text-zinc-900 hover:bg-zinc-100 active:bg-zinc-200 transition-colors flex items-center justify-center"
        >
          <Delete className="w-6 h-6" />
        </button>
      </div>
    </motion.div>
  );
}
