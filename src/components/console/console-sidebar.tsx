"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Inbox,
  CheckSquare,
  FileText,
  BarChart3,
  Settings,
} from "lucide-react";
import { Tooltip } from "@/components/ui/tooltip";
import { SidebarProfile } from "@/components/console/sidebar-profile";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/inbox", label: "Inbox", icon: Inbox },
  { href: "/tasks", label: "Tasks", icon: CheckSquare },
  { href: "/documents", label: "Documents", icon: FileText },
  { href: "/reports", label: "Reports", icon: BarChart3 },
  { href: "/settings", label: "Settings", icon: Settings },
];

interface ConsoleSidebarProps {
  collapsed?: boolean;
}

export function ConsoleSidebar({ collapsed = false }: ConsoleSidebarProps) {
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        "flex h-full flex-col border-r bg-background transition-all",
        collapsed ? "w-16" : "w-64"
      )}
    >
      <div className={cn("flex h-16 items-center", collapsed ? "justify-center px-2" : "px-6")}>
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/icons/icon-dark.png"
            alt="OpenOps"
            width={28}
            height={28}
            className="block dark:hidden"
          />
          <Image
            src="/icons/icon-light.png"
            alt="OpenOps"
            width={28}
            height={28}
            className="hidden dark:block"
          />
          {!collapsed && <span className="text-xl font-bold">OpenOps</span>}
        </Link>
      </div>
      <nav className={cn("flex-1 space-y-1", collapsed ? "p-2" : "p-4")}>
        {navItems.map((item) => {
          const isActive = pathname.startsWith(item.href);
          const linkContent = (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center rounded-md text-sm font-medium transition-colors",
                collapsed ? "justify-center p-2" : "gap-3 px-3 py-2",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
              )}
            >
              <item.icon className="h-4 w-4 shrink-0" />
              {!collapsed && item.label}
            </Link>
          );

          if (collapsed) {
            return (
              <Tooltip key={item.href} content={item.label}>
                {linkContent}
              </Tooltip>
            );
          }

          return linkContent;
        })}
      </nav>
      <SidebarProfile collapsed={collapsed} />
    </aside>
  );
}
