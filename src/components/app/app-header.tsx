import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/shared/theme-toggle";

export function AppHeader() {
  return (
    <header className="border-b bg-background">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/icons/icon-dark.png"
            alt="OpenOps"
            width={32}
            height={32}
            className="block dark:hidden"
          />
          <Image
            src="/icons/icon-light.png"
            alt="OpenOps"
            width={32}
            height={32}
            className="hidden dark:block"
          />
          <span className="text-xl font-bold">OpenOps</span>
        </Link>
        <nav className="flex items-center gap-2">
          <ThemeToggle />
          <Link href="/auth/login">
            <Button variant="ghost" size="sm">Login</Button>
          </Link>
          <Link href="/auth/signup">
            <Button size="sm">Sign Up</Button>
          </Link>
        </nav>
      </div>
    </header>
  );
}
