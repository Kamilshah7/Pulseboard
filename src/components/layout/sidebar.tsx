"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Activity, 
  BarChart3, 
  FlaskConical, 
  Users, 
  Settings, 
  HelpCircle, 
  ChevronLeft,
  ChevronRight,
  Zap
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { name: "Pulse", icon: Activity, href: "/" },
  { name: "Retention", icon: BarChart3, href: "/retention" },
  { name: "Experiments", icon: FlaskConical, href: "/experiments" },
  { name: "Segments", icon: Users, href: "/segments" },
];

const utilityItems = [
  { name: "Support", icon: HelpCircle, href: "/support" },
  { name: "Settings", icon: Settings, href: "/settings" },
];

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();

  return (
    <motion.aside
      initial={false}
      animate={{ width: collapsed ? 80 : 240 }}
      className={cn(
        "flex flex-col h-screen bg-surface-1 border-r border-stroke-muted transition-colors duration-300",
        "relative overflow-hidden"
      )}
    >
      {/* Brand */}
      <div className="h-16 flex items-center px-4 mb-4 border-b border-stroke-muted">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-md bg-accent-growth flex items-center justify-center flex-shrink-0">
            <Zap className="w-5 h-5 text-black fill-current" />
          </div>
          <AnimatePresence>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="font-heading font-semibold text-lg tracking-tight text-white whitespace-nowrap"
              >
                Pulseboard
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Nav Items */}
      <nav className="flex-1 px-3 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link key={item.name} href={item.href}>
              <div
                className={cn(
                  "group flex items-center gap-3 px-3 py-2.5 rounded-md transition-all duration-200 cursor-pointer",
                  isActive 
                    ? "bg-surface-2 text-white border-l-2 border-accent-growth" 
                    : "text-text-secondary hover:text-white hover:bg-surface-2/50"
                )}
              >
                <item.icon className={cn(
                  "w-5 h-5 transition-colors",
                  isActive ? "text-accent-growth" : "group-hover:text-white"
                )} />
                <AnimatePresence>
                  {!collapsed && (
                    <motion.span
                      initial={{ opacity: 0, x: -5 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -5 }}
                      className="text-sm font-medium whitespace-nowrap"
                    >
                      {item.name}
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            </Link>
          );
        })}
      </nav>

      {/* Utilities */}
      <div className="px-3 pb-6 space-y-1 border-t border-stroke-muted pt-6">
        {utilityItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link key={item.name} href={item.href}>
              <div
                className={cn(
                  "group flex items-center gap-3 px-3 py-2.5 rounded-md transition-all duration-200 cursor-pointer",
                  isActive 
                    ? "text-white" 
                    : "text-text-secondary hover:text-white hover:bg-surface-2/50"
                )}
              >
                <item.icon className="w-5 h-5" />
                <AnimatePresence>
                  {!collapsed && (
                    <motion.span
                      initial={{ opacity: 0, x: -5 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -5 }}
                      className="text-sm font-medium whitespace-nowrap"
                    >
                      {item.name}
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Collapse Toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute bottom-6 right-0 translate-x-1/2 w-6 h-6 bg-surface-2 border border-stroke-muted rounded-full flex items-center justify-center text-text-secondary hover:text-white transition-colors z-10"
      >
        {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
      </button>

      {/* Subtle Grain Overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] blend-overlay"></div>
    </motion.aside>
  );
}
