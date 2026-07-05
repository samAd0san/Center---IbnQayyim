import { Quote } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { PersonAvatar } from "@/components/ui/person-avatar";
import { testimonials } from "@/lib/site";

export function Testimonials() {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="container">
        <SectionHeading
          eyebrow="Testimonials"
          title="Words from our community"
          subtitle="Students and parents on their experience at the Markaz."
        />

        <div className="mt-14 grid gap-7 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1}>
              <figure className="relative flex h-full flex-col rounded-3xl border border-border bg-cream p-8 shadow-soft md:p-10">
                <Quote className="size-10 text-secondary/40" />
                <blockquote className="mt-4 flex-1 text-base leading-relaxed text-foreground md:text-lg">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-4 border-t border-border pt-6">
                  <PersonAvatar gender={t.gender} className="size-14 shrink-0" />
                  <div>
                    <div className="font-semibold text-primary">{t.name}</div>
                    <div className="text-sm text-muted-foreground">{t.role}</div>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
