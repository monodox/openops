import { AppLayout } from "@/components/app/app-layout";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AppLayout>
      <div className="flex flex-1 items-center justify-center py-12">
        <div className="w-full max-w-md rounded-lg border bg-card p-8 shadow-sm">
          {children}
        </div>
      </div>
    </AppLayout>
  );
}
