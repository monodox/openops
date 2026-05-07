import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function Hero() {
  return (
    <section className="flex flex-col items-center justify-center gap-6 py-24 text-center">
      <Badge variant="secondary" className="px-4 py-1 text-sm">
        AI-native back-office for startups
      </Badge>
      <h1 className="max-w-3xl text-5xl font-bold tracking-tight sm:text-6xl">
        Your entire back-office, replaced by one intelligent service
      </h1>
      <p className="max-w-2xl text-lg text-muted-foreground">
        No accounting firms. No compliance consultants. No HR administrators. OpenOps ingests every business event, reasons across your operations, takes action, and keeps you in control.
      </p>
      <div className="flex gap-4">
        <Button size="lg">Start Free</Button>
        <Button size="lg" variant="outline">See How It Works</Button>
      </div>
      <p className="text-sm text-muted-foreground">
        Powered by Gemini · Built on MongoDB Atlas
      </p>
    </section>
  );
}
