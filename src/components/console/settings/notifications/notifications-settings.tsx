"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";

const modules = [
  {
    name: "Finance",
    types: ["Invoice received", "Payment overdue", "Reconciliation complete"],
  },
  {
    name: "Compliance",
    types: ["Regulation update", "Audit due", "Policy violation"],
  },
  {
    name: "People",
    types: ["Leave request", "Onboarding task", "Review scheduled"],
  },
  {
    name: "Documents",
    types: ["Document processed", "Signature required", "Classification complete"],
  },
];

export function NotificationsSettings() {
  const [masterEnabled, setMasterEnabled] = useState(true);

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="flex items-center justify-between p-4">
          <div>
            <p className="text-sm font-medium">All Notifications</p>
            <p className="text-xs text-muted-foreground">Master toggle for all notifications</p>
          </div>
          <button
            onClick={() => setMasterEnabled(!masterEnabled)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              masterEnabled ? "bg-primary" : "bg-muted"
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                masterEnabled ? "translate-x-6" : "translate-x-1"
              }`}
            />
          </button>
        </CardContent>
      </Card>

      {modules.map((module) => (
        <Card key={module.name}>
          <CardHeader>
            <CardTitle className="text-xs uppercase tracking-wide text-muted-foreground">
              {module.name}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {module.types.map((type) => (
              <div key={type} className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">{type}</p>
                </div>
                <button
                  className="relative inline-flex h-6 w-11 items-center rounded-full bg-muted transition-colors"
                >
                  <span className="inline-block h-4 w-4 translate-x-1 transform rounded-full bg-white transition-transform" />
                </button>
              </div>
            ))}
          </CardContent>
        </Card>
      ))}

      <Card>
        <CardHeader>
          <CardTitle className="text-xs uppercase tracking-wide text-muted-foreground">
            Delivery Preferences
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4">
            <Checkbox id="email-delivery" label="Email" />
            <Checkbox id="inapp-delivery" label="In-App" />
            <Checkbox id="slack-delivery" label="Slack" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
