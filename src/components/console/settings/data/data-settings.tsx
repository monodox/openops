"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function DataSettings() {
  const [resetConfirm, setResetConfirm] = useState("");
  const [deleteConfirm, setDeleteConfirm] = useState("");

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-xs uppercase tracking-wide text-muted-foreground">
            Data Export
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <Label>Select Modules</Label>
            <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
              <Checkbox id="export-finance" label="Finance" />
              <Checkbox id="export-compliance" label="Compliance" />
              <Checkbox id="export-people" label="People" />
              <Checkbox id="export-documents" label="Documents" />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="export-format">Format</Label>
            <select
              id="export-format"
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option value="json">JSON</option>
              <option value="csv">CSV</option>
            </select>
          </div>
          <div className="flex justify-end">
            <Button>Request Export</Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-xs uppercase tracking-wide text-muted-foreground">
            Data Retention
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {["Finance", "Compliance", "People", "Documents"].map((module) => (
            <div key={module} className="flex items-center justify-between">
              <span className="text-sm font-medium">{module}</span>
              <select className="flex h-10 w-40 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                <option value="30">30 days</option>
                <option value="90">90 days</option>
                <option value="180">180 days</option>
                <option value="365">1 year</option>
                <option value="forever">Forever</option>
              </select>
            </div>
          ))}
          <div className="flex justify-end">
            <Button>Save</Button>
          </div>
        </CardContent>
      </Card>

      <Card className="border-destructive/50">
        <CardHeader>
          <CardTitle className="text-xs uppercase tracking-wide text-destructive">
            Danger Zone
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-3 rounded-md border border-orange-300 p-4 dark:border-orange-700">
            <p className="text-sm font-medium">Reset All Data</p>
            <p className="text-xs text-muted-foreground">
              This will permanently erase all operational data. Type &quot;RESET&quot; to confirm.
            </p>
            <Input
              value={resetConfirm}
              onChange={(e) => setResetConfirm(e.target.value)}
              placeholder='Type "RESET"'
            />
            <Button
              variant="outline"
              className="border-orange-500 text-orange-600 hover:bg-orange-50 dark:hover:bg-orange-950"
              disabled={resetConfirm !== "RESET"}
            >
              Reset All Data
            </Button>
          </div>

          <div className="space-y-3 rounded-md border border-destructive/50 p-4">
            <p className="text-sm font-medium">Delete Workspace</p>
            <p className="text-xs text-muted-foreground">
              This will permanently delete your workspace and all associated data. Type &quot;DELETE&quot; to confirm.
            </p>
            <Input
              value={deleteConfirm}
              onChange={(e) => setDeleteConfirm(e.target.value)}
              placeholder='Type "DELETE"'
            />
            <Button
              variant="destructive"
              disabled={deleteConfirm !== "DELETE"}
            >
              Delete Workspace
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
