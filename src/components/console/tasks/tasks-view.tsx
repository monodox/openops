"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { LayoutGrid, List } from "lucide-react";

const columns = ["Queued", "In Progress", "Review", "Done"];

export function TasksView() {
  const [view, setView] = useState<"kanban" | "list">("kanban");

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex rounded-md border">
            <button
              onClick={() => setView("kanban")}
              className={cn(
                "flex items-center gap-1 px-3 py-1.5 text-xs font-medium transition-colors",
                view === "kanban" ? "bg-accent text-accent-foreground" : "text-muted-foreground"
              )}
            >
              <LayoutGrid className="h-3 w-3" />
              Board
            </button>
            <button
              onClick={() => setView("list")}
              className={cn(
                "flex items-center gap-1 px-3 py-1.5 text-xs font-medium transition-colors",
                view === "list" ? "bg-accent text-accent-foreground" : "text-muted-foreground"
              )}
            >
              <List className="h-3 w-3" />
              List
            </button>
          </div>
          <select className="flex h-8 rounded-md border border-input bg-background px-2 text-xs ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <option value="">All Modules</option>
            <option value="finance">Finance</option>
            <option value="compliance">Compliance</option>
            <option value="people">People</option>
            <option value="documents">Documents</option>
          </select>
        </div>
        <Button size="sm">New Task</Button>
      </div>

      {view === "kanban" ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
          {columns.map((column) => (
            <div key={column} className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  {column}
                </h3>
                <span className="text-xs text-muted-foreground">0</span>
              </div>
              <Card className="flex min-h-[200px] items-center justify-center border-dashed">
                <p className="text-xs text-muted-foreground">No tasks</p>
              </Card>
            </div>
          ))}
        </div>
      ) : (
        <Card className="p-0">
          <table className="w-full">
            <thead>
              <tr className="border-b text-left text-xs uppercase tracking-wide text-muted-foreground">
                <th className="p-4">Title</th>
                <th className="p-4">Module</th>
                <th className="p-4">Priority</th>
                <th className="p-4">Due Date</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="p-4 text-sm text-muted-foreground" colSpan={5}>
                  No tasks.
                </td>
              </tr>
            </tbody>
          </table>
        </Card>
      )}
    </div>
  );
}
