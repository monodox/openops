"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { User, Settings, HelpCircle, LogOut } from "lucide-react";

interface SidebarProfileProps {
  collapsed?: boolean;
}

const menuItems = [
  { href: "/settings/profile", label: "Profile", icon: User },
  { href: "/settings", label: "Settings", icon: Settings },
  { href: "/help", label: "Help", icon: HelpCircle },
];

export function SidebarProfile({ collapsed = false }: SidebarProfileProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    if (open) document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [open]);

  return (
    <div ref={ref} className={cn("relative", collapsed ? "p-2" : "p-4")}>
      {open && (
        <div
          className={cn(
            "absolute bottom-full mb-2 z-50 min-w-[180px] rounded-md border bg-background p-1 shadow-md",
            collapsed ? "left-2" : "left-4 right-4"
          )}
        >
          {menuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 rounded-sm px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          ))}
          <div className="my-1 h-px bg-border" />
          <button
            onClick={() => setOpen(false)}
            className="flex w-full items-center gap-3 rounded-sm px-3 py-2 text-sm text-destructive transition-colors hover:bg-destructive/10"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </div>
      )}
      <button
        onClick={() => setOpen(!open)}
        className={cn(
          "flex w-full items-center rounded-md transition-colors hover:bg-accent",
          collapsed ? "justify-center p-2" : "gap-3 px-3 py-2"
        )}
      >
        <Avatar className="h-8 w-8 shrink-0">
          <AvatarFallback className="text-xs">U</AvatarFallback>
        </Avatar>
        {!collapsed && (
          <div className="flex-1 text-left">
            <p className="text-sm font-medium leading-none">User</p>
            <p className="text-xs text-muted-foreground">user@example.com</p>
          </div>
        )}
      </button>
    </div>
  );
}
