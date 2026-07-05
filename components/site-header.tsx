"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp, faInstagram, faFacebookF } from "@fortawesome/free-brands-svg-icons";
import { cn } from "@/lib/utils";
import { nav, contact, site } from "@/lib/site";
import { Button } from "@/components/ui/button";

const socials = [
  { icon: faWhatsapp, href: contact.social.whatsapp, label: "WhatsApp" },
  { icon: faInstagram, href: contact.social.instagram, label: "Instagram" },
  { icon: faFacebookF, href: contact.social.facebook, label: "Facebook" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top utility bar */}
      <div className="hidden bg-primary-900 text-white/85 md:block">
        <div className="container flex h-10 items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <Phone className="size-3.5 text-secondary" />
            <a href={`tel:${contact.phones[0].replace(/\s/g, "")}`} className="hover:text-white">
              {contact.phones[0]}
            </a>
            <span className="text-white/30">·</span>
            <span className="text-white/60">Admissions open for {site.admissionsSession}</span>
          </div>
          <div className="flex items-center gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="text-white/70 transition-colors hover:text-secondary"
              >
                <FontAwesomeIcon icon={s.icon} className="size-3.5" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div
        className={cn(
          "w-full transition-all duration-500",
          scrolled ? "glass-nav shadow-soft" : "bg-white",
        )}
      >
        <div className="container flex h-16 items-center justify-between gap-3 md:h-20">
          <Link href="#home" className="flex min-w-0 items-center gap-3">
            <Image src={site.logo} alt={site.name} width={48} height={48} className="size-11 shrink-0 object-contain md:size-12" />
            <span className="hidden min-w-0 leading-tight sm:block">
              <span className="block truncate font-display text-base font-bold text-primary md:text-lg">Markaz Ibn e Qayyim</span>
              <span className="block truncate text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                Al Jawziyyah · Hyderabad
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group relative text-sm font-semibold text-foreground transition-colors hover:text-primary"
              >
                {item.label}
                <span className="absolute -bottom-1.5 left-0 h-0.5 w-0 bg-secondary transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-3">
            <Button href="#contact" size="sm" variant="primary" className="hidden sm:inline-flex">
              Enroll Now
            </Button>
            <button
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={open}
              className="grid size-10 place-items-center rounded-lg text-primary lg:hidden"
            >
              {open ? <X className="size-6" /> : <Menu className="size-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="max-h-[calc(100dvh_-_4rem)] overflow-y-auto overscroll-contain border-t border-border bg-white lg:hidden">
            <nav className="container flex flex-col py-3">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-border/60 py-3 text-sm font-semibold text-foreground last:border-0 hover:text-primary"
                >
                  {item.label}
                </Link>
              ))}
              <Button
                href="#contact"
                variant="primary"
                onClick={() => setOpen(false)}
                className="mt-4 w-full"
              >
                Enroll Now
              </Button>
              <div className="-ml-2 flex items-center gap-2 py-3">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className="grid size-10 place-items-center rounded-lg text-primary transition-colors hover:bg-cream"
                  >
                    <FontAwesomeIcon icon={s.icon} className="size-5" />
                  </a>
                ))}
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
