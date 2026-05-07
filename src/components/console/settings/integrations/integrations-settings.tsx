"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const categories = [
  {
    label: "Finance",
    integrations: [
      { name: "QuickBooks", description: "Accounting & invoicing", connected: false },
      { name: "Stripe", description: "Payment processing", connected: false },
      { name: "Xero", description: "Cloud accounting", connected: false },
    ],
  },
  {
    label: "HR",
    integrations: [
      { name: "BambooHR", description: "People management", connected: false },
      { name: "Gusto", description: "Payroll & benefits", connected: false },
      { name: "Rippling", description: "HR platform", connected: false },
    ],
  },
  {
    label: "Communication",
    integrations: [
      { name: "Slack", description: "Team messaging", connected: false },
      { name: "Gmail", description: "Email integration", connected: false },
      { name: "Teams", description: "Microsoft Teams", connected: false },
    ],
  },
  {
    label: "Storage",
    integrations: [
      { name: "Google Drive", description: "Cloud storage", connected: false },
      { name: "Dropbox", description: "File hosting", connected: false },
      { name: "S3", description: "AWS object storage", connected: false },
    ],
  },
];

export function IntegrationsSettings() {
  return (
    <div className="space-y-8">
      {categories.map((category) => (
        <div key={category.label}>
          <h3 className="mb-4 text-xs uppercase tracking-wide text-muted-foreground">
            {category.label}
          </h3>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {category.integrations.map((integration) => (
              <Card key={integration.name} className="cursor-pointer transition-shadow hover:shadow-md">
                <CardContent className="flex items-start justify-between p-4">
                  <div className="flex items-start gap-3">
                    <div className="relative flex h-10 w-10 items-center justify-center rounded-md bg-muted text-xs font-bold">
                      {integration.name.charAt(0)}
                      {integration.connected && (
                        <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-background bg-green-500" />
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-medium">{integration.name}</p>
                      <p className="text-xs text-muted-foreground">{integration.description}</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    {integration.connected ? "Disconnect" : "Connect"}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
