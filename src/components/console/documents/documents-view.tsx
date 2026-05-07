"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Upload, Search, Folder } from "lucide-react";

const folders = [
  { name: "Finance", count: 0 },
  { name: "Compliance", count: 0 },
  { name: "People", count: 0 },
  { name: "Vendor", count: 0 },
];

export function DocumentsView() {
  const [activeFolder, setActiveFolder] = useState("Finance");

  return (
    <div className="flex gap-6">
      <div className="w-48 space-y-1">
        {folders.map((folder) => (
          <button
            key={folder.name}
            onClick={() => setActiveFolder(folder.name)}
            className={cn(
              "flex w-full items-center justify-between rounded-md px-3 py-2 text-sm transition-colors",
              activeFolder === folder.name
                ? "bg-accent text-accent-foreground font-medium"
                : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
            )}
          >
            <div className="flex items-center gap-2">
              <Folder className="h-4 w-4" />
              {folder.name}
            </div>
            <span className="text-xs">{folder.count}</span>
          </button>
        ))}
      </div>

      <div className="flex-1 space-y-4">
        <div className="flex items-center gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input className="pl-9" placeholder="Search documents..." />
          </div>
          <select className="flex h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <option value="">All Types</option>
            <option value="pdf">PDF</option>
            <option value="doc">DOC</option>
            <option value="image">Image</option>
          </select>
          <Button className="gap-2">
            <Upload className="h-4 w-4" />
            Upload
          </Button>
        </div>

        <Card className="flex min-h-[300px] items-center justify-center border-dashed">
          <p className="text-sm text-muted-foreground">No documents in {activeFolder}.</p>
        </Card>
      </div>
    </div>
  );
}
