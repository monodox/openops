"use client";

import { useState } from "react";
import { ConsoleSidebar } from "@/components/console/console-sidebar";
import { ConsoleHeader } from "@/components/console/console-header";

export function ConsoleLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="flex h-screen overflow-hidden">
      <ConsoleSidebar collapsed={!sidebarOpen} />
      <div className="flex flex-1 flex-col overflow-hidden">
        <ConsoleHeader
          sidebarOpen={sidebarOpen}
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        />
        <main className="flex-1 overflow-y-auto p-6">{children}</main>
      </div>
    </div>
  );
}
