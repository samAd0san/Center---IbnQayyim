"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { MapPin, Phone, MessageCircle, Navigation, Send } from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp, faInstagram, faFacebookF } from "@fortawesome/free-brands-svg-icons";
import { SectionHeading } from "@/components/ui/section-heading";
import { ButtonEl } from "@/components/ui/button";
import { contact, site } from "@/lib/site";

const ContactMap = dynamic(() => import("@/components/contact-map"), {
  ssr: false,
  loading: () => <div className="grid h-full w-full place-items-center bg-tertiary text-sm text-muted-foreground">Loading map…</div>,
});

const infoCards = [
  {
    icon: MapPin,
    title: "Our Address",
    lines: [contact.address.line1, contact.address.line2, contact.address.line3],
  },
  {
    icon: Phone,
    title: "Phone",
    lines: contact.phones,
  },
  {
    icon: MessageCircle,
    title: "Connect",
    lines: [`@${contact.social.handle}`, "WhatsApp · Instagram · Facebook"],
  },
];

export function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", subject: "", message: "" });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = encodeURIComponent(
      `Assalamu alaikum, I would like to enquire about admissions.\n\nName: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email}\nSubject: ${form.subject}\n\n${form.message}`,
    );
    window.open(`https://wa.me/${contact.whatsapp}?text=${text}`, "_blank");
  };

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  return (
    <section id="contact" className="bg-white py-16 md:py-24">
      <div className="container">
        <SectionHeading
          eyebrow="Contact Us"
          title="Visit us or reach out"
          subtitle="We would be glad to help you enrol or answer any questions about our programs."
        />

        {/* Info cards */}
        <div className="mt-10 grid gap-6 md:mt-14 md:grid-cols-3">
          {infoCards.map((c) => (
            <div key={c.title} className="flex gap-4 rounded-3xl border border-border bg-cream p-6 shadow-soft">
              <div className="grid size-12 shrink-0 place-items-center rounded-2xl bg-primary text-white">
                <c.icon className="size-6" />
              </div>
              <div className="min-w-0">
                <h4 className="font-semibold">{c.title}</h4>
                {c.lines.map((l) => (
                  <p key={l} className="text-sm break-words text-muted-foreground">{l}</p>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          {/* Form */}
          <div className="rounded-4xl border border-border bg-white p-6 shadow-card md:p-9">
            <h3 className="text-2xl">Feel free to contact us</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Fill in your details and we&apos;ll continue the conversation on WhatsApp.
            </p>
            <form onSubmit={onSubmit} className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Name" required value={form.name} onChange={set("name")} />
                <Field label="Phone" required type="tel" value={form.phone} onChange={set("phone")} />
                <Field label="Email" type="email" value={form.email} onChange={set("email")} />
                <Field label="Subject" value={form.subject} onChange={set("subject")} />
              </div>
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-foreground">Message</span>
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={set("message")}
                  className="w-full rounded-xl border border-input bg-white px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </label>
              <ButtonEl type="submit" variant="primary" size="lg" className="w-full sm:w-auto">
                Send Message <Send className="size-4" />
              </ButtonEl>
            </form>
          </div>

          {/* Map */}
          <div className="flex flex-col overflow-hidden rounded-4xl border border-border shadow-card">
            <div className="relative min-h-[320px] flex-1">
              <ContactMap />
            </div>
            <a
              href={contact.directionsUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between gap-3 bg-primary px-5 py-4 text-white transition-colors hover:bg-primary-800 sm:px-6"
            >
              <span className="flex min-w-0 items-center gap-3">
                <Navigation className="size-5 shrink-0 text-secondary-200" />
                <span className="text-sm font-semibold">Get directions on Google Maps</span>
              </span>
              <span className="shrink-0 text-secondary-200">→</span>
            </a>
          </div>
        </div>

        {/* Social row */}
        <div className="mt-8 flex items-center justify-center gap-4">
          {[
            { icon: faWhatsapp, href: contact.social.whatsapp },
            { icon: faInstagram, href: contact.social.instagram },
            { icon: faFacebookF, href: contact.social.facebook },
          ].map((s, i) => (
            <a
              key={i}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="grid size-11 place-items-center rounded-full bg-primary/10 text-primary transition-colors hover:bg-primary hover:text-white"
            >
              <FontAwesomeIcon icon={s.icon} className="size-5" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  required,
  type = "text",
  value,
  onChange,
}: {
  label: string;
  required?: boolean;
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-foreground">
        {label} {required && <span className="text-primary">*</span>}
      </span>
      <input
        type={type}
        required={required}
        value={value}
        onChange={onChange}
        className="w-full rounded-xl border border-input bg-white px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
      />
    </label>
  );
}
