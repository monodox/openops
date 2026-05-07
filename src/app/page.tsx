import { AppLayout } from "@/components/app/app-layout";
import { Hero } from "@/components/app/home/hero";
import { Features } from "@/components/app/home/features";
import { Faqs } from "@/components/app/home/faqs";
import { Cta } from "@/components/app/home/cta";

export default function Home() {
  return (
    <AppLayout>
      <div className="mx-auto max-w-5xl px-6">
        <Hero />
        <Features />
        <Faqs />
        <Cta />
      </div>
    </AppLayout>
  );
}
