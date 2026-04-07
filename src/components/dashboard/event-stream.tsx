"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Zap, 
  TrendingUp, 
  FlaskConical, 
  LogOut, 
  Clock,
  ChevronRight
} from "lucide-react";
import { cn } from "@/lib/utils";
import { PulseEvent } from "@/lib/data-mock";

interface EventStreamProps {
  events: PulseEvent[];
}

const ICON_MAP = {
  activation: { icon: Zap, color: "text-accent-growth", bg: "bg-accent-growth/10" },
  expansion: { icon: TrendingUp, color: "text-accent-growth", bg: "bg-accent-growth/10" },
  experiment: { icon: FlaskConical, color: "text-accent-amber", bg: "bg-accent-amber/10" },
  churn: { icon: LogOut, color: "text-accent-danger", bg: "bg-accent-danger/10" },
};

export function EventStream({ events }: EventStreamProps) {
  return (
    <div className="bg-surface-1/50 rounded-md border border-stroke-muted overflow-hidden">
      <div className="p-4 border-b border-stroke-muted flex items-center justify-between glass">
        <h3 className="text-xs font-bold uppercase tracking-widest text-text-secondary flex items-center gap-2">
          <Clock size={14} className="text-accent-growth" />
          Live Pulse Stream
        </h3>
        <button className="text-[10px] font-semibold text-accent-growth hover:underline uppercase tracking-tighter">
          View Logs
        </button>
      </div>
      
      <div className="divide-y divide-stroke-muted">
        <AnimatePresence initial={false}>
          {events.map((event, i) => {
            const config = ICON_MAP[event.type];
            return (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                className="p-4 flex items-center gap-4 hover:bg-surface-2 transition-colors group cursor-pointer"
              >
                <div className={cn("w-10 h-10 rounded-md flex items-center justify-center shrink-0", config.bg)}>
                  <config.icon className={cn("w-5 h-5", config.color)} />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-0.5">
                    <p className="text-sm font-semibold text-white truncate">
                      {event.user}
                      <span className="ml-2 px-1.5 py-0.5 rounded text-[10px] bg-surface-2 text-text-secondary border border-stroke-muted font-medium">
                        {event.segment}
                      </span>
                    </p>
                    <span className="text-[10px] font-mono text-text-secondary whitespace-nowrap">
                      {event.timestamp}
                    </span>
                  </div>
                  <p className="text-xs text-text-secondary font-medium">
                    {event.type.charAt(0).toUpperCase() + event.type.slice(1)}: 
                    <span className="text-white ml-1 font-mono">{event.value}</span>
                  </p>
                </div>
                
                <ChevronRight size={14} className="text-stroke-muted group-hover:text-white transition-colors" />
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
