import { Check, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { MihrabArch, StarMedallion, Lantern } from "@/components/illustrations";
import { about } from "@/lib/site";

export function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-white py-16 md:py-24">
      <div className="container grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Illustration side */}
        <Reveal className="relative">
          <div className="islamic-pattern relative aspect-[4/5] overflow-hidden rounded-4xl bg-gradient-primary shadow-card sm:aspect-[5/4] lg:aspect-[4/5]">
            <MihrabArch className="absolute left-1/2 top-6 h-[80%] -translate-x-1/2" color="#e0c25a" />
            <StarMedallion className="absolute right-6 top-6 size-24 opacity-30" color="#e0c25a" />
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
              <Lantern className="h-28 w-16" color="#e0c25a" />
            </div>
          </div>
          {/* Overlapping badge card */}
          <div className="absolute -bottom-6 -right-2 w-56 rounded-2xl border border-border bg-white p-5 shadow-card sm:right-6">
            <p className="font-display text-2xl font-bold text-primary">{about.badge.title}</p>
            <p className="mt-1 text-sm text-muted-foreground">{about.badge.subtitle}</p>
          </div>
        </Reveal>

        {/* Copy side */}
        <div>
          <SectionHeading
            align="left"
            eyebrow={about.eyebrow}
            title={about.title}
            className="max-w-full"
          />
          <div className="mt-6 space-y-4">
            {about.body.map((p) => (
              <Reveal key={p.slice(0, 20)}>
                <p className="text-base leading-relaxed text-muted-foreground md:text-lg">{p}</p>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {about.highlights.map((h) => (
                <li key={h} className="flex items-start gap-3">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
                    <Check className="size-4" />
                  </span>
                  <span className="text-sm text-foreground">{h}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal>
            <Button href="#courses" variant="primary" className="mt-9 group">
              Explore our departments
              <ChevronRight className="transition-transform group-hover:translate-x-0.5" />
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
