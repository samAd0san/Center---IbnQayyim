import { Check, Clock, Users, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { courseArt } from "@/components/illustrations";
import { courses } from "@/lib/site";

export function Courses() {
  return (
    <section id="courses" className="bg-white py-16 md:py-24">
      <div className="container">
        <SectionHeading
          eyebrow="Our Departments · Shobe Jaat"
          title="Courses upon the Quran & Sunnah"
          subtitle="Structured programs for every age — taught by certified teachers, with dedicated female instructors for our sisters."
        />

        <div className="mt-14 grid gap-7 sm:grid-cols-2">
          {courses.map((course, i) => {
            const Art = courseArt[course.illustration as keyof typeof courseArt];
            return (
              <Reveal key={course.key} delay={(i % 2) * 0.1}>
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-white shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-card">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <div className="h-full w-full transition-transform duration-700 group-hover:scale-105">
                      <Art className="h-full w-full" />
                    </div>
                    <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-primary shadow-sm backdrop-blur">
                      {course.mode}
                    </span>
                    {course.arabic && (
                      <span className="absolute right-4 top-3 font-arabic text-2xl text-primary/70" dir="rtl">
                        {course.arabic}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-6 md:p-7">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-muted-foreground">
                      <span className="inline-flex items-center gap-1.5">
                        <Users className="size-3.5 text-secondary" /> {course.audience}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="size-3.5 text-secondary" /> {course.age}
                      </span>
                    </div>

                    <h3 className="mt-3 text-2xl transition-colors group-hover:text-primary">{course.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{course.description}</p>

                    <ul className="mt-4 space-y-2">
                      {course.features.map((f) => (
                        <li key={f} className="flex items-center gap-2 text-sm text-foreground">
                          <Check className="size-4 shrink-0 text-primary" /> {f}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
                      <span className="text-xs font-medium text-muted-foreground">{course.schedule}</span>
                      <Button href="#contact" variant="outline" size="sm" className="group/btn">
                        Enrol
                        <ChevronRight className="transition-transform group-hover/btn:translate-x-0.5" />
                      </Button>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
