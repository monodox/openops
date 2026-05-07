import { ConsoleLayout } from "@/components/console/console-layout";
import { SettingsSidebar } from "@/components/console/settings/settings-sidebar";

export default function SettingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ConsoleLayout>
      <div className="flex gap-8">
        <SettingsSidebar />
        <div className="flex-1">{children}</div>
      </div>
    </ConsoleLayout>
  );
}
