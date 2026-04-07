"use client";

import React, { useEffect, useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface PowderNumberProps {
  value: number | string;
  prefix?: string;
  suffix?: string;
  className?: string;
  duration?: number;
  delay?: number;
}

/**
 * PowderNumber: A premium numeric animation component.
 * Instead of a simple count-up, characters "fly-in" from a powdery cloud.
 */
export function PowderNumber({ 
  value, 
  prefix = "", 
  suffix = "", 
  className = "",
  duration = 0.8,
  delay = 0
}: PowderNumberProps) {
  // Convert value to string and split into characters
  const strValue = typeof value === "number" ? value.toLocaleString() : value;
  const characters = useMemo(() => {
    return (prefix + strValue + suffix).split("");
  }, [prefix, strValue, suffix]);

  // Unique ID for the filter
  const filterId = React.useId().replace(/:/g, "");

  return (
    <div className={`relative inline-flex items-baseline ${className}`}>
      {/* SVG Filter: Convergent Powder */}
      <svg className="absolute w-0 h-0 invisible">
        <defs>
          <filter id={filterId} x="-50%" y="-50%" width="200%" height="200%">
            <feTurbulence 
              type="fractalNoise" 
              baseFrequency="0.6" 
              numOctaves="3" 
              result="noise" 
            >
              <animate 
                attributeName="baseFrequency" 
                values="0.6;0.2;0.6" 
                dur="3s" 
                repeatCount="indefinite" 
              />
            </feTurbulence>
            <feDisplacementMap 
              in="SourceGraphic" 
              in2="noise" 
              scale="20" 
              result="displace"
            >
              <animate 
                attributeName="scale" 
                values="20;0" 
                dur={`${duration}s`} 
                begin={`${delay}s`}
                fill="freeze"
                calcMode="spline"
                keySplines="0.16, 1, 0.3, 1"
              />
            </feDisplacementMap>
            <feGaussianBlur in="displace" stdDeviation="2">
              <animate 
                attributeName="stdDeviation" 
                values="2;0" 
                dur={`${duration}s`} 
                begin={`${delay}s`}
                fill="freeze"
                calcMode="spline"
                keySplines="0.16, 1, 0.3, 1"
              />
            </feGaussianBlur>
          </filter>
        </defs>
      </svg>

      <div className="flex tabular-nums">
        {characters.map((char, i) => (
          <motion.span
            key={`${char}-${i}`}
            initial={{ 
              opacity: 0, 
              y: -12, 
              scale: 1.4,
              filter: `url(#${filterId})` 
            }}
            whileInView={{ 
              opacity: 1, 
              y: 0, 
              scale: 1,
              filter: "blur(0px)" // Resolve the filter once in place
            }}
            viewport={{ once: true }}
            transition={{
              duration: duration,
              delay: delay + i * 0.04,
              ease: [0.16, 1, 0.3, 1]
            }}
            style={{ 
              display: "inline-block", 
              willChange: "transform, opacity, filter",
              filter: i < characters.length ? `url(#${filterId})` : "none" 
            }}
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        ))}
      </div>
    </div>
  );
}

