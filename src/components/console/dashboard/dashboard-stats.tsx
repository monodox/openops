"use client";

import { Card, CardContent } from "@/components/ui/card";
import { CheckSquare, Clock, ShieldCheck, Wallet } from "lucide-react";

const stats = [
  { label: "Active Tasks", value: "—", icon: CheckSquare },
  { label: "Pending Approvals", value: "—", icon: Clock },
  { label: "Compliance Score", value: "—", icon: ShieldCheck },
  { label: "Monthly Spend", value: "—", icon: Wallet },
];

export function DashboardStats() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.label}>
          <CardContent className="flex items-center gap-4 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10">
              <stat.icon className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
