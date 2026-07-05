import { Eye, Target, BookOpen } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";
import { purpose } from "@/lib/site";

const icons = { eye: Eye, target: Target, "book-open": BookOpen } as const;

export function Purpose() {
  return (
    <section className="bg-cream py-16 md:py-24">
      <div className="container">
        <SectionHeading
          eyebrow={purpose.eyebrow}
          title={purpose.title}
          subtitle="The Markaz was founded to carry the pure teachings of the Quran and Sunnah — upon the understanding of the Salaf — to every seeker of knowledge."
        />

        <div className="mt-12 grid gap-6 md:mt-14 md:grid-cols-3 lg:gap-8">
          {purpose.cards.map((card, i) => {
            const Icon = icons[card.icon as keyof typeof icons];
            const highlighted = card.highlighted;
            return (
              <Reveal key={card.key} delay={i * 0.1}>
                <div
                  className={cn(
                    "group h-full rounded-3xl border p-6 transition-all duration-500 lg:p-8",
                    highlighted
                      ? "islamic-pattern-gold border-primary-700 bg-gradient-primary text-white shadow-card"
                      : "border-border bg-white shadow-soft hover:-translate-y-1 hover:shadow-card",
                  )}
                >
                  <div
                    className={cn(
                      "grid size-14 place-items-center rounded-2xl transition-transform duration-500 group-hover:scale-110",
                      highlighted ? "bg-white/10 text-secondary" : "bg-primary/10 text-primary",
                    )}
                  >
                    <Icon className="size-7" />
                  </div>
                  <h3 className={cn("mt-6 text-xl", highlighted && "text-white")}>{card.title}</h3>
                  <p
                    className={cn(
                      "mt-3 text-sm leading-relaxed",
                      highlighted ? "text-white/80" : "text-muted-foreground",
                    )}
                  >
                    {card.body}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
