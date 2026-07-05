import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Purpose } from "@/components/sections/purpose";
import { Courses } from "@/components/sections/courses";
import { Features } from "@/components/sections/features";
import { Stats } from "@/components/sections/stats";
import { Scholars } from "@/components/sections/scholars";
import { Tutors } from "@/components/sections/tutors";
import { Testimonials } from "@/components/sections/testimonials";
import { Faq } from "@/components/sections/faq";
import { Cta } from "@/components/sections/cta";
import { Contact } from "@/components/sections/contact";
import { SiteFooter } from "@/components/site-footer";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <About />
        <Purpose />
        <Courses />
        <Features />
        <Stats />
        <Scholars />
        <Tutors />
        <Testimonials />
        <Faq />
        <Cta />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
