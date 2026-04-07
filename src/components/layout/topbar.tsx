"use client";

import React from "react";
import { Search, Bell, User, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";
import { useCommand } from "@/context/command-context";

export function Topbar() {
  const pathname = usePathname();
  const { setOpen } = useCommand();
  
  const getBreadcrumbs = () => {
    const paths = pathname.split("/").filter(Boolean);
    return ["Workspace", ...paths].map(p => p.charAt(0).toUpperCase() + p.slice(1));
  };

  const breadcrumbs = getBreadcrumbs();

  return (
    <header className="h-16 flex items-center justify-between px-8 border-b border-stroke-muted glass sticky top-0 z-50">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-text-secondary">
        {breadcrumbs.map((crumb, i) => (
          <React.Fragment key={crumb}>
            <span className={cn(
              "transition-colors",
              i === breadcrumbs.length - 1 ? "text-white" : "hover:text-white cursor-pointer"
            )}>
              {crumb}
            </span>
            {i < breadcrumbs.length - 1 && <ChevronRight size={12} className="text-stroke-strong" />}
          </React.Fragment>
        ))}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-6">
        {/* Search Trigger */}
        <div 
          onClick={() => setOpen(true)}
          className="hidden md:flex items-center gap-3 px-3 py-1.5 rounded-md bg-surface-2/50 border border-stroke-muted text-text-secondary hover:text-white hover:border-stroke-strong transition-all cursor-text w-64 group"
        >
          <Search size={14} className="group-hover:text-accent-growth transition-colors" />
          <span className="text-xs font-medium">Search metrics...</span>
          <kbd className="ml-auto text-[10px] bg-surface-1 px-1.5 py-0.5 rounded border border-stroke-muted">⌘K</kbd>
        </div>

        <div className="flex items-center gap-4">
          <button className="text-text-secondary hover:text-white transition-colors relative">
            <Bell size={18} />
            <span className="absolute top-0 right-0 w-2 h-2 bg-accent-growth rounded-full border border-surface-0"></span>
          </button>
          
          <div className="h-8 w-[1px] bg-stroke-muted mx-2"></div>
          
          <button className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-full bg-surface-2 border border-stroke-muted flex items-center justify-center text-text-secondary group-hover:text-white group-hover:border-stroke-strong transition-all">
              <User size={16} />
            </div>
            <div className="text-left hidden lg:block">
              <p className="text-xs font-semibold text-white leading-none">Alex Rivera</p>
              <p className="text-[10px] text-text-secondary leading-none mt-1">Growth Lead</p>
            </div>
          </button>
        </div>
      </div>
    </header>
  );
}
