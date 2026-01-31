import { ReactNode } from "react";
import { Battery, Wifi, Signal } from "lucide-react";
import { cn } from "@/lib/utils";

interface PhoneFrameProps {
  children: ReactNode;
  className?: string;
}

export function PhoneFrame({ children, className }: PhoneFrameProps) {
  const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <div className="flex items-center justify-center min-h-screen py-10 px-4">
      <div className={cn(
        "relative w-[360px] h-[740px] bg-white rounded-[3rem] overflow-hidden phone-shadow select-none",
        "border-[8px] border-zinc-900 ring-1 ring-zinc-800",
        className
      )}>
        {/* Status Bar */}
        <div className="absolute top-0 left-0 right-0 h-12 z-50 flex justify-between items-center px-6 pt-3 text-zinc-900 font-medium text-xs tracking-wide">
          <span>{currentTime}</span>
          <div className="flex items-center gap-1.5">
            <Signal className="w-3.5 h-3.5 fill-current" />
            <Wifi className="w-3.5 h-3.5" />
            <Battery className="w-4 h-4" />
          </div>
        </div>

        {/* Dynamic Island / Notch */}
        <div className="absolute top-3 left-1/2 -translate-x-1/2 w-28 h-7 bg-zinc-900 rounded-full z-50 pointer-events-none" />

        {/* Screen Content */}
        <div className="h-full w-full pt-12 pb-8 overflow-hidden relative bg-slate-50">
          {children}
        </div>

        {/* Home Indicator */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-zinc-900/20 rounded-full z-50" />
      </div>
    </div>
  );
}
