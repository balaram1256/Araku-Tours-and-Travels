"use client";

import { useRef, useState, MouseEvent, useEffect } from "react";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { gsap } from "@/lib/gsap-config";
import { Chip } from "@/components/ui/pill";
import MagneticButton from "@/components/ui/magnetic-button";
import { useToast } from "@/components/ui/toast";
import { whatsapp } from "@/lib/araku";
import clsx from "clsx";

const TRIP_TYPES = ["Day Trip", "Overnight", "Multi-Day", "Hotel Stay"];
const FILTER_CHIPS = ["Araku Valley", "Vizag", "Lambasingi", "Maredumilli"];

export default function SearchWidget() {
  const cardRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState(0);
  const [activeChip, setActiveChip] = useState<number | null>(null);
  const [location, setLocation] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("");
  const { showToast } = useToast();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [4, -4]), {
    stiffness: 200,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-4, 4]), {
    stiffness: 200,
    damping: 20,
  });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y: 40, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 95%",
            toggleActions: "play none none none",
          },
        }
      );
    }, wrapRef);
    return () => ctx.revert();
  }, []);

  const handleSearch = () => {
    const destination = location.trim() || (activeChip === null ? "" : FILTER_CHIPS[activeChip]);
    if (!destination) {
      showToast("Please enter a destination to search!", "warning", "📍");
      return;
    }
    if (checkIn && checkOut && checkOut < checkIn) {
      showToast("Choose a return date on or after your departure.", "warning");
      return;
    }
    const dates = [checkIn && "Departure: " + checkIn, checkOut && "Return: " + checkOut].filter(Boolean);
    window.location.href = whatsapp([
      "Hello, I’d like to enquire about a trip with Araku Tours & Travels.",
      "Destination: " + destination,
      "Trip type: " + TRIP_TYPES[activeTab],
      ...dates,
      guests.trim() && "Travelers: " + guests.trim(),
    ].filter(Boolean).join("\n"));
  };

  return (
    <div ref={wrapRef} className="w-full max-w-6xl">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformPerspective: 1200 }}
        className="glass w-full rounded-3xl border border-white/40 p-4 shadow-floating md:p-6"
      >
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <h2 id="plan-trip-title" className="font-display text-lg font-bold md:text-2xl">
            Plan your Araku trip
          </h2>
          <div className="flex flex-wrap items-center gap-1 rounded-full border border-border-subtle bg-white/60 p-1">
            {TRIP_TYPES.map((tab, i) => (
              <button
                key={tab}
                onClick={() => setActiveTab(i)}
                className={clsx(
                  "rounded-full px-3 py-1.5 text-xs font-medium transition-colors duration-300 md:px-4 md:py-2 md:text-sm",
                  activeTab === i
                    ? "bg-text-primary text-white"
                    : "text-text-primary hover:text-text-muted"
                )}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-4 md:gap-4">
          <Field
            label="Location"
            placeholder="Type the destination"
            value={location}
            onChange={setLocation}
          />
          <Field
            label="Departure"
            placeholder="Add date"
            type="date"
            value={checkIn}
            onChange={setCheckIn}
          />
          <Field
            label="Return"
            placeholder="Add date"
            type="date"
            value={checkOut}
            onChange={setCheckOut}
          />
          <Field
            label="Participants"
            placeholder="Add guests"
            value={guests}
            onChange={setGuests}
          />
        </div>

        <div className="mt-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-medium text-text-muted">Destinations:</span>
            {FILTER_CHIPS.map((chip, i) => (
              <Chip
                key={chip}
                active={activeChip === i}
                onClick={() => setActiveChip(i)}
              >
                {chip}
              </Chip>
            ))}
          </div>

          <MagneticButton
            onClick={handleSearch}
            className="w-full bg-accent-green px-6 py-3 text-sm font-semibold text-text-primary md:w-auto"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <circle cx="7" cy="7" r="5" stroke="#0B0F0D" strokeWidth="1.5" />
              <path
                d="M11 11L14.5 14.5"
                stroke="#0B0F0D"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
            Enquire on WhatsApp
          </MagneticButton>
        </div>
      </motion.div>
    </div>
  );
}

function Field({
  label,
  placeholder,
  type = "text",
  value,
  onChange,
}: {
  label: string;
  placeholder: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <label className="flex min-w-0 flex-col gap-1.5">
      <span className="text-xs font-medium text-text-muted">{label}</span>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="min-w-0 rounded-xl border border-border-subtle bg-white/70 px-3 py-2.5 text-sm text-text-primary outline-none transition-colors placeholder:text-text-muted focus:border-text-primary"
      />
    </label>
  );
}
