import Image from "next/image";
import { ChevronRight, CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { StarMedallion, Lantern } from "@/components/illustrations";
import { cn } from "@/lib/utils";
import { hero, site } from "@/lib/site";

/** Self-contained, responsive logo medallion (scales with its container). */
function LogoMedallion({ className }: { className?: string }) {
  return (
    <div className={cn("relative aspect-square", className)}>
      <div className="absolute inset-0 rounded-full border border-secondary/30" />
      <div className="absolute inset-[6%] rounded-full border border-secondary/20" />
      <StarMedallion className="absolute inset-0 size-full animate-spin-slow opacity-30" color="#e0c25a" />
      <div className="absolute inset-[20%] grid place-items-center rounded-full bg-white/95 shadow-2xl">
        <Image
          src={site.logo}
          alt={site.name}
          width={260}
          height={260}
          priority
          className="size-[72%] object-contain"
        />
      </div>
      <div className="absolute right-[2%] top-[6%] animate-float">
        <Lantern className="h-16 w-9 drop-shadow-xl sm:h-20 sm:w-12" color="#e0c25a" />
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-gradient-primary text-white">
      {/* textured pattern + glows */}
      <div className="islamic-pattern-gold absolute inset-0 opacity-70" />
      <div className="absolute -left-24 -top-24 size-96 rounded-full bg-primary-400/20 blur-3xl" />
      <div className="absolute -bottom-32 right-0 size-[28rem] rounded-full bg-secondary/10 blur-3xl" />
      {/* decorative stars — only on large screens where they can't collide with text */}
      <StarMedallion className="absolute right-[6%] top-[12%] hidden size-40 opacity-20 lg:block" color="#e0c25a" />
      <StarMedallion className="absolute bottom-[10%] left-[4%] hidden size-28 opacity-10 lg:block" color="#e0c25a" />

      <div className="container relative grid items-center gap-10 py-14 sm:py-16 md:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:py-28">
        {/* Left — copy */}
        <div className="text-center lg:text-left">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-secondary/40 bg-white/5 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-secondary-200 backdrop-blur sm:text-xs">
              <span className="size-1.5 rounded-full bg-secondary" />
              {hero.eyebrow}
            </span>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="mt-6 font-arabic text-2xl text-secondary-200 sm:text-3xl md:text-4xl" dir="rtl">
              {site.nameArabic}
            </p>
          </Reveal>

          <Reveal delay={0.12}>
            <h1 className="mx-auto mt-3 max-w-xl text-white lg:mx-0">{hero.title}</h1>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-white/75 md:text-lg lg:mx-0">
              {hero.intro}
            </p>
          </Reveal>

          <Reveal delay={0.28}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <Button href={hero.primaryCta.href} variant="gold" size="lg" className="group">
                {hero.primaryCta.label}
                <ChevronRight className="transition-transform group-hover:translate-x-0.5" />
              </Button>
              <Button href={hero.secondaryCta.href} variant="outline-light" size="lg">
                {hero.secondaryCta.label}
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.36}>
            <div className="mt-8 inline-flex items-center gap-3 rounded-xl border border-white/15 bg-white/5 px-4 py-3 backdrop-blur">
              <CalendarDays className="size-5 shrink-0 text-secondary" />
              <span className="text-sm text-white/85">{hero.badge}</span>
            </div>
          </Reveal>

          {/* Medallion — mobile & tablet (centered, non-overlapping) */}
          <Reveal delay={0.2} className="lg:hidden">
            <LogoMedallion className="mx-auto mt-12 w-full max-w-[240px] sm:max-w-[280px]" />
          </Reveal>
        </div>

        {/* Medallion — desktop column */}
        <Reveal delay={0.2} className="hidden lg:block">
          <LogoMedallion className="mx-auto w-full max-w-md" />
        </Reveal>
      </div>

      {/* bottom fade into page */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white/10 to-transparent" />
    </section>
  );
}
