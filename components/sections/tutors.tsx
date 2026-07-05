import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { PersonAvatar } from "@/components/ui/person-avatar";
import { tutors } from "@/lib/site";

export function Tutors() {
  return (
    <section className="bg-cream py-16 md:py-24">
      <div className="container">
        <SectionHeading
          eyebrow="Our Teachers · Asateza"
          title="Good education starts with great teachers"
          subtitle="A dedicated team of male and female instructors, each specialising in their field."
        />

        <div className="mt-14 grid grid-cols-2 gap-5 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
          {tutors.map((t, i) => (
            <Reveal key={t.name} delay={(i % 4) * 0.07} className="h-full">
              <div className="group flex h-full flex-col rounded-3xl border border-border bg-white p-5 text-center shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-card sm:p-6">
                <PersonAvatar
                  gender={t.gender}
                  tone="green"
                  className="mx-auto w-24 transition-transform duration-500 group-hover:scale-105 sm:w-28"
                />
                <h4 className="mt-4 text-balance break-words text-base font-semibold leading-tight">{t.name}</h4>
                <p className="mt-1 break-words text-sm text-primary">{t.role}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="mx-auto mt-8 max-w-xl text-center text-xs text-muted-foreground">
          Teacher roster is being finalised — names and specialisations will be confirmed for the {" "}
          new session.
        </p>
      </div>
    </section>
  );
}
