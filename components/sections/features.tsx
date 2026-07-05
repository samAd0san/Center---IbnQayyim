import { BookMarked, GraduationCap, Landmark, UserRound, Hourglass, Award } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { features } from "@/lib/site";

const icons = {
  "book-quran": BookMarked,
  graduation: GraduationCap,
  mosque: Landmark,
  "female-teacher": UserRound,
  hourglass: Hourglass,
  certificate: Award,
} as const;

export function Features() {
  return (
    <section className="bg-cream py-16 md:py-24">
      <div className="container">
        <SectionHeading
          eyebrow="Why Choose Us · Khusoosiyaat"
          title="Why learn at Markaz Ibn e Qayyim?"
          subtitle="Authentic knowledge, qualified teachers, and a nurturing environment for students of every age."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => {
            const Icon = icons[f.icon as keyof typeof icons];
            return (
              <Reveal key={f.title} delay={(i % 3) * 0.08}>
                <div className="group flex h-full gap-5 rounded-3xl border border-border bg-white p-7 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-card">
                  <div className="grid size-14 shrink-0 place-items-center rounded-2xl bg-primary/10 text-primary transition-all duration-500 group-hover:bg-primary group-hover:text-white">
                    <Icon className="size-7" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">{f.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.body}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
