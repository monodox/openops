import { AppLayout } from "@/components/app/app-layout";

export default function LegalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AppLayout>
      <div className="mx-auto max-w-3xl px-6 py-12">
        {children}
      </div>
    </AppLayout>
  );
}
