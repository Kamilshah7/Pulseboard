"use client";

import React from "react";
import { motion } from "framer-motion";
import { Users, Activity, Target, ShieldCheck, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";
import { PowderNumber } from "@/components/ui/powder-number";
import { Segment } from "@/lib/data-mock";

export function SegmentGrid({ segments }: { segments: Segment[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {segments.map((segment, i) => (
        <motion.div
          key={segment.id}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ 
            duration: 0.5, 
            delay: i * 0.1,
            ease: [0.16, 1, 0.3, 1] 
          }}
          className="group relative bg-surface-2 border border-stroke-muted hover:border-stroke-strong transition-all duration-500 rounded-xl overflow-hidden p-6"
        >
          {/* Status Badge */}
          <div className="absolute top-4 right-4 flex items-center gap-1.5 px-2 py-1 rounded-full bg-surface-3 border border-stroke-muted">
            <div className={cn(
              "w-1.5 h-1.5 rounded-full animate-pulse",
              segment.status === "Active" ? "bg-accent-growth" : 
              segment.status === "Warning" ? "bg-accent-danger" : "bg-text-tertiary"
            )} />
            <span className="text-[10px] font-mono font-bold tracking-tight text-text-secondary uppercase">
              {segment.status}
            </span>
          </div>

          <div className="mb-6">
            <h3 className="text-lg font-heading font-semibold text-white mb-1 group-hover:text-accent-primary transition-colors">
              {segment.name}
            </h3>
            <p className="text-sm text-text-secondary leading-relaxed line-clamp-2">
              {segment.description}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-text-tertiary">
                <Users size={12} />
                <span className="text-[10px] uppercase tracking-wider font-bold">Users</span>
              </div>
              <div className="flex items-baseline gap-1">
                <PowderNumber 
                  value={segment.userCount} 
                  className="text-xl font-heading font-semibold text-white"
                />
                <span className="text-[10px] text-text-tertiary font-mono">Total</span>
              </div>
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-text-tertiary">
                <ShieldCheck size={12} />
                <span className="text-[10px] uppercase tracking-wider font-bold">Health Score</span>
              </div>
              <div className="flex items-baseline gap-1">
                <PowderNumber 
                  value={segment.healthScore} 
                  suffix="%"
                  className={cn(
                    "text-xl font-heading font-semibold",
                    segment.healthScore > 80 ? "text-accent-growth" : 
                    segment.healthScore > 50 ? "text-accent-warning" : "text-accent-danger"
                  )}
                />
              </div>
            </div>
          </div>

          {/* Activity Mini Chart */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-[9px] uppercase tracking-widest font-bold text-text-tertiary">
              <span>7D Behavioral Activity</span>
              <Activity size={10} />
            </div>
            <div className="flex items-end gap-1 h-12">
              {segment.activity.map((val, idx) => (
                <motion.div
                  key={idx}
                  initial={{ height: 0 }}
                  whileInView={{ height: `${val}%` }}
                  transition={{ duration: 1, delay: i * 0.1 + idx * 0.05 }}
                  className={cn(
                    "flex-1 rounded-t-sm transition-colors duration-300",
                    segment.trend === "growth" ? "bg-accent-growth/40 group-hover:bg-accent-growth/60" :
                    segment.trend === "decline" ? "bg-accent-danger/40 group-hover:bg-accent-danger/60" :
                    "bg-stroke-strong group-hover:bg-white/20"
                  )}
                />
              ))}
            </div>
          </div>

          {/* Hover Action Overlay */}
          <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-accent-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        </motion.div>
      ))}
      
      {/* Create New Segment Placeholder */}
      <motion.button
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center p-8 rounded-xl border border-dashed border-stroke-muted hover:border-accent-primary/50 hover:bg-surface-3/50 transition-all group"
      >
        <div className="w-12 h-12 rounded-full bg-surface-3 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
          <Target className="text-text-tertiary group-hover:text-accent-primary" size={24} />
        </div>
        <span className="text-sm font-semibold text-text-secondary group-hover:text-white transition-colors">Create Custom Cohort</span>
      </motion.button>
    </div>
  );
}
