"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GaugeProps {
  value: number; // 0-100
  label: string;
  subLabel: string;
  status: "success" | "warning" | "neutral";
}

export function CrucibleGauge({ value, label, subLabel, status }: GaugeProps) {
  const [offset, setOffset] = useState(0);
  const radius = 80;
  const circumference = 2 * Math.PI * radius;
  const targetOffset = circumference - (value / 100) * circumference;

  useEffect(() => {
    const timer = setTimeout(() => setOffset(targetOffset), 500);
    return () => clearTimeout(timer);
  }, [targetOffset]);

  const colorMap = {
    success: "text-accent-growth",
    warning: "text-accent-amber",
    neutral: "text-text-secondary",
  };

  const bgMap = {
    success: "stroke-accent-growth/10",
    warning: "stroke-accent-amber/10",
    neutral: "stroke-stroke-muted",
  };

  return (
    <div className="flex flex-col items-center justify-center p-8 rounded-md bg-surface-1 border border-stroke-muted relative overflow-hidden group">
      {/* Background Glow */}
      <div className={cn(
        "absolute inset-0 opacity-5 blur-[100px] transition-all duration-1000",
        status === "success" ? "bg-accent-growth" : "bg-accent-amber"
      )}></div>

      <div className="relative w-48 h-48 flex items-center justify-center">
        <svg className="w-full h-full -rotate-90 transform">
          {/* Background Circle */}
          <circle
            cx="96"
            cy="96"
            r={radius}
            stroke="currentColor"
            strokeWidth="8"
            fill="transparent"
            className={cn("transition-colors duration-500", bgMap[status])}
          />
          {/* Progress Circle */}
          <motion.circle
            cx="96"
            cy="96"
            r={radius}
            stroke="currentColor"
            strokeWidth="8"
            fill="transparent"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 2, ease: "easeOut" }}
            strokeLinecap="round"
            className={cn("transition-colors duration-500", colorMap[status])}
          />
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <motion.span 
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-4xl font-heading font-bold text-white tracking-tighter"
          >
            {value}%
          </motion.span>
          <span className="text-[8px] uppercase font-bold tracking-[0.2em] text-text-secondary mt-1">
            Confidence
          </span>
        </div>
      </div>

      <div className="mt-6 text-center z-10">
        <h4 className="text-sm font-semibold text-white">{label}</h4>
        <p className="text-[10px] text-text-secondary mt-1 font-medium">{subLabel}</p>
      </div>

      <div className="mt-6 w-full flex gap-1 h-1">
        {[...Array(20)].map((_, i) => (
          <div 
            key={i} 
            className={cn(
              "flex-1 rounded-full bg-stroke-muted",
              i < (value / 5) && (status === "success" ? "bg-accent-growth" : "bg-accent-amber")
            )}
          ></div>
        ))}
      </div>
    </div>
  );
}
