"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";
import { faqs } from "@/lib/site";

export function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section className="bg-cream py-16 md:py-24">
      <div className="container max-w-3xl">
        <SectionHeading eyebrow="F.A.Q" title="Frequently asked questions" />

        <div className="mt-10 space-y-4 md:mt-12">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <div
                key={item.q}
                className={cn(
                  "overflow-hidden rounded-2xl border transition-all",
                  isOpen ? "border-primary/30 bg-white shadow-card" : "border-border bg-white shadow-soft",
                )}
              >
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="flex w-full cursor-pointer items-center justify-between gap-3 px-5 py-4 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary/40 sm:gap-4 sm:px-6 sm:py-5"
                >
                  <span
                    className={cn(
                      "min-w-0 break-words font-display text-base font-semibold transition-colors sm:text-lg",
                      isOpen ? "text-primary" : "text-foreground",
                    )}
                  >
                    {item.q}
                  </span>
                  <Plus
                    className={cn(
                      "size-5 shrink-0 text-primary transition-transform duration-300",
                      isOpen && "rotate-45",
                    )}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <p className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground sm:px-6 md:text-base">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
