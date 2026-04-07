"use client";

import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";
import { CohortGrid } from "@/components/retention/cohort-grid";
import { BarChart3, TrendingUp, Users } from "lucide-react";
import { PowderNumber } from "@/components/ui/powder-number";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function RetentionPage() {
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
                <div className="flex items-center gap-2 text-accent-growth">
                  <BarChart3 size={16} />
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Data Engine</span>
                </div>
                <h1 className="text-3xl font-heading font-bold text-white tracking-tight">Retention Monolith</h1>
                <p className="text-text-secondary text-sm max-w-xl">
                  Analyze long-term product-market fit through high-density cohort heatmaps and churn signals.
                </p>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-md bg-surface-2 border border-stroke-muted flex items-center gap-4">
                  <div className="flex flex-col">
                    <span className="text-[8px] font-bold text-text-secondary uppercase">Average Ret.</span>
                    <PowderNumber 
                      value={42.8} 
                      suffix="%" 
                      className="text-sm font-mono font-bold text-white" 
                    />
                  </div>
                  <div className="w-[1px] h-6 bg-stroke-muted"></div>
                  <div className="flex flex-col">
                    <span className="text-[8px] font-bold text-text-secondary uppercase">MoM Delta</span>
                    <PowderNumber 
                      value={1.4} 
                      prefix="+" 
                      suffix="%" 
                      className="text-sm font-mono font-bold text-accent-growth" 
                    />
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Retention Stats Bar */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { label: "New Users", value: 12402, icon: Users, trend: "+8.2%" },
                { label: "Churn Rate", value: 2.4, suffix: "%", icon: BarChart3, trend: "-0.5%" },
                { label: "Expansion", value: 42.1, prefix: "$", suffix: "k", icon: TrendingUp, trend: "+12.4%" },
                { label: "Avg. LTV", value: 1240, prefix: "$", icon: BarChart3, trend: "+4.1%" },
              ].map((stat, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="p-4 rounded-md bg-surface-1 border border-stroke-muted flex items-center justify-between group hover:border-stroke-strong transition-all"
                >
                  <div className="space-y-1">
                    <p className="text-[10px] uppercase font-bold text-text-secondary tracking-widest">{stat.label}</p>
                    <PowderNumber 
                      value={stat.value} 
                      prefix={stat.prefix} 
                      suffix={stat.suffix} 
                      className="text-xl font-heading font-bold text-white tracking-tight" 
                    />
                  </div>
                  <div className="text-right">
                    <stat.icon size={18} className="text-text-secondary group-hover:text-accent-growth transition-colors ml-auto mb-1" />
                    <p className={cn(
                      "text-[10px] font-mono font-bold",
                      stat.trend.startsWith("+") ? "text-accent-growth" : "text-accent-danger"
                    )}>{stat.trend}</p>
                  </div>
                </motion.div>
              ))}
            </div>


            {/* Main Heatmap */}
            <CohortGrid />

            {/* LTV Forecast (Mock) */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="p-6 rounded-md bg-surface-2 border border-stroke-muted space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-widest text-text-secondary">Predicted LTV by Segment</h3>
                <div className="space-y-4 pt-4">
                  {[
                    { name: "Enterprise", value: "85%", color: "bg-accent-growth" },
                    { name: "Growth", value: "62%", color: "bg-accent-growth/60" },
                    { name: "Individual", value: "24%", color: "bg-accent-growth/30" }
                  ].map(item => (
                    <div key={item.name} className="space-y-2">
                      <div className="flex justify-between text-[11px] font-bold">
                        <span className="text-white">{item.name}</span>
                        <span className="text-text-secondary">{item.value}</span>
                      </div>
                      <div className="h-1.5 w-full bg-surface-1 rounded-full overflow-hidden">
                        <div className={cn("h-full", item.color)} style={{ width: item.value }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="p-6 rounded-md bg-surface-2 border border-stroke-muted flex flex-col items-center justify-center text-center space-y-2">
                <BarChart3 className="text-stroke-strong w-12 h-12 mb-4" />
                <h3 className="text-sm font-bold text-white">Churn Risk Model</h3>
                <p className="text-[11px] text-text-secondary max-w-xs">
                  We've identified 12 high-value accounts with decreasing API activity in the last 72 hours.
                </p>
                <button className="mt-4 px-4 py-2 rounded-md bg-surface-1 border border-stroke-muted text-[10px] font-bold uppercase tracking-widest hover:text-white hover:border-stroke-strong transition-all">
                  Generate Risk Report
                </button>
              </div>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}

