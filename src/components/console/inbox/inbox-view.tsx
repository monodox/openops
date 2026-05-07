"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ArrowUpDown } from "lucide-react";

const filters = ["All", "Finance", "Compliance", "People", "Documents"];

export function InboxView() {
  const [activeFilter, setActiveFilter] = useState("All");

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={cn(
                "rounded-full px-3 py-1 text-xs font-medium transition-colors",
                activeFilter === filter
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-accent"
              )}
            >
              {filter}
            </button>
          ))}
        </div>
        <Button variant="ghost" size="sm" className="gap-1">
          <ArrowUpDown className="h-3 w-3" />
          Priority
        </Button>
      </div>

      <div className="space-y-3">
        <p className="text-sm text-muted-foreground">No inbox items.</p>
      </div>

      <div className="border-t pt-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Done</p>
        <p className="mt-2 text-sm text-muted-foreground">No resolved items.</p>
      </div>
    </div>
  );
}
