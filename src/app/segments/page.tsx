"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";
import { SegmentGrid } from "@/components/segments/segment-grid";
import { MOCK_SEGMENTS } from "@/lib/data-mock";
import { cn } from "@/lib/utils";
import { Filter, Download, Plus, Search, PieChart, Users, Gauge } from "lucide-react";

export default function SegmentsPage() {
  return (
    <div className="flex h-screen bg-surface-1 text-white overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar />
        
        <main className="flex-1 overflow-y-auto p-4 md:p-8 space-y-10 custom-scrollbar">
          {/* Header Section */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <h1 className="text-3xl font-heading font-bold tracking-tight mb-2">
                Segment X-Ray
              </h1>
              <p className="text-text-secondary text-sm max-w-xl leading-relaxed">
                Analyze behavioral cohorts and automated user segments. Detect churn risk and activation patterns with granular precision.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-2"
            >
              <button className="flex items-center gap-2 px-3 py-2 rounded-md bg-surface-2 border border-stroke-muted text-xs font-semibold hover:border-stroke-strong transition-all">
                <Filter size={14} />
                <span>Filters</span>
              </button>
              <button className="flex items-center gap-2 px-3 py-2 rounded-md bg-surface-2 border border-stroke-muted text-xs font-semibold hover:border-stroke-strong transition-all">
                <Download size={14} />
                <span>Export</span>
              </button>
              <button className="flex items-center gap-2 px-4 py-2 rounded-md bg-accent-primary text-black text-xs font-bold hover:bg-accent-primary/90 transition-all shadow-lg shadow-accent-primary/10">
                <Plus size={16} />
                <span>New Segment</span>
              </button>
            </motion.div>
          </div>

          {/* Quick Stats Strip */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { label: "Active Segments", value: "24", icon: PieChart, color: "text-accent-primary" },
              { label: "Segmented Users", value: "14.2k", icon: Users, color: "text-accent-growth" },
              { label: "Avg. Health", value: "82.4%", icon: Gauge, color: "text-accent-primary" },
              { label: "High Risk", value: "3", icon: Users, color: "text-accent-danger" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                className="p-4 rounded-xl bg-surface-2 border border-stroke-muted flex items-center justify-between group hover:border-stroke-strong transition-all"
              >
                <div>
                  <p className="text-[10px] uppercase tracking-widest font-bold text-text-tertiary mb-1">{stat.label}</p>
                  <p className="text-xl font-heading font-bold text-white">{stat.value}</p>
                </div>
                <div className={cn("p-2 rounded-lg bg-surface-3 transition-transform group-hover:scale-110", stat.color)}>
                  <stat.icon size={20} />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Search/Filter Bar */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="flex items-center gap-4 px-4 py-3 rounded-lg bg-surface-2 border border-stroke-muted focus-within:border-accent-primary/50 transition-all"
          >
            <Search size={18} className="text-text-tertiary" />
            <input 
              type="text" 
              placeholder="Search segments by name, metadata, or activity..."
              className="flex-1 bg-transparent border-none outline-none text-sm text-white placeholder:text-text-tertiary"
            />
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono text-text-tertiary">CMD+K</span>
            </div>
          </motion.div>

          {/* Main Content: Segment Grid */}
          <SegmentGrid segments={MOCK_SEGMENTS} />

          {/* Footer Context */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="pt-8 border-t border-stroke-muted flex flex-col md:flex-row justify-between items-center gap-4 text-text-tertiary text-[10px] uppercase font-bold tracking-[0.2em]"
          >
            <div className="flex items-center gap-4">
              <span>SYSTEM STATUS: OPERATIONAL</span>
              <span className="w-1 h-1 rounded-full bg-accent-growth" />
              <span>SYNC: REAL-TIME</span>
            </div>
            <div className="flex items-center gap-6">
              <span className="cursor-pointer hover:text-white transition-colors underline-offset-4 hover:underline">API Documentation</span>
              <span className="cursor-pointer hover:text-white transition-colors underline-offset-4 hover:underline">Support Protocol</span>
            </div>
          </motion.div>
        </main>
      </div>
      
      {/* Background Atmosphere */}
      <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent-primary/5 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[30%] h-[30%] bg-pulse-purple/5 blur-[120px] rounded-full animate-pulse-slow" />
      </div>
    </div>
  );
}
