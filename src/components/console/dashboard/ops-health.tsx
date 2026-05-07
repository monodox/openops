"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const modules = ["Finance", "Compliance", "People", "Documents"];

export function OpsHealth() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="text-sm font-medium">Ops Health</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {modules.map((module) => (
          <div key={module} className="flex items-center gap-3">
            <div className="relative h-10 w-10">
              <svg className="h-10 w-10 -rotate-90" viewBox="0 0 36 36">
                <circle
                  cx="18"
                  cy="18"
                  r="15"
                  fill="none"
                  className="stroke-muted"
                  strokeWidth="3"
                />
                <circle
                  cx="18"
                  cy="18"
                  r="15"
                  fill="none"
                  className="stroke-primary"
                  strokeWidth="3"
                  strokeDasharray="0 100"
                />
              </svg>
            </div>
            <div>
              <p className="text-sm font-medium">{module}</p>
              <p className="text-xs text-muted-foreground">—</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
