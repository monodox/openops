import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What does OpenOps replace?",
    answer:
      "OpenOps replaces the fragmented back-office — accounting firms, compliance consultants, HR administrators, and document processors — with a single AI-native service.",
  },
  {
    question: "How does the AI work?",
    answer:
      "Powered by Gemini, OpenOps ingests your business events, reasons across operations, and takes action autonomously while keeping you in control of every decision.",
  },
  {
    question: "Is my data secure?",
    answer:
      "Built on MongoDB Atlas with enterprise-grade encryption, role-based access, and full audit trails. Your data never leaves your dedicated environment.",
  },
  {
    question: "Who is OpenOps for?",
    answer:
      "Startups and small businesses that need to move fast without breaking things — teams that want operational excellence without hiring a room full of specialists.",
  },
  {
    question: "Can I start for free?",
    answer:
      "Yes. OpenOps offers a free tier so you can experience the platform before committing. No credit card required.",
  },
];

export function Faqs() {
  return (
    <section className="py-20">
      <h2 className="mb-12 text-center text-3xl font-bold tracking-tight">
        Frequently Asked Questions
      </h2>
      <div className="mx-auto max-w-2xl">
        <Accordion>
          {faqs.map((faq) => (
            <AccordionItem key={faq.question} value={faq.question}>
              <AccordionTrigger>{faq.question}</AccordionTrigger>
              <AccordionContent>{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
