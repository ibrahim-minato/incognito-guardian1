import { useState } from "react";
import { Link } from "wouter";
import { ChevronLeft, Trash2, Save, Clock, AlertCircle } from "lucide-react";
import { PhoneFrame } from "@/components/PhoneFrame";
import { useSettings, useUpdateSettings } from "@/hooks/use-settings";
import { useLogs, useClearLogs } from "@/hooks/use-logs";
import { format } from "date-fns";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

export default function Settings() {
  const { data: settings } = useSettings();
  const { data: logs } = useLogs();
  const updateSettings = useUpdateSettings();
  const clearLogs = useClearLogs();
  const { toast } = useToast();

  const [attempts, setAttempts] = useState(settings?.maxAttempts || 3);

  const handleSave = () => {
    updateSettings.mutate({ maxAttempts: attempts }, {
      onSuccess: () => {
        toast({
          title: "Settings Saved",
          description: "Security preferences updated successfully.",
          className: "bg-green-600 text-white border-none"
        });
      }
    });
  };

  const handleClearLogs = () => {
    clearLogs.mutate(undefined, {
      onSuccess: () => {
        toast({
          title: "Logs Cleared",
          description: "All activity history has been removed.",
        });
      }
    });
  };

  return (
    <div className="bg-[#121212] min-h-screen">
      <PhoneFrame>
        {/* Header */}
        <div className="px-6 pt-4 pb-6 flex items-center justify-between sticky top-0 bg-slate-50/80 backdrop-blur-md z-30">
          <Link href="/" className="w-10 h-10 -ml-2 rounded-full flex items-center justify-center text-zinc-900 hover:bg-zinc-100 active:bg-zinc-200 transition-colors">
            <ChevronLeft className="w-6 h-6" />
          </Link>
          <h1 className="text-lg font-display font-bold text-zinc-900">Parent Settings</h1>
          <div className="w-8" /> {/* Spacer for balance */}
        </div>

        <div className="px-6 pb-20 space-y-8">
          
          {/* Sensitivity Settings */}
          <section>
            <h2 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-4 px-1">Security Level</h2>
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-zinc-100">
              <div className="flex justify-between items-center mb-4">
                <span className="font-bold text-zinc-800">Max Attempts</span>
                <span className="text-2xl font-display font-bold text-blue-600">{attempts}</span>
              </div>
              
              <input
                type="range"
                min="1"
                max="10"
                value={attempts}
                onChange={(e) => setAttempts(Number(e.target.value))}
                className="w-full h-2 bg-zinc-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
              <div className="flex justify-between text-xs text-zinc-400 mt-2 font-medium">
                <span>Strict (1)</span>
                <span>Lenient (10)</span>
              </div>
              
              <p className="text-xs text-zinc-500 mt-6 leading-relaxed bg-zinc-50 p-3 rounded-xl">
                <AlertCircle className="w-3 h-3 inline mr-1 -mt-0.5" />
                Parents will be notified if detection count exceeds this limit.
              </p>
            </div>

            <button
              onClick={handleSave}
              className="w-full mt-4 bg-blue-600 text-white py-4 rounded-2xl font-bold text-sm shadow-lg shadow-blue-600/20 hover:bg-blue-700 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
            >
              <Save className="w-4 h-4" />
              Save Changes
            </button>
          </section>

          {/* Activity Logs */}
          <section>
            <div className="flex items-center justify-between mb-4 px-1">
              <h2 className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Activity Log</h2>
              <button 
                onClick={handleClearLogs}
                className="text-xs font-medium text-red-500 hover:text-red-600 flex items-center gap-1 px-2 py-1 hover:bg-red-50 rounded-lg transition-colors"
              >
                <Trash2 className="w-3 h-3" /> Clear
              </button>
            </div>
            
            <div className="bg-white rounded-3xl shadow-sm border border-zinc-100 overflow-hidden min-h-[200px]">
              {logs && logs.length > 0 ? (
                <div className="divide-y divide-zinc-50">
                  {logs.map((log) => (
                    <div key={log.id} className="p-4 flex items-center gap-4 hover:bg-zinc-50 transition-colors">
                      <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center shrink-0 text-red-600">
                        <AlertCircle className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-zinc-800 text-sm truncate">Incognito Blocked</h4>
                        <p className="text-xs text-zinc-500 truncate">{log.packageName}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] font-medium text-zinc-400 bg-zinc-50 px-2 py-1 rounded-md border border-zinc-100">
                          {format(new Date(log.timestamp), 'HH:mm')}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="h-[200px] flex flex-col items-center justify-center text-zinc-400">
                  <Clock className="w-8 h-8 mb-2 opacity-50" />
                  <p className="text-sm font-medium">No activity recorded</p>
                </div>
              )}
            </div>
          </section>
        </div>
      </PhoneFrame>
    </div>
  );
}
