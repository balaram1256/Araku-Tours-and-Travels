"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap-config";
import Image from "next/image";
import { official, packages } from "@/lib/araku";

const SCENES = [
  {
    image: "/madagada/sunrise.webp",
    title: "Madagada Viewpoint",
    alt: "Illustration of sunrise over a blanket of clouds in the Eastern Ghats",
  },
  {
    image: "/madagada/dhimsa-aerial.webp",
    title: "Dhimsa Dance",
    alt: "Overhead illustration of Dhimsa dancers forming a curved line in a village clearing",
  },
  {
    image: "/madagada/ridge-viewpoint.webp",
    title: "Madagada Ridge View",
    alt: "Aerial illustration of a grassy ridge trail overlooking misty hills",
  },
];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const storyRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      const story = storyRef.current;
      if (!story) return;
      const shots = story.querySelectorAll("[data-hero-shot]");
      const photos = story.querySelectorAll("[data-hero-photo]");
      const titles = story.querySelectorAll("[data-hero-caption]");
      const clouds = story.querySelector("[data-hero-clouds]");
      const publishProgress = (progress: number) => {
        window.dispatchEvent(new CustomEvent("hero-scroll-progress", { detail: progress }));
      };

      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: () => (sectionRef.current?.offsetHeight ?? 0) > window.innerHeight ? "bottom bottom" : "top top",
          end: "+=240%",
          scrub: 1,
          pin: true,
          pinSpacing: true,
          onUpdate: (self) => publishProgress(self.progress),
          onLeaveBack: () => publishProgress(0),
        },
      });

      scrollTl
        .fromTo(photos[0], {
          scale: 1.26, yPercent: -7, rotation: -2, rotationX: 7, transformPerspective: 1300,
        }, {
          scale: 1.06, yPercent: 1, rotation: 0, rotationX: 0,
          duration: 0.34, ease: "none",
        }, 0)
        .fromTo(clouds, { scale: 1.1, autoAlpha: 1 }, {
          scale: 1.75, yPercent: 28, xPercent: -8, autoAlpha: 0,
          duration: 0.27, ease: "power1.in",
        }, 0)
        .to(contentRef.current, { y: -40, autoAlpha: 0, duration: 0.18 }, 0.10)
        .to(titles[0], { opacity: 0, y: -12, duration: 0.06 }, 0.31);

      const sceneStarts = [0.34, 0.72];
      sceneStarts.forEach((start, index) => {
        const scene = index + 1;
        const end = sceneStarts[index + 1] ?? 1;
        scrollTl
          .to(shots[scene], { autoAlpha: 1, duration: 0.08 }, start)
          .fromTo(photos[scene], {
            scale: 1.2, yPercent: 3, rotation: scene === 1 ? 2 : -3,
          }, {
            scale: 1.05, yPercent: 0, rotation: 0, duration: end - start, ease: "none",
          }, start)
          .fromTo(titles[scene], { y: 14, opacity: 0 }, {
            y: 0, opacity: 1, duration: 0.06,
          }, start + 0.05);

        if (end < 1) {
          scrollTl.to(titles[scene], { opacity: 0, y: -10, duration: 0.05 }, end - 0.05);
        }
      });

      return () => publishProgress(0);
    }, sectionRef);

    return () => motion.revert();
  }, []);

  return (
    <>
      <section
        id="home"
        ref={sectionRef}
        className="sticky top-0 z-0 min-h-[100svh] bg-white p-2 md:p-5 motion-reduce:static"
      >
        <div className="relative isolate flex min-h-[calc(100svh-1rem)] w-full items-center overflow-hidden rounded-[24px] bg-bg-dark px-5 pb-16 pt-28 sm:px-9 md:min-h-[calc(100svh-2.5rem)] md:rounded-[40px] lg:px-14 xl:px-20">
          <div ref={storyRef} className="pointer-events-none absolute inset-0">
            {SCENES.map((scene, index) => (
              <div
                key={scene.image}
                data-hero-shot={index}
                className={index ? "invisible absolute inset-0 opacity-0" : "absolute inset-0"}
              >
                <div data-hero-photo className="absolute inset-0">
                  <Image
                    src={scene.image}
                    alt={scene.alt}
                    fill
                    unoptimized
                    priority={index === 0}
                    loading={index === 0 ? undefined : "eager"}
                    sizes="100vw"
                    className="object-cover"
                  />
                </div>
                {index === 0 && (
                  <div data-hero-clouds aria-hidden="true" className="absolute inset-0 motion-reduce:hidden">
                    <Image
                      src="/madagada/cloud-flight.webp"
                      alt=""
                      fill
                      unoptimized
                      priority
                      sizes="100vw"
                      className="object-cover"
                    />
                  </div>
                )}
                <div className={index === 0
                  ? "absolute inset-0 bg-gradient-to-r from-[#0b160f]/95 via-[#0b160f]/65 to-[#0b160f]/30"
                  : "absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent"}
                />
                <div
                  data-hero-caption
                  className={index === 0
                    ? "absolute inset-x-5 top-[4.75rem] flex items-center justify-between gap-3 text-xs font-semibold text-white [text-shadow:0_1px_6px_#000] md:inset-x-14 md:top-20 xl:inset-x-20"
                    : "absolute bottom-8 left-5 right-5 text-white md:bottom-12 md:left-12"}
                >
                  {index === 0 ? (
                    <>
                      <span>{scene.title}</span>
                      <span className="motion-reduce:hidden">Scroll to explore ↓</span>
                    </>
                  ) : (
                    <p className="font-display text-3xl font-bold md:text-5xl">{scene.title}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
          <div
            ref={contentRef}
            className="relative z-10 mx-auto grid w-full max-w-7xl gap-7 lg:grid-cols-[minmax(0,1fr)_minmax(320px,410px)] lg:items-end lg:gap-12"
          >
            <div className="text-white">
              <p className="text-xs font-semibold uppercase tracking-[0.19em] text-accent-green">
                Private cab tours from Vizag
              </p>
              <h1 className="mt-3 max-w-3xl font-display text-[clamp(2.65rem,6.7vw,6.5rem)] font-bold leading-[0.95] tracking-[-0.055em]">
                Araku Valley<span className="block text-[#e8edda]">Tour Packages</span>
              </h1>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-white/85 md:mt-6 md:text-base">
                See Madagada at sunrise, then plan a private cab trip through Araku’s coffee estates, caves and hill villages.
              </p>
              <a
                href="#plan-trip"
                className="mt-5 inline-flex items-center gap-4 rounded-full bg-accent-green px-5 py-3 text-sm font-bold text-text-primary transition-colors hover:bg-[#cdff84] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-green md:mt-7"
              >
                Plan my trip <span aria-hidden="true">↗</span>
              </a>
            </div>

            <div className="rounded-[24px] border border-white/20 bg-[#101b14]/95 p-4 text-white shadow-2xl sm:p-5 md:rounded-[28px] lg:p-6">
              <div className="flex items-center justify-between gap-3">
                <h2 className="font-display text-lg font-bold md:text-xl">Choose your tour</h2>
                <a href="#popular-destinations" className="shrink-0 text-xs font-semibold text-accent-green hover:underline">
                  All packages <span aria-hidden="true">↗</span>
                </a>
              </div>
              <p className="mt-1 text-xs text-white/70">Starting prices per couple</p>
              <ul className="mt-2 divide-y divide-white/15">
                {packages.slice(0, 3).map((plan) => (
                  <li key={plan.path}>
                    <a
                      href={official(plan.path)}
                      className="group -mx-2 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-xl px-2 py-2.5 transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-green md:py-3"
                    >
                      <span>
                        <span className="block text-sm font-semibold">{plan.title}</span>
                        <span className="block text-xs text-white/70">{plan.duration}</span>
                      </span>
                      <span className="flex items-center gap-2">
                        <span className="rounded-full bg-accent-green/10 px-2.5 py-1 text-sm font-bold text-accent-green">
                          {plan.price}
                        </span>
                        <span aria-hidden="true" className="text-sm text-white/75 group-hover:text-accent-green">↗</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
      <div className="mx-auto hidden max-w-6xl gap-4 px-4 pt-7 motion-reduce:grid sm:grid-cols-2">
        {SCENES.slice(1).map((scene) => (
          <figure key={scene.image}>
            <div className="relative aspect-[3/2] overflow-hidden rounded-2xl">
              <Image src={scene.image} alt={scene.alt} fill unoptimized className="object-cover" />
            </div>
            <figcaption className="mt-2 font-display font-semibold">{scene.title}</figcaption>
          </figure>
        ))}
      </div>
    </>
  );

}
