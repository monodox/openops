import {
  Wallet,
  ShieldCheck,
  Users,
  FileSearch,
  Inbox,
  BarChart3,
} from "lucide-react";

const features = [
  {
    icon: Wallet,
    title: "Finance & Reconciliation",
    description:
      "Automated bookkeeping, invoice matching, and cash flow tracking — no accountant needed.",
  },
  {
    icon: ShieldCheck,
    title: "Compliance Monitoring",
    description:
      "Real-time regulatory checks and audit trails generated automatically as you operate.",
  },
  {
    icon: Users,
    title: "People Operations",
    description:
      "Onboarding, leave management, and payroll coordination handled by AI, not HR admins.",
  },
  {
    icon: FileSearch,
    title: "Document Intelligence",
    description:
      "Upload any document — OpenOps extracts, classifies, and acts on it instantly.",
  },
  {
    icon: Inbox,
    title: "Unified Event Inbox",
    description:
      "Every business event in one place, triaged and prioritized by AI so nothing slips.",
  },
  {
    icon: BarChart3,
    title: "Reports & Insights",
    description:
      "Operational dashboards with actionable insights, anomaly detection, and trend analysis.",
  },
];

export function Features() {
  return (
    <section className="py-20">
      <div className="mb-12 text-center">
        <h2 className="text-3xl font-bold tracking-tight">
          One service. Every operation.
        </h2>
        <p className="mt-3 text-muted-foreground">
          OpenOps runs the work that used to require a room full of specialists.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <div
            key={feature.title}
            className="rounded-lg border bg-card p-6 transition-shadow hover:shadow-md"
          >
            <feature.icon className="mb-4 h-10 w-10 text-primary" />
            <h3 className="mb-2 text-lg font-semibold">{feature.title}</h3>
            <p className="text-sm text-muted-foreground">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
