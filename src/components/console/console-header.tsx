"use client";

import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ConsoleHeaderProps {
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
}

export function ConsoleHeader({ sidebarOpen, onToggleSidebar }: ConsoleHeaderProps) {
  return (
    <header className="flex h-16 items-center bg-background px-6">
      <Button
        variant="ghost"
        size="icon"
        onClick={onToggleSidebar}
        aria-label={sidebarOpen ? "Close sidebar" : "Open sidebar"}
      >
        {sidebarOpen ? (
          <PanelLeftClose className="h-5 w-5" />
        ) : (
          <PanelLeftOpen className="h-5 w-5" />
        )}
      </Button>
    </header>
  );
}
