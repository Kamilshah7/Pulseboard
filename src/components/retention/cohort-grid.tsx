"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { ChevronRight, Info, Filter, Download } from "lucide-react";

interface CohortRow {
  date: string;
  size: number;
  data: number[]; // percentages 0-100
}

const MOCK_COHORTS: CohortRow[] = [
  { date: "Oct 2025", size: 1240, data: [100, 84, 72, 65, 58, 52, 48, 45, 42, 40, 38, 37] },
  { date: "Nov 2025", size: 1420, data: [100, 82, 70, 62, 55, 50, 46, 42, 39, 37, 35] },
  { date: "Dec 2025", size: 980, data: [100, 88, 78, 70, 64, 58, 54, 50, 47, 45] },
  { date: "Jan 2026", size: 2100, data: [100, 85, 74, 66, 60, 54, 51, 48, 45] },
  { date: "Feb 2026", size: 2450, data: [100, 81, 70, 62, 54, 48, 44, 41] },
  { date: "Mar 2026", size: 3100, data: [100, 86, 75, 68, 60, 54, 50] },
  { date: "Apr 2026", size: 1800, data: [100, 89, 78, 71, 64] },
];

export function CohortGrid() {
  const [selectedCell, setSelectedCell] = useState<{ row: number; col: number } | null>(null);

  const getIntensity = (val: number) => {
    if (val >= 90) return "bg-accent-growth/90 text-black";
    if (val >= 75) return "bg-accent-growth/70 text-black";
    if (val >= 60) return "bg-accent-growth/50 text-white";
    if (val >= 45) return "bg-accent-growth/30 text-white";
    if (val >= 30) return "bg-accent-growth/15 text-text-secondary";
    return "bg-surface-2 text-text-secondary";
  };

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 rounded-md bg-surface-1 border border-stroke-muted glass">
        <div className="flex items-center gap-4">
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">Measure</span>
            <button className="text-sm font-semibold text-white flex items-center gap-2 mt-1">
              User Retention % <ChevronRight size={14} className="rotate-90" />
            </button>
          </div>
          <div className="h-8 w-[1px] bg-stroke-muted mx-2"></div>
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">Segment</span>
            <button className="text-sm font-semibold text-white flex items-center gap-2 mt-1">
              All Paid Users <ChevronRight size={14} className="rotate-90" />
            </button>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <button className="p-2 rounded-md hover:bg-surface-2 text-text-secondary hover:text-white transition-all">
            <Filter size={18} />
          </button>
          <button className="p-2 rounded-md hover:bg-surface-2 text-text-secondary hover:text-white transition-all">
            <Download size={18} />
          </button>
        </div>
      </div>

      {/* Grid Container */}
      <div className="rounded-md border border-stroke-muted bg-surface-1/50 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-stroke-muted bg-surface-2/30">
                <th className="px-4 py-3 text-left text-[10px] font-bold text-text-secondary uppercase tracking-widest border-r border-stroke-muted min-w-[120px]">Cohort</th>
                <th className="px-4 py-3 text-left text-[10px] font-bold text-text-secondary uppercase tracking-widest border-r border-stroke-muted min-w-[80px]">Size</th>
                {[...Array(12)].map((_, i) => (
                  <th key={i} className="px-2 py-3 text-center text-[10px] font-bold text-text-secondary uppercase tracking-tighter min-w-[50px]">
                    Mo {i}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {MOCK_COHORTS.map((row, rowIndex) => (
                <tr key={row.date} className="border-b border-stroke-muted/50 hover:bg-surface-2/20 transition-colors">
                  <td className="px-4 py-3 text-xs font-semibold text-white border-r border-stroke-muted">{row.date}</td>
                  <td className="px-4 py-3 text-xs font-mono text-text-secondary border-r border-stroke-muted">{row.size.toLocaleString()}</td>
                  {row.data.map((val, colIndex) => (
                    <td 
                      key={colIndex} 
                      className="p-1"
                      onMouseEnter={() => setSelectedCell({ row: rowIndex, col: colIndex })}
                      onMouseLeave={() => setSelectedCell(null)}
                    >
                      <motion.div 
                        whileHover={{ scale: 1.05 }}
                        className={cn(
                          "h-8 flex items-center justify-center rounded-sm text-[10px] font-bold transition-all cursor-pointer relative",
                          getIntensity(val),
                          selectedCell?.row === rowIndex && selectedCell?.col === colIndex && "ring-1 ring-white"
                        )}
                      >
                        {val}%
                      </motion.div>
                    </td>
                  ))}
                  {[...Array(12 - row.data.length)].map((_, i) => (
                    <td key={i} className="p-1">
                      <div className="h-8 bg-surface-2/5 rounded-sm"></div>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Insights Footer */}
      <div className="p-4 rounded-md bg-accent-growth/5 border border-accent-growth/10 flex items-start gap-3">
        <Info className="text-accent-growth shrink-0 mt-0.5" size={16} />
        <div>
          <p className="text-xs font-semibold text-white">Insight: Improving Retention Trajectory</p>
          <p className="text-[11px] text-text-secondary mt-1">
            The **Jan 2026** cohort shows a **4.2% higher** 3-month retention compared to the previous quarter. This correlates with the rollout of the automated onboarding flows.
          </p>
        </div>
      </div>
    </div>
  );
}
