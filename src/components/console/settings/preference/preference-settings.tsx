"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sun, Moon, Monitor } from "lucide-react";
import { cn } from "@/lib/utils";

export function PreferenceSettings() {
  const [theme, setTheme] = useState<"light" | "dark" | "system">("light");
  const [density, setDensity] = useState<"comfortable" | "compact" | "cozy">("comfortable");
  const [sidebarDefault, setSidebarDefault] = useState<"expanded" | "collapsed">("expanded");

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-xs uppercase tracking-wide text-muted-foreground">
            Appearance
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4">
            {([
              { value: "light", label: "Light", icon: Sun },
              { value: "dark", label: "Dark", icon: Moon },
              { value: "system", label: "System", icon: Monitor },
            ] as const).map((option) => (
              <button
                key={option.value}
                onClick={() => setTheme(option.value)}
                className={cn(
                  "flex flex-col items-center gap-2 rounded-lg border p-4 transition-colors",
                  theme === option.value
                    ? "border-primary bg-primary/5"
                    : "border-input hover:bg-accent"
                )}
              >
                <option.icon className="h-6 w-6" />
                <span className="text-sm font-medium">{option.label}</span>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-xs uppercase tracking-wide text-muted-foreground">
            Density
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {(["comfortable", "compact", "cozy"] as const).map((option) => (
            <label
              key={option}
              className={cn(
                "flex cursor-pointer items-center gap-3 rounded-md border p-3 transition-colors",
                density === option ? "border-primary bg-primary/5" : "border-input hover:bg-accent"
              )}
            >
              <input
                type="radio"
                name="density"
                value={option}
                checked={density === option}
                onChange={() => setDensity(option)}
                className="accent-primary"
              />
              <div>
                <p className="text-sm font-medium capitalize">{option}</p>
                <p className="text-xs text-muted-foreground">
                  {option === "comfortable" && "Default spacing for readability"}
                  {option === "compact" && "Reduced spacing to show more content"}
                  {option === "cozy" && "Balanced spacing between elements"}
                </p>
              </div>
            </label>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-xs uppercase tracking-wide text-muted-foreground">
            Navigation
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="landing-page">Default Landing Page</Label>
            <select
              id="landing-page"
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option value="dashboard">Dashboard</option>
              <option value="inbox">Inbox</option>
              <option value="tasks">Tasks</option>
            </select>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">Sidebar Default</p>
              <p className="text-xs text-muted-foreground">Choose sidebar state on load</p>
            </div>
            <div className="flex gap-2">
              <Button
                variant={sidebarDefault === "expanded" ? "default" : "outline"}
                size="sm"
                onClick={() => setSidebarDefault("expanded")}
              >
                Expanded
              </Button>
              <Button
                variant={sidebarDefault === "collapsed" ? "default" : "outline"}
                size="sm"
                onClick={() => setSidebarDefault("collapsed")}
              >
                Collapsed
              </Button>
            </div>
          </div>
          <div className="flex justify-end">
            <Button>Save</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
