import { ConsoleLayout } from "@/components/console/console-layout";
import { DashboardStats } from "@/components/console/dashboard/dashboard-stats";
import { ActivityFeed } from "@/components/console/dashboard/activity-feed";
import { OpsHealth } from "@/components/console/dashboard/ops-health";
import { DashboardBottom } from "@/components/console/dashboard/dashboard-bottom";

export default function DashboardPage() {
  return (
    <ConsoleLayout>
      <div className="space-y-6">
        <DashboardStats />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <ActivityFeed />
          <OpsHealth />
        </div>
        <DashboardBottom />
      </div>
    </ConsoleLayout>
  );
}
