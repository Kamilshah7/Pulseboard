"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";
import { UserTimeline } from "@/components/users/user-timeline";
import { PowderNumber } from "@/components/ui/powder-number";
import { 
  Mail, 
  MapPin, 
  Calendar, 
  ShieldCheck, 
  ExternalLink,
  Info,
  Activity,
  CreditCard,
  Target
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function UserXRayPage() {
  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Topbar />
        
        <main className="flex-1 overflow-y-auto bg-background p-6 custom-scrollbar">
          <div className="max-w-6xl mx-auto">
            {/* Header / Profile Card */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8"
            >
              <div className="lg:col-span-2 bg-surface-1 border border-stroke-muted rounded-lg p-6 flex flex-col md:flex-row gap-8 items-start relative overflow-hidden group">
                {/* Background Decor */}
                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                  <ShieldCheck size={120} className="text-accent-growth" />
                </div>

                <div className="relative">
                  <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-accent-growth to-emerald-900 flex items-center justify-center text-black text-3xl font-black shadow-xl shadow-accent-growth/10">
                    MG
                  </div>
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-surface-1 border border-stroke-muted flex items-center justify-center text-accent-growth">
                    <ShieldCheck size={16} />
                  </div>
                </div>

                <div className="flex-1 space-y-4">
                  <div>
                    <h1 className="text-3xl font-heading font-semibold text-white tracking-tight mb-1">Marcos Ghizoni</h1>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-text-secondary">
                      <div className="flex items-center gap-1.5">
                        <Mail size={14} />
                        m.ghizoni@enterprise.io
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin size={14} />
                        São Paulo, BR
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Calendar size={14} />
                        Joined March 2024
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="bg-surface-2/50 border border-stroke-muted px-4 py-2 rounded-md">
                      <p className="text-[10px] font-bold text-text-secondary uppercase tracking-[0.1em] mb-1">Current Plan</p>
                      <p className="text-sm font-semibold text-white flex items-center gap-2">
                        Enterprise Pro 
                        <span className="w-1.5 h-1.5 rounded-full bg-accent-growth" />
                      </p>
                    </div>
                    <div className="bg-surface-2/50 border border-stroke-muted px-4 py-2 rounded-md">
                      <p className="text-[10px] font-bold text-text-secondary uppercase tracking-[0.1em] mb-1">Company</p>
                      <p className="text-sm font-semibold text-white">Ghizoni Logistics</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-2 w-full md:w-auto self-stretch justify-center">
                  <button className="bg-white text-black hover:bg-white/90 px-4 py-2 rounded-md text-sm font-bold transition-all flex items-center justify-center gap-2">
                    <ExternalLink size={14} />
                    View in CRM
                  </button>
                  <button className="bg-surface-2 hover:bg-surface-2/80 border border-stroke-muted px-4 py-2 rounded-md text-sm font-bold text-white transition-all">
                    Reset Session
                  </button>
                </div>
              </div>

              {/* Quick Health Stats */}
              <div className="grid grid-cols-2 lg:grid-cols-1 gap-4">
                {[
                  { label: "Health Score", value: 98, suffix: "/100", icon: Activity, color: "text-accent-growth" },
                  { label: "Estimated LTV", value: 42400, prefix: "$", icon: CreditCard, color: "text-white" },
                  { label: "Activation Status", value: "Elite", icon: Target, color: "text-accent-growth" },
                ].map((stat, i) => (
                  <motion.div 
                    key={stat.label} 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                    className="bg-surface-1 border border-stroke-muted rounded-lg p-4 flex items-center justify-between"
                  >
                    <div>
                      <p className="text-[10px] font-bold text-text-secondary uppercase tracking-widest leading-none mb-1.5">{stat.label}</p>
                      <PowderNumber 
                        value={stat.value} 
                        prefix={stat.prefix} 
                        suffix={stat.suffix} 
                        className={cn("text-xl font-heading font-black tracking-tight tabular-nums", stat.color)} 
                      />
                    </div>
                    <stat.icon className={cn("w-5 h-5", stat.color)} />
                  </motion.div>
                ))}
              </div>
            </motion.div>


            {/* Layout Split: Timeline vs Details */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
              {/* Timeline Section */}
              <div className="lg:col-span-2 space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-heading font-semibold text-white flex items-center gap-2">
                    Lifecycle Timeline
                    <span className="text-[10px] bg-accent-growth/10 text-accent-growth border border-accent-growth/20 px-1.5 py-0.5 rounded tracking-normal">Live</span>
                  </h2>
                  <div className="flex items-center gap-2">
                    <select className="bg-surface-2 border border-stroke-muted text-[10px] font-bold uppercase tracking-widest text-text-secondary px-2 py-1 rounded outline-none cursor-pointer hover:border-white/20 transition-colors">
                      <option>All Events</option>
                      <option>Lifecycle</option>
                      <option>Revenue</option>
                    </select>
                  </div>
                </div>

                <UserTimeline />
              </div>

              {/* Aside: Metadata / Segments */}
              <div className="space-y-6 lg:sticky lg:top-6">
                <div className="bg-surface-1 border border-stroke-muted rounded-lg overflow-hidden">
                  <div className="px-4 py-3 bg-surface-2/30 border-b border-stroke-muted flex items-center justify-between">
                    <h3 className="text-[10px] font-bold text-white uppercase tracking-widest">Active Segments</h3>
                    <Info size={12} className="text-text-secondary" />
                  </div>
                  <div className="p-4 space-y-3">
                    {["High Potential LTV", "Power User", "Q1 Activation Cohort", "Regional: South America"].map((tag) => (
                      <div key={tag} className="flex items-center justify-between group cursor-pointer">
                        <span className="text-xs text-text-secondary group-hover:text-white transition-colors">{tag}</span>
                        <div className="w-1.5 h-1.5 rounded-full bg-accent-growth opacity-40 group-hover:opacity-100 transition-opacity" />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-surface-1 border border-stroke-muted rounded-lg overflow-hidden">
                  <div className="px-4 py-3 bg-surface-2/30 border-b border-stroke-muted">
                    <h3 className="text-[10px] font-bold text-white uppercase tracking-widest">Raw Metadata</h3>
                  </div>
                  <div className="p-4 bg-black/20 font-mono text-[11px] leading-relaxed text-text-secondary whitespace-pre overflow-hidden">
                    {`{
  "browser": "Chrome 123",
  "os": "macOS Sonoma",
  "isp": "Vivo Fibra",
  "timezone": "America/Sao_Paulo",
  "tier_version": "2.4.1-alpha",
  "session_id": "pb_sess_9901..."
}`}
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
