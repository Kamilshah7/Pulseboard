"use client";

import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";
import { MetricStrip } from "@/components/dashboard/metric-strip";
import { EventStream } from "@/components/dashboard/event-stream";
import { MOCK_METRICS, MOCK_EVENTS } from "@/lib/data-mock";
import { motion } from "framer-motion";
import { Zap, Target, TrendingUp } from "lucide-react";

export default function Home() {
  return (
    <div className="flex h-screen bg-background overflow-hidden font-sans">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Topbar />
        <main className="flex-1 overflow-y-auto overflow-x-hidden p-8 scroll-smooth">
          <div className="max-w-7xl mx-auto space-y-10 pb-20">
            
            {/* Header Section */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col md:flex-row md:items-end justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-accent-growth">
                  <Zap size={16} fill="currentColor" />
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em]">System Online</span>
                </div>
                <h1 className="text-3xl font-heading font-bold text-white tracking-tight">Pulse Hub</h1>
                <p className="text-text-secondary text-sm max-w-xl">
                  Real-time activation signals and growth metrics across your core segments.
                </p>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="w-8 h-8 rounded-full bg-surface-2 border-2 border-surface-0 flex items-center justify-center text-[10px] font-bold text-text-secondary">
                      {String.fromCharCode(64 + i)}
                    </div>
                  ))}
                </div>
                <button className="px-4 py-2 rounded-md bg-surface-2 border border-stroke-muted text-xs font-semibold text-white hover:bg-stroke-muted transition-colors">
                  Share Dashboard
                </button>
              </div>
            </motion.div>

            {/* Metrics Section */}
            <MetricStrip metrics={MOCK_METRICS as any} />

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
              {/* Event Stream (2/3 width) */}
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-2 space-y-6"
              >
                <EventStream events={MOCK_EVENTS} />
                
                {/* Secondary Feature Card */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="p-8 rounded-md bg-surface-1 border border-stroke-muted relative overflow-hidden group"
                >
                  <div className="absolute top-0 right-0 w-64 h-64 bg-accent-growth/5 blur-[100px] pointer-events-none group-hover:bg-accent-growth/10 transition-all"></div>
                  <div className="relative z-10 flex flex-col md:flex-row gap-8 items-center">
                    <div className="p-4 rounded-xl bg-accent-growth/10 border border-accent-growth/20">
                      <Target className="w-12 h-12 text-accent-growth" />
                    </div>
                    <div className="space-y-2 flex-1 text-center md:text-left">
                      <h3 className="text-xl font-heading font-semibold text-white">Unlock Segment Details</h3>
                      <p className="text-text-secondary text-sm">
                        Deep dive into high-value cohorts and understand individual user behavior with sub-millisecond precision.
                      </p>
                    </div>
                    <button className="px-5 py-2.5 rounded-md bg-accent-growth text-black font-bold text-sm hover:scale-105 active:scale-95 transition-all w-full md:w-auto">
                      Explore Segments
                    </button>
                  </div>
                </motion.div>
              </motion.div>

              {/* Sidebar Features (1/3 width) */}
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-8"
              >
                {/* Activation Goal */}
                <div className="p-6 rounded-md bg-surface-2 border border-stroke-muted space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-text-secondary">Q2 Activation Goal</span>
                    <span className="text-xs font-bold text-accent-growth">72%</span>
                  </div>
                  <div className="h-2 w-full bg-surface-1 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: "72%" }}
                      viewport={{ once: true }}
                      transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
                      className="h-full bg-accent-growth"
                    />
                  </div>
                  <p className="text-[11px] text-text-secondary text-center">
                    Target: 80% activation across all high-intent leads.
                  </p>
                </div>

                {/* Top Segments List */}
                <div className="space-y-4">
                  <h4 className="text-[10px] uppercase font-bold tracking-widest text-text-secondary flex items-center gap-2">
                    <TrendingUp size={14} className="text-accent-growth" />
                    Top Segments
                  </h4>
                  <div className="space-y-3">
                    {[
                      { name: "Enterprise-SaaS", cap: "$1.2M", health: "98%" },
                      { name: "FinTech-Startup", cap: "$480k", health: "92%" },
                      { name: "E-commerce-Pro", cap: "$240k", health: "84%" }
                    ].map((segment, i) => (
                      <motion.div 
                        key={segment.name} 
                        initial={{ opacity: 0, x: 10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 + 0.5 }}
                        className="p-3 rounded-md border border-stroke-muted hover:border-stroke-strong flex items-center justify-between group cursor-pointer transition-colors bg-surface-1/50"
                      >
                        <div>
                          <p className="text-sm font-semibold text-white group-hover:text-accent-growth transition-colors">{segment.name}</p>
                          <p className="text-[10px] text-text-secondary mt-0.5">MCap: {segment.cap}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-xs font-bold text-white">{segment.health}</p>
                          <p className="text-[10px] text-text-secondary mt-0.5 uppercase tracking-tighter">Health</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}
