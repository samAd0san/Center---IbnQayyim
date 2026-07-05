import { GraduationCap, BadgeCheck } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { PersonAvatar } from "@/components/ui/person-avatar";
import { scholars } from "@/lib/site";

export function Scholars() {
  const featured = scholars.find((s) => s.featured)!;
  const others = scholars.filter((s) => !s.featured);

  return (
    <section id="scholars" className="bg-white py-16 md:py-24">
      <div className="container">
        <SectionHeading
          eyebrow="Our Scholars · Mudeer Ka Ta'ruf"
          title="Guided by qualified scholars"
          subtitle="Under the supervision of graduates of well-known Salafi institutions."
        />

        {/* Featured principal */}
        <Reveal className="mt-14">
          <div className="grid items-center gap-8 rounded-4xl border border-border bg-cream p-6 shadow-soft md:grid-cols-[280px_1fr] md:gap-12 md:p-10">
            <PersonAvatar gender={featured.gender} className="mx-auto w-56 md:w-full" />
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary">
                {featured.role}
              </span>
              <h3 className="mt-4 text-3xl">{featured.name}</h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">{featured.bio}</p>
              {featured.credentials && (
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {featured.credentials.map((c) => (
                    <li key={c} className="flex items-start gap-2.5 rounded-xl bg-white p-3 text-sm shadow-sm">
                      <GraduationCap className="mt-0.5 size-4 shrink-0 text-secondary" />
                      <span className="text-foreground">{c}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </Reveal>

        {/* Other scholars */}
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {others.map((s, i) => (
            <Reveal key={s.key} delay={i * 0.1}>
              <div className="flex items-center gap-5 rounded-3xl border border-border bg-white p-6 shadow-soft">
                <PersonAvatar gender={s.gender} className="w-24 shrink-0" />
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-lg font-semibold">{s.name}</h4>
                    <BadgeCheck className="size-4 text-secondary" />
                  </div>
                  <p className="text-sm font-medium text-primary">{s.role}</p>
                  {s.bio && <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.bio}</p>}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
