"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";
import { 
  Building2, 
  CreditCard, 
  Users, 
  Key, 
  Bell, 
  Shield, 
  Globe,
  Database,
  ChevronRight,
  Plus
} from "lucide-react";
import { cn } from "@/lib/utils";

const settingsections = [
  {
    title: "Organization",
    items: [
      { name: "General", desc: "Workspace name, logo, and public profile", icon: Building2 },
      { name: "Members", desc: "Manage team access and role permissions", icon: Users, badge: "12 active" },
      { name: "Billing & Subscription", desc: "Manage plans, invoices and payment methods", icon: CreditCard },
    ]
  },
  {
    title: "Platform",
    items: [
      { name: "API Keys", desc: "Manage production and development keys", icon: Key },
      { name: "Data Sources", desc: "Configure Segment, Rudderstack, and PostHog", icon: Database },
      { name: "Webhooks", desc: "Receive real-time growth event payloads", icon: Globe },
    ]
  },
  {
    title: "Security & Privacy",
    items: [
      { name: "Authentication", desc: "SSO, SAML and 2FA configuration", icon: Shield },
      { name: "Notifications", desc: "Configure alert thresholds and Slack delivery", icon: Bell },
    ]
  }
];

export default function SettingsPage() {
  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden font-sans">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Topbar />
        
        <main className="flex-1 overflow-y-auto bg-background p-6 lg:p-12 custom-scrollbar">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="mb-12 border-b border-stroke-muted pb-8 flex justify-between items-end">
              <div>
                <h1 className="text-4xl font-heading font-semibold text-white tracking-tight mb-2">Workspace Settings</h1>
                <p className="text-text-secondary text-lg">Manage your organization's analytics infrastructure and team.</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {[1,2,3].map(i => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-surface-1 bg-surface-2 flex items-center justify-center text-[10px] font-bold text-white">
                      JB
                    </div>
                  ))}
                  <div className="w-8 h-8 rounded-full border-2 border-surface-1 bg-accent-growth flex items-center justify-center">
                    <Plus size={14} className="text-black" />
                  </div>
                </div>
              </div>
            </div>

            {/* Sections */}
            <div className="space-y-12">
              {settingsections.map((section, idx) => (
                <motion.section 
                  key={section.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="space-y-4"
                >
                  <h2 className="text-[10px] font-bold text-accent-growth uppercase tracking-[0.3em] pl-1">
                    {section.title}
                  </h2>
                  <div className="bg-surface-1 border border-stroke-muted rounded-xl overflow-hidden shadow-sm">
                    {section.items.map((item, i) => (
                      <div 
                        key={item.name}
                        className={cn(
                          "group flex items-center justify-between p-5 hover:bg-surface-2/50 transition-all cursor-pointer",
                          i !== section.items.length - 1 && "border-b border-stroke-muted"
                        )}
                      >
                        <div className="flex items-center gap-5">
                          <div className="w-10 h-10 rounded-lg bg-surface-2 border border-stroke-muted flex items-center justify-center text-text-secondary group-hover:text-white group-hover:bg-accent-growth/10 group-hover:border-accent-growth/20 transition-all">
                            <item.icon size={20} />
                          </div>
                          <div>
                            <div className="flex items-center gap-3">
                              <h3 className="text-sm font-semibold text-white">{item.name}</h3>
                              {item.badge && (
                                <span className="text-[9px] font-bold bg-white/5 border border-white/10 px-1.5 py-0.5 rounded text-text-secondary uppercase tracking-tight">
                                  {item.badge}
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-text-secondary mt-0.5">{item.desc}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 text-text-secondary group-hover:text-white group-hover:translate-x-1 transition-all">
                          <ChevronRight size={18} />
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.section>
              ))}
            </div>

            {/* Destructive Zone */}
            <div className="mt-20 pt-12 border-t border-accent-danger/20">
              <div className="bg-accent-danger/5 border border-accent-danger/20 rounded-xl p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="space-y-1">
                  <h3 className="text-white font-semibold">Delete workspace</h3>
                  <p className="text-xs text-text-secondary max-w-md">Once you delete a workspace, there is no going back. All historical growth metrics and experiments will be permanently wiped from the Monolith.</p>
                </div>
                <button className="bg-accent-danger hover:bg-accent-danger/90 text-black px-6 py-2.5 rounded-lg text-sm font-black transition-all">
                  Terminate Instance
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
