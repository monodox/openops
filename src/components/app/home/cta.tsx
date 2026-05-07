import { Button } from "@/components/ui/button";

export function Cta() {
  return (
    <section className="rounded-lg border bg-card py-20 text-center">
      <h2 className="mb-4 text-3xl font-bold tracking-tight">
        Stop managing the back-office. Let it manage itself.
      </h2>
      <p className="mb-8 text-lg text-muted-foreground">
        Join startups already running their operations on OpenOps — always-on, always intelligent.
      </p>
      <div className="flex justify-center gap-4">
        <Button size="lg">Get Started Free</Button>
        <Button size="lg" variant="outline">Book a Demo</Button>
      </div>
    </section>
  );
}
