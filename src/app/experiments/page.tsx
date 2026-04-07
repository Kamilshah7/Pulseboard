"use client";

import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";
import { CrucibleGauge } from "@/components/experiments/crucible-gauge";
import { FlaskConical, Beaker, CheckCircle2, AlertTriangle, ArrowRight } from "lucide-react";
import { PowderNumber } from "@/components/ui/powder-number";
import { motion } from "framer-motion";

export default function ExperimentsPage() {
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
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col md:flex-row md:items-end justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-accent-amber">
                  <FlaskConical size={16} />
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Hypothesis Lab</span>
                </div>
                <h1 className="text-3xl font-heading font-bold text-white tracking-tight">Experiment Crucible</h1>
                <p className="text-text-secondary text-sm max-w-xl">
                  Measure statistical significance and conversion lift across product variants with Bayesian precision.
                </p>
              </div>
              
              <div className="flex items-center gap-2">
                <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-2 border border-stroke-muted text-[10px] font-bold text-white uppercase tracking-tighter">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-amber animate-pulse"></span>
                  4 Active Trials
                </span>
                <button className="px-4 py-2 rounded-md bg-accent-growth text-black font-bold text-xs hover:scale-105 transition-all">
                  Launch Experiment
                </button>
              </div>
            </motion.div>

            {/* Main Experiment View */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left Column: Variant Duel */}
              <div className="lg:col-span-2 space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Variant A (Control) */}
                  <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="p-6 rounded-md bg-surface-1 border border-stroke-muted space-y-6 relative overflow-hidden group hover:border-stroke-strong transition-all"
                  >
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded bg-surface-2 flex items-center justify-center text-[10px] font-bold text-text-secondary border border-stroke-muted">A</div>
                        <span className="text-xs font-bold text-white uppercase tracking-widest">Control</span>
                      </div>
                      <CheckCircle2 size={16} className="text-accent-growth opacity-50" />
                    </div>
                    <div>
                      <PowderNumber 
                        value={12.4} 
                        suffix="%" 
                        className="text-2xl font-heading font-bold text-white" 
                      />
                      <p className="text-[10px] text-text-secondary uppercase font-bold tracking-tighter">Conv. Rate</p>
                    </div>
                    <div className="p-3 rounded border border-stroke-muted/50 bg-surface-2/30">
                      <p className="text-[10px] text-text-secondary font-medium italic">"Current checkout flow with multi-step progress bar."</p>
                    </div>
                  </motion.div>

                  {/* Variant B (Test) */}
                  <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="p-6 rounded-md bg-surface-1 border border-accent-amber/20 space-y-6 relative overflow-hidden group hover:border-accent-amber/40 transition-all"
                  >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-accent-amber/5 blur-[40px] pointer-events-none"></div>
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded bg-accent-amber/10 flex items-center justify-center text-[10px] font-bold text-accent-amber border border-accent-amber/20">B</div>
                        <span className="text-xs font-bold text-white uppercase tracking-widest">Variant B</span>
                      </div>
                      <Beaker size={16} className="text-accent-amber" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <PowderNumber 
                          value={14.8} 
                          suffix="%" 
                          className="text-2xl font-heading font-bold text-white" 
                        />
                        <span className="text-xs font-mono text-accent-growth">+19.3% lift</span>
                      </div>
                      <p className="text-[10px] text-text-secondary uppercase font-bold tracking-tighter">Conv. Rate</p>
                    </div>
                    <div className="p-3 rounded border border-accent-amber/20 bg-accent-amber/5">
                      <p className="text-[10px] text-accent-amber/80 font-medium italic">"Simplified one-page checkout with Apple Pay primary."</p>
                    </div>
                  </motion.div>
                </div>


                {/* Conversion Funnel Comparison */}
                <div className="p-8 rounded-md bg-surface-1 border border-stroke-muted space-y-8 glass">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-text-secondary">Funnel Drop-off Comparison</h3>
                  <div className="space-y-6">
                    {[
                      { step: "View Product", control: 100, variant: 100 },
                      { step: "Add to Cart", control: 42, variant: 48 },
                      { step: "Initiate Checkout", control: 21, variant: 32 },
                      { step: "Purchase", control: 12.4, variant: 14.8 }
                    ].map((row, i) => (
                      <div key={i} className="space-y-2">
                        <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-tighter">
                          <span className="text-white">{row.step}</span>
                          <span className="text-text-secondary">Delta: {((row.variant - row.control) / row.control * 100).toFixed(1)}%</span>
                        </div>
                        <div className="flex gap-2 h-1.5">
                          <div className="h-full bg-stroke-muted rounded-full relative overflow-hidden flex-1">
                            <div className="h-full bg-white opacity-40" style={{ width: `${row.control}%` }}></div>
                          </div>
                          <div className="h-full bg-stroke-muted rounded-full relative overflow-hidden flex-1">
                            <div className="h-full bg-accent-amber" style={{ width: `${row.variant}%` }}></div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Gauges & Status */}
              <div className="space-y-8">
                <CrucibleGauge 
                  value={98} 
                  status="success" 
                  label="Highly Significant" 
                  subLabel="Variant B is the clear winner with 99.8% probability of outperforming Control." 
                />

                <div className="p-6 rounded-md bg-surface-2 border border-stroke-muted space-y-4">
                  <div className="flex items-center gap-2 text-accent-amber">
                    <AlertTriangle size={14} />
                    <span className="text-[10px] font-bold uppercase tracking-widest">Observation</span>
                  </div>
                  <p className="text-[11px] text-text-secondary leading-relaxed">
                    Statistical power has reached **94.2%**. We recommend letting the experiment run for another **48 hours** to account for weekend variance.
                  </p>
                  <button className="flex items-center gap-2 text-[10px] font-bold text-white hover:text-accent-amber transition-colors">
                    Detailed Analytics <ArrowRight size={12} />
                  </button>
                </div>

                <div className="space-y-4">
                  <h4 className="text-[10px] uppercase font-bold tracking-widest text-text-secondary">Active Segment Breakdown</h4>
                  <div className="space-y-2">
                    {["Desktop Users", "Mobile Web", "iOS App", "Tablet"].map(s => (
                      <div key={s} className="flex items-center justify-between p-3 rounded border border-stroke-muted text-[11px] font-medium text-text-secondary bg-surface-1/50">
                        <span>{s}</span>
                        <span className="text-white font-mono">{(10 + (s.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) % 50) / 10).toFixed(1)}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}
