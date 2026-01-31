import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, ShieldAlert, Power, Lock, Chrome, Settings2, Smartphone, AlertTriangle } from "lucide-react";
import { PhoneFrame } from "@/components/PhoneFrame";
import { PinPad } from "@/components/PinPad";
import { BlockedOverlay } from "@/components/BlockedOverlay";
import { useCreateLog } from "@/hooks/use-logs";
import { useSettings } from "@/hooks/use-settings";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

export default function Home() {
  const [serviceActive, setServiceActive] = useState(false);
  const [showPinPad, setShowPinPad] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [attemptCount, setAttemptCount] = useState(0);
  
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  
  const createLog = useCreateLog();
  const { data: settings } = useSettings();

  // Reset blocked state after 3 seconds
  useEffect(() => {
    if (blocked) {
      const timer = setTimeout(() => setBlocked(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [blocked]);

  const handleSimulateAttempt = () => {
    if (!serviceActive) {
      toast({
        title: "Service Inactive",
        description: "Enable the service first to test blocking.",
        variant: "destructive",
      });
      return;
    }

    setBlocked(true);
    setAttemptCount(prev => prev + 1);
    
    // Log the attempt
    createLog.mutate({ packageName: "com.android.chrome" });

    // Show toast for blocking
    toast({
      title: "🚫 Incognito Blocked",
      description: "Guardian closed the incognito tab.",
      className: "bg-red-600 text-white border-none",
    });

    // Check if we hit the limit
    if (settings && attemptCount + 1 >= settings.maxAttempts) {
      setTimeout(() => {
        toast({
          title: "⚠️ Parent Notified",
          description: `Limit of ${settings.maxAttempts} attempts reached.`,
          className: "bg-orange-500 text-white border-none",
        });
      }, 1000);
    }
  };

  return (
    <div className="bg-[#121212] min-h-screen">
      <PhoneFrame>
        {/* Header Section */}
        <div className="px-6 pt-4 pb-8">
          <div className="flex items-center gap-3 mb-1">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/20">
              <ShieldCheck className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-display font-bold text-zinc-900">Incognito Guardian</h1>
              <p className="text-xs text-zinc-500 font-medium">Device Protected</p>
            </div>
          </div>
        </div>

        {/* Main Status Card */}
        <div className="px-6 mb-8">
          <motion.div 
            animate={{
              backgroundColor: serviceActive ? "rgb(220, 252, 231)" : "rgb(254, 226, 226)",
              borderColor: serviceActive ? "rgb(134, 239, 172)" : "rgb(252, 165, 165)",
            }}
            className="rounded-3xl p-6 border-2 relative overflow-hidden transition-colors duration-500"
          >
            <div className="relative z-10 flex flex-col items-center text-center">
              <motion.div 
                animate={{ rotate: serviceActive ? 0 : 180 }}
                className={cn(
                  "w-20 h-20 rounded-full flex items-center justify-center mb-4 transition-colors duration-500",
                  serviceActive ? "bg-green-500 text-white" : "bg-red-500 text-white"
                )}
              >
                {serviceActive ? <ShieldCheck className="w-10 h-10" /> : <Power className="w-10 h-10" />}
              </motion.div>
              
              <h2 className={cn("text-2xl font-display font-bold mb-1 transition-colors", serviceActive ? "text-green-800" : "text-red-800")}>
                {serviceActive ? "Service Active" : "Service Inactive"}
              </h2>
              <p className={cn("text-sm font-medium opacity-80 mb-6", serviceActive ? "text-green-700" : "text-red-700")}>
                {serviceActive ? "Monitoring browsers for incognito mode" : "Tap enable to start protection"}
              </p>

              <button
                onClick={() => setServiceActive(!serviceActive)}
                className={cn(
                  "px-8 py-3 rounded-full font-bold text-sm shadow-md active:scale-95 transition-all",
                  serviceActive 
                    ? "bg-white text-green-700 hover:bg-green-50" 
                    : "bg-red-600 text-white hover:bg-red-700 shadow-red-500/25"
                )}
              >
                {serviceActive ? "Disable Service" : "Enable Service"}
              </button>
            </div>
          </motion.div>
        </div>

        {/* Actions Grid */}
        <div className="px-6 grid grid-cols-2 gap-4">
          <button
            onClick={() => setShowPinPad(true)}
            className="bg-white p-5 rounded-3xl border border-zinc-100 shadow-sm hover:shadow-md active:scale-95 transition-all flex flex-col items-center gap-3 text-center"
          >
            <div className="w-12 h-12 bg-zinc-50 rounded-2xl flex items-center justify-center text-zinc-900">
              <Settings2 className="w-6 h-6" />
            </div>
            <span className="font-display font-bold text-zinc-800 text-sm">Parent<br/>Settings</span>
          </button>

          <button
            onClick={handleSimulateAttempt}
            className="bg-zinc-900 p-5 rounded-3xl shadow-lg shadow-zinc-900/10 hover:shadow-xl active:scale-95 transition-all flex flex-col items-center gap-3 text-center group"
          >
            <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-white group-hover:bg-white/20 transition-colors">
              <Chrome className="w-6 h-6" />
            </div>
            <span className="font-display font-bold text-white text-sm">Test<br/>Blocking</span>
          </button>
        </div>

        {/* Info Card */}
        <div className="px-6 mt-6">
          <div className="bg-blue-50 p-4 rounded-2xl border border-blue-100 flex gap-3">
            <Smartphone className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
            <p className="text-xs text-blue-800 leading-relaxed font-medium">
              This is a prototype simulation. On a real Android device, this app uses Accessibility Services to detect incognito tabs.
            </p>
          </div>
        </div>

        {/* Overlays */}
        <AnimatePresence>
          {showPinPad && (
            <PinPad
              correctPin={settings?.adminPin || "1234"}
              onSuccess={() => {
                setShowPinPad(false);
                setLocation("/settings");
              }}
              onCancel={() => setShowPinPad(false)}
            />
          )}
          {blocked && (
            <BlockedOverlay onDismiss={() => setBlocked(false)} />
          )}
        </AnimatePresence>
      </PhoneFrame>
    </div>
  );
}
