"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { HomeIcon, Bars3Icon } from "@heroicons/react/24/outline";

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  // remember collapse state
  useEffect(() => {
    const v = localStorage.getItem("bitscale:sidebarCollapsed");
    if (v) setCollapsed(v === "1");
  }, []);
  useEffect(() => localStorage.setItem("bitscale:sidebarCollapsed", collapsed ? "1" : "0"), [collapsed]);

  return (
    <aside
      className={`hidden md:flex flex-col min-h-screen bg-white border-r p-4 ${collapsed ? "sidebar-compact" : "sidebar-expanded"} card`}
      style={{ transition: "width 220ms cubic-bezier(.4,0,.2,1)" }}
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-green-600 shadow-sm" />
          {!collapsed && <span className="text-lg font-semibold">Bitscale</span>}
        </div>

        <button
          title={collapsed ? "Expand" : "Collapse"}
          onClick={() => setCollapsed(!collapsed)}
          className="p-1 rounded hover:bg-gray-100"
        >
          <Bars3Icon className="w-5 h-5 text-gray-600" />
        </button>
      </div>

      <nav className="flex-1 space-y-2 text-sm">
        <Link href="#" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-50">
          <HomeIcon className="w-5 h-5 text-gray-600" />
          {!collapsed && <span>My Dashboard</span>}
        </Link>

        <Link href="#" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-50">
          <svg className="w-5 h-5 text-gray-600" viewBox="0 0 24 24" fill="none"><path d="M3 7h18M3 12h18M3 17h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
          {!collapsed && <span>Playbooks</span>}
        </Link>

        <Link href="#" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-50">
          <svg className="w-5 h-5 text-gray-600" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.5"/></svg>
          {!collapsed && <span>Integrations</span>}
        </Link>
      </nav>

      <div className="mt-auto pt-4">
        <button className="w-full text-left bg-gray-50 px-3 py-2 rounded text-xs hover:bg-gray-100">Get Support at Bitscale</button>
      </div>
    </aside>
  );
}
