import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp, faInstagram, faFacebookF } from "@fortawesome/free-brands-svg-icons";
import { nav, contact, courses, site } from "@/lib/site";

const socials = [
  { icon: faWhatsapp, href: contact.social.whatsapp, label: "WhatsApp" },
  { icon: faInstagram, href: contact.social.instagram, label: "Instagram" },
  { icon: faFacebookF, href: contact.social.facebook, label: "Facebook" },
];

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-primary-950 text-white/75">
      <div className="islamic-pattern-gold absolute inset-0 opacity-40" />

      <div className="container relative grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div className="lg:col-span-1">
          <div className="flex items-center gap-3">
            <span className="grid size-12 place-items-center rounded-xl bg-white p-1.5">
              <Image src={site.logo} alt={site.name} width={44} height={44} className="object-contain" />
            </span>
            <span className="font-display text-lg font-bold text-white">Markaz Ibn e Qayyim</span>
          </div>
          <p className="mt-4 font-arabic text-xl text-secondary-200" dir="rtl">{site.nameArabic}</p>
          <p className="mt-3 text-sm leading-relaxed">{site.tagline}</p>
          <div className="mt-5 flex gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="grid size-10 place-items-center rounded-full bg-white/10 text-white/80 transition-colors hover:bg-secondary hover:text-primary-950"
              >
                <FontAwesomeIcon icon={s.icon} className="size-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <FooterCol title="Quick Links">
          {nav.map((n) => (
            <FooterLink key={n.href} href={n.href}>{n.label}</FooterLink>
          ))}
        </FooterCol>

        {/* Departments */}
        <FooterCol title="Departments">
          {courses.map((c) => (
            <FooterLink key={c.key} href="#courses">{c.title}</FooterLink>
          ))}
        </FooterCol>

        {/* Contact */}
        <div>
          <h4 className="mb-4 font-display text-base font-semibold text-white">Reach Us</h4>
          <p className="flex items-start gap-2.5 text-sm">
            <MapPin className="mt-0.5 size-4 shrink-0 text-secondary" />
            <span>{contact.address.full}</span>
          </p>
          <div className="mt-4 space-y-2">
            {contact.phones.map((p) => (
              <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className="flex items-center gap-2.5 text-sm hover:text-white">
                <Phone className="size-4 shrink-0 text-secondary" /> {p}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="container flex flex-col items-center justify-between gap-2 py-5 text-xs text-white/50 sm:flex-row">
          <p>© {2026} {site.name}. All rights reserved.</p>
          <p>Established {site.established} · Upon the Manhaj of the Salaf</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className="mb-4 font-display text-base font-semibold text-white">{title}</h4>
      <ul className="space-y-2.5">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="inline-flex items-center gap-2 text-sm transition-colors hover:text-secondary">
        <span className="size-1.5 rounded-full bg-secondary/60" />
        {children}
      </Link>
    </li>
  );
}
