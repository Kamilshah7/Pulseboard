"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowDownRight, Minus } from "lucide-react";
import { cn } from "@/lib/utils";
import { PowderNumber } from "@/components/ui/powder-number";

interface MetricProps {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  trend: number;
  status: "growth" | "neutral" | "danger";
}

export function MetricStrip({ metrics }: { metrics: MetricProps[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {metrics.map((metric, i) => (
        <motion.div
          key={metric.label}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ 
            duration: 0.8, 
            delay: i * 0.1,
            ease: [0.16, 1, 0.3, 1] 
          }}
          className="p-5 rounded-md bg-surface-2 border border-stroke-muted hover:border-stroke-strong transition-all group relative overflow-hidden"
        >
          {/* Subtle Glow */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-accent-growth/5 blur-[64px] group-hover:bg-accent-growth/10 transition-all pointer-events-none"></div>
          
          <div className="flex justify-between items-start mb-3">
            <span className="text-[10px] uppercase tracking-widest text-text-secondary font-bold">
              {metric.label}
            </span>
            <div className={cn(
              "flex items-center gap-1 text-xs font-mono",
              metric.trend > 0 ? "text-accent-growth" : metric.trend < 0 ? "text-accent-danger" : "text-text-secondary"
            )}>
              {metric.trend > 0 ? <ArrowUpRight size={14} /> : metric.trend < 0 ? <ArrowDownRight size={14} /> : <Minus size={14} />}
              {Math.abs(metric.trend)}%
            </div>
          </div>
          
          <div className="flex items-baseline gap-2">
            <PowderNumber 
              value={metric.value} 
              prefix={metric.prefix}
              suffix={metric.suffix}
              className="text-3xl font-heading font-semibold text-white tracking-tight"
            />
          </div>

          <div className="mt-4 flex gap-1 items-end h-8">
            {[...Array(20)].map((_, j) => {
              // Deterministic random-looking values based on j and metric.label
              // Sum of char codes + index j as a simple seed
              const seed = metric.label.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) + j;
              const height = 30 + ((seed * 17) % 70); 
              const isActive = (seed * 11) % 10 > 6;
              
              return (
                <div 
                  key={j} 
                  className={cn(
                    "w-1 rounded-full",
                    isActive ? "bg-accent-growth/40" : "bg-stroke-muted"
                  )} 
                  style={{ height: `${height}%` }}
                ></div>
              );
            })}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
