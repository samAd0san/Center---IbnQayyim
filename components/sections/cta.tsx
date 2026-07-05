import { ChevronRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { StarMedallion } from "@/components/illustrations";
import { contact, site } from "@/lib/site";

export function Cta() {
  return (
    <section className="bg-white py-8 md:py-14">
      <div className="container">
        <Reveal>
          <div className="islamic-pattern-gold relative overflow-hidden rounded-4xl bg-gradient-primary px-6 py-14 text-center text-white shadow-card sm:px-10 md:px-16 md:py-20">
            <StarMedallion className="pointer-events-none absolute -right-10 -top-10 size-40 opacity-20 sm:size-48" color="#e0c25a" />
            <StarMedallion className="pointer-events-none absolute -bottom-12 -left-8 size-32 opacity-10 sm:size-40" color="#e0c25a" />

            <div className="relative z-10">
              <span className="inline-flex items-center gap-2 rounded-full border border-secondary/40 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-secondary-200">
                Limited Seats · Admissions {site.admissionsSession}
              </span>
              <h2 className="mx-auto mt-5 max-w-2xl text-white">
                Enrol now — new classes begin {site.sessionStart}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-white/80">
                Give your children — and yourself — the gift of authentic sacred knowledge upon the Quran and Sunnah.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button href="#contact" variant="gold" size="lg" className="group w-full sm:w-auto">
                  Enrol Now
                  <ChevronRight className="transition-transform group-hover:translate-x-0.5" />
                </Button>
                <a
                  href={`tel:${contact.phones[0].replace(/\s/g, "")}`}
                  className="inline-flex items-center justify-center gap-2 py-2.5 text-sm font-semibold text-white/90 transition-colors hover:text-secondary-200"
                >
                  <Phone className="size-4" /> {contact.phones[0]}
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
