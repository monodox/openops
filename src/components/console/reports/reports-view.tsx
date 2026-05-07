"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileBarChart, ShieldCheck, Activity } from "lucide-react";

const reportTypes = [
  { name: "Financial Summary", icon: FileBarChart },
  { name: "Compliance Score", icon: ShieldCheck },
  { name: "Operations Overview", icon: Activity },
];

export function ReportsView() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {reportTypes.map((report) => (
          <Card key={report.name}>
            <CardContent className="flex flex-col items-center gap-3 p-6 text-center">
              <report.icon className="h-8 w-8 text-primary" />
              <p className="text-sm font-medium">{report.name}</p>
              <Button variant="outline" size="sm">Generate</Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-xs uppercase tracking-wide text-muted-foreground">
            Saved Reports
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <table className="w-full">
            <thead>
              <tr className="border-b text-left text-xs uppercase tracking-wide text-muted-foreground">
                <th className="p-4">Name</th>
                <th className="p-4">Type</th>
                <th className="p-4">Generated</th>
                <th className="p-4">Period</th>
                <th className="p-4"></th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="p-4 text-sm text-muted-foreground" colSpan={5}>
                  No saved reports.
                </td>
              </tr>
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
