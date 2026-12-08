"use client";

import { WorldMap } from "@/components/ui/map";
import Reveal from "@/components/ui/reveal";
import { official } from "@/lib/araku";

export default function TravelNetwork() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24 md:px-10">
      <Reveal className="mx-auto mb-12 max-w-2xl text-center">
        <p className="text-sm font-medium text-accent-green">
          Eastern Ghats
        </p>
        <h2 className="mt-2 font-display text-3xl font-bold md:text-4xl lg:text-5xl">
          From Vizag to the Hills
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-text-muted md:text-base">
          Explore private cab routes from Visakhapatnam to Araku Valley, Lambasingi and Maredumilli.
        </p>
      </Reveal>

      <WorldMap
        lineColor="#B6FF3C"
        regional
        loop={false}
        dots={[
          { start: { lat: 17.69, lng: 83.22, label: "Vizag", labelDir: "w" }, end: { lat: 18.33, lng: 82.88, label: "Araku Valley" } },
          { start: { lat: 17.69, lng: 83.22, label: "Vizag", labelDir: "w" }, end: { lat: 17.82, lng: 82.49, label: "Lambasingi" } },
          { start: { lat: 17.69, lng: 83.22, label: "Vizag", labelDir: "w" }, end: { lat: 17.60, lng: 81.72, label: "Maredumilli" } },
        ]}
      />
      <div className="mt-4 flex flex-wrap justify-center gap-3 text-sm">
        {["Araku Valley", "Lambasingi", "Maredumilli", "Vanjangi"].map((name) => (
          <a key={name} href={official("/" + name.toLowerCase().replace(" ", "-") + "-tourism")} className="rounded-full border border-border-subtle px-4 py-2 hover:bg-accent-green">{name}</a>
        ))}
      </div>
    </section>
  );
}
