"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  UserPlus, 
  CheckCircle, 
  Layout, 
  Users, 
  AlertTriangle, 
  Zap, 
  FlaskConical, 
  Clock, 
  Key, 
  BarChart3,
  Terminal
} from "lucide-react";
import { cn } from "@/lib/utils";
import { MOCK_USER_LIFECYCLE } from "@/lib/data-mock";

const iconMap = {
  UserPlus,
  CheckCircle,
  Layout,
  Users,
  AlertTriangle,
  Zap,
  FlaskConical,
  Clock,
  Key,
  BarChart3,
};

export function UserTimeline() {
  return (
    <div className="space-y-0 relative">
      {/* Vertical Line */}
      <div className="absolute left-[21px] top-4 bottom-4 w-[1px] bg-stroke-muted z-0" />

      {MOCK_USER_LIFECYCLE.map((item, index) => {
        const Icon = iconMap[item.icon as keyof typeof iconMap] || Terminal;
        
        return (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
            className="group relative flex gap-6 pb-10 last:pb-0"
          >
            {/* Timeline Dot/Icon */}
            <div className={cn(
              "relative z-10 w-11 h-11 rounded-full border bg-surface-1 flex items-center justify-center transition-colors duration-300",
              item.category === "lifecycle" && "border-white/20 text-white",
              item.category === "activation" && "border-accent-growth/40 text-accent-growth",
              item.category === "warning" && "border-orange-500/40 text-orange-400",
              item.category === "revenue" && "border-accent-growth text-accent-growth bg-accent-growth/5",
              item.category === "churn_risk" && "border-red-500/40 text-red-400",
              "group-hover:border-white group-hover:bg-surface-2"
            )}>
              <Icon size={18} />
            </div>

            {/* Content Card */}
            <div className="flex-1 pt-1">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-semibold text-white tracking-tight group-hover:text-accent-growth transition-colors">
                  {item.event}
                </span>
                <span className="text-[10px] font-bold text-text-secondary uppercase tracking-widest tabular-nums">
                  {item.date}
                </span>
              </div>
              
              <div className="bg-surface-2/30 border border-stroke-muted rounded-md p-3 backdrop-blur-sm group-hover:bg-surface-2/50 transition-colors">
                <div className="flex items-start gap-4">
                  <div className="flex-1 space-y-2">
                    <div className="grid grid-cols-2 gap-4">
                      {Object.entries(item.meta).map(([key, value]) => (
                        <div key={key}>
                          <p className="text-[9px] font-bold text-text-secondary uppercase tracking-widest mb-0.5">{key.replace('_', ' ')}</p>
                          <p className="text-xs font-mono text-white/80">{String(value)}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex flex-col items-end gap-2">
                    <span className={cn(
                      "text-[9px] font-bold px-1.5 py-0.5 rounded border uppercase tracking-wider",
                      item.category === "activation" && "bg-accent-growth/10 border-accent-growth/20 text-accent-growth",
                      item.category === "warning" && "bg-orange-500/10 border-orange-500/20 text-orange-400",
                      item.category === "revenue" && "bg-accent-growth border-accent-growth/40 text-black font-black",
                      item.category === "lifecycle" && "bg-white/5 border-white/10 text-white/60",
                      item.category === "churn_risk" && "bg-red-500/10 border-red-500/20 text-red-400"
                    )}>
                      {item.category}
                    </span>
                  </div>
                </div>
              </div>

              {/* Forensic Details (Hidden by default, shown on hover?) */}
              <motion.div 
                initial={{ height: 0, opacity: 0 }}
                whileHover={{ height: 'auto', opacity: 1 }}
                className="overflow-hidden mt-2"
              >
                <div className="p-2 bg-black/40 rounded border border-white/5 font-mono text-[10px] text-accent-growth/70">
                  <span className="text-white/40">trace_id:</span> pb_tr_{String(item.id)}_{Math.abs(item.event.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)).toString(36)} <br/>
                  <span className="text-white/40">lat:</span> {(40.7128 + (Number(item.id) % 100) / 100).toFixed(4)} | <span className="text-white/40">lon:</span> {(-74.006 + (Number(item.id) % 50) / 100).toFixed(4)}
                </div>
              </motion.div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
