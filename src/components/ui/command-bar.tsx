"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { Search, Command, Activity, BarChart3, FlaskConical, Users, X, Settings, Target } from "lucide-react";
import { cn } from "@/lib/utils";

import { useCommand } from "@/context/command-context";

export function CommandBar() {
  const { isOpen: open, setOpen } = useCommand();
  const router = useRouter();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
      if (e.key === "Escape") {
        setOpen(false);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const navigate = (href: string) => {
    router.push(href);
    setOpen(false);
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
          />
          
          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 w-full max-w-xl bg-surface-1 border border-stroke-muted rounded-lg shadow-2xl z-[101] overflow-hidden"
          >
            <div className="flex items-center px-4 py-4 border-b border-stroke-muted bg-surface-2/30">
              <Search className="w-5 h-5 text-text-secondary mr-3" />
              <input
                autoFocus
                placeholder="Search metrics, cohorts, or experiments..."
                className="flex-1 bg-transparent border-none outline-none text-white text-sm placeholder:text-text-secondary"
              />
              <div className="flex items-center gap-2">
                <kbd className="text-[10px] font-bold text-text-secondary bg-surface-1 px-1.5 py-0.5 rounded border border-stroke-muted">ESC</kbd>
                <button onClick={() => setOpen(false)} className="text-text-secondary hover:text-white transition-colors">
                  <X size={18} />
                </button>
              </div>
            </div>

            <div className="p-2 max-h-[400px] overflow-y-auto">
              <div className="px-3 py-2">
                <h4 className="text-[10px] font-bold text-text-secondary uppercase tracking-[0.2em] mb-2">Navigation</h4>
                {[
                  { name: "Jump to Pulse Hub", icon: Activity, href: "/", key: "P" },
                  { name: "View Retention Monolith", icon: BarChart3, href: "/retention", key: "R" },
                  { name: "Experiment Crucible", icon: FlaskConical, href: "/experiments", key: "E" },
                  { name: "User X-Ray (Forensics)", icon: Target, href: "/users/marcos-ghizoni", key: "U" },
                  { name: "Workspace Settings", icon: Settings, href: "/settings", key: "G" },
                ].map((item) => (
                  <div 
                    key={item.name} 
                    onClick={() => navigate(item.href)}
                    className="flex items-center justify-between p-2 rounded-md hover:bg-surface-2 cursor-pointer group transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <item.icon className="w-4 h-4 text-text-secondary group-hover:text-accent-growth transition-colors" />
                      <span className="text-xs font-medium text-white">{item.name}</span>
                    </div>
                    <kbd className="text-[9px] font-bold text-text-secondary border border-stroke-muted px-1.5 py-0.5 rounded uppercase">{item.key}</kbd>
                  </div>
                ))}
              </div>

              <div className="px-3 py-2 border-t border-stroke-muted mt-2">
                <h4 className="text-[10px] font-bold text-text-secondary uppercase tracking-[0.2em] mb-2">Recent Searches</h4>
                {["Q1 Activation Report", "Churn vs App Version", "A/B Checkout Lift"].map((search) => (
                  <div key={search} className="p-2 rounded-md hover:bg-surface-2 cursor-pointer text-xs font-medium text-text-secondary hover:text-white transition-colors">
                    {search}
                  </div>
                ))}
              </div>
            </div>

            <div className="px-4 py-3 bg-surface-2/50 border-t border-stroke-muted flex justify-between items-center">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5">
                  <Command size={10} className="text-text-secondary" />
                  <span className="text-[9px] font-bold text-text-secondary uppercase tracking-tighter">Navigate</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[9px] font-bold text-text-secondary border border-stroke-muted px-1 rounded">↵</span>
                  <span className="text-[9px] font-bold text-text-secondary uppercase tracking-tighter">Submit</span>
                </div>
              </div>
              <span className="text-[9px] font-bold text-accent-growth uppercase tracking-widest">Pulseboard 1.0</span>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
