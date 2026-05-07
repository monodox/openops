"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function ApiSettings() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-xs uppercase tracking-wide text-muted-foreground">
            API Keys
          </CardTitle>
          <Button size="sm">Generate New Key</Button>
        </CardHeader>
        <CardContent className="p-0">
          <table className="w-full">
            <thead>
              <tr className="border-b text-left text-xs uppercase tracking-wide text-muted-foreground">
                <th className="p-4">Name</th>
                <th className="p-4">Prefix</th>
                <th className="p-4">Created</th>
                <th className="p-4">Last Used</th>
                <th className="p-4"></th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="p-4 text-sm text-muted-foreground" colSpan={5}>
                  No API keys generated.
                </td>
              </tr>
            </tbody>
          </table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-xs uppercase tracking-wide text-muted-foreground">
            API Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="rounded-md border p-4">
              <p className="text-xs text-muted-foreground">Base URL</p>
              <p className="mt-1 text-sm font-mono font-medium">https://api.openops.dev/v1</p>
            </div>
            <div className="rounded-md border p-4">
              <p className="text-xs text-muted-foreground">Rate Limit</p>
              <p className="mt-1 text-sm font-medium">1,000 req/min</p>
            </div>
            <div className="rounded-md border p-4">
              <p className="text-xs text-muted-foreground">Documentation</p>
              <p className="mt-1 text-sm font-medium text-primary">docs.openops.dev</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
