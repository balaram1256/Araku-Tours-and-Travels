"use client";

import { useEffect, useRef, useState } from "react";
import ArakuImage from "@/components/araku-image";
import { gsap } from "@/lib/gsap-config";
import Reveal from "@/components/ui/reveal";
import MagneticButton from "@/components/ui/magnetic-button";
import AccordionItem from "@/components/ui/accordion-item";
import TiltCard from "@/components/ui/tilt-card";
import { contact, official } from "@/lib/araku";

const ACCORDION_ITEMS = [
  {
    "title": "Which Araku tour should I choose?",
    "body": "Take the day tour for caves, coffee estates and gardens. Stay overnight to add Chaparai or extend your trip to Lambasingi."
  },
  {
    "title": "What is included in a tour?",
    "body": "Featured Araku tours include AC transport, tolls and parking. Overnight packages include a hotel stay. Meals, entry fees and activities are separate."
  },
  {
    "title": "When should I visit Araku Valley?",
    "body": "October through February brings cooler weather and misty mornings. From July through September, monsoon rains turn the hills green and fill the waterfalls."
  },
  {
    "title": "How do I book my trip?",
    "body": "Share your dates, group size and pickup point with the Visakhapatnam team. They can confirm the route, vehicle, stay and quote."
  }
];

export default function LetsDrive() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageCardRef = useRef<HTMLDivElement>(null);
  const [openIndex, setOpenIndex] = useState(2);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!imageCardRef.current) return;
      gsap.fromTo(
        imageCardRef.current,
        { opacity: 0, y: 50, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: imageCardRef.current,
            start: "top 90%",
            toggleActions: "play none none none",
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="lets-drive" className="mx-auto max-w-7xl px-4 pb-16 md:px-10 md:pb-24">
      <div className="relative overflow-hidden rounded-4xl border border-border-subtle bg-gradient-to-b from-[#FAFDF6] to-white py-8 md:py-12">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent-green/20 blur-[100px]"
        />

        <div className="relative mb-10 flex items-end justify-between px-6 md:mb-12 md:px-10">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-text-muted">
              Trip Planning
            </p>
            <h2 className="mt-3 font-display text-2xl font-bold leading-[1.05] md:text-4xl lg:text-5xl">
              Plan your trip to Araku
            </h2>
          </Reveal>
          <MagneticButton
            href={official("/hotel-booking")}
            className="hidden shrink-0 bg-accent-green px-5 py-2.5 text-xs font-semibold text-text-primary md:inline-flex md:px-6 md:py-3 md:text-sm"
          >
            Browse Hotels & Resorts
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path
                d="M1 7H13M13 7L8 2M13 7L8 12"
                stroke="#0B0F0D"
                strokeWidth="1.3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </MagneticButton>
        </div>

        <div className="relative grid grid-cols-1 gap-8 px-6 lg:grid-cols-2 lg:items-start lg:gap-10 lg:px-10">
          <div ref={imageCardRef}>
            <TiltCard className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.12)] md:rounded-[2rem]">
              <ArakuImage
                src="/travel-images/fc1d3bb67539b24e1f0a73cf4f603488.jpg" photo="araku-coffee-wooden-bridge.jpg"
                alt="Araku coffee country"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 text-xs font-medium backdrop-blur md:left-5 md:top-5 md:px-4 md:py-2">
                <span className="h-1.5 w-1.5 rounded-full bg-accent-green" />
                Nature
              </div>

              <button
                onClick={() => window.location.assign(official("/araku-valley-tourism"))}
                aria-label="Read the Araku Valley travel guide"
                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 transition-transform hover:scale-110 md:right-5 md:top-5 md:h-12 md:w-12"
              >
                <span className="absolute inset-0 animate-ping rounded-full bg-white/60 [animation-duration:2s]" />
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="relative">
                  <path d="M5 3L13 8L5 13V3Z" fill="#0B0F0D" />
                </svg>
              </button>

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent p-4 pt-16 md:p-6 md:pt-24">
                <p className="font-display text-sm font-bold text-white md:text-base">
                  Frequently asked questions
                </p>
                <p className="mt-1 text-xs leading-relaxed text-white/85 md:text-sm">
                  Find the right itinerary and see what to expect before you book.
                </p>
              </div>
            </TiltCard>
          </div>

          <div>
            <div className="flex flex-col">
              {ACCORDION_ITEMS.map((item, i) => (
                <AccordionItem
                  key={item.title}
                  title={item.title}
                  body={item.body}
                  index={i}
                  isOpen={openIndex === i}
                  isLast={i === ACCORDION_ITEMS.length - 1}
                  onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
                />
              ))}
            </div>
            <MagneticButton
              href={contact}
              className="mt-6 w-full justify-center bg-accent-green px-6 py-3 text-sm font-semibold text-text-primary md:hidden"
            >
              Talk to the Local Team
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path
                  d="M1 7H13M13 7L8 2M13 7L8 12"
                  stroke="#0B0F0D"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </MagneticButton>
          </div>
        </div>
      </div>

    </section>
  );
}
