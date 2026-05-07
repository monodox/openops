"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  Settings,
  User,
  SlidersHorizontal,
  Building2,
  Users,
  CreditCard,
  Puzzle,
  Bell,
  Shield,
  Key,
  ClipboardList,
  Database,
} from "lucide-react";

const settingsNav = [
  { href: "/settings/general", label: "General", icon: Settings },
  { href: "/settings/profile", label: "Profile", icon: User },
  { href: "/settings/preference", label: "Preference", icon: SlidersHorizontal },
  { href: "/settings/workspace", label: "Workspace", icon: Building2 },
  { href: "/settings/team", label: "Team", icon: Users },
  { href: "/settings/billing", label: "Billing", icon: CreditCard },
  { href: "/settings/integrations", label: "Integrations", icon: Puzzle },
  { href: "/settings/notifications", label: "Notifications", icon: Bell },
  { href: "/settings/security", label: "Security", icon: Shield },
  { href: "/settings/api", label: "API", icon: Key },
  { href: "/settings/audit", label: "Audit", icon: ClipboardList },
  { href: "/settings/data", label: "Data", icon: Database },
];

export function SettingsSidebar() {
  const pathname = usePathname();

  return (
    <nav className="w-56 space-y-1">
      {settingsNav.map((item) => {
        const isActive = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
              isActive
                ? "bg-accent text-accent-foreground"
                : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
            )}
          >
            <item.icon className="h-4 w-4" />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
