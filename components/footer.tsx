import Image from "next/image";
import { instagram, official, phone, whatsapp } from "@/lib/araku";

const linkColumns = [
  {
    title: "Explore",
    links: [
      ["About Us", "/about-us"],
      ["Travel Guides", "/blog"],
      ["Contact", "/contact-us"],
    ],
  },
  {
    title: "Destinations",
    links: [
      ["Araku Valley", "/araku-valley-tourism"],
      ["Vizag", "/vizag-tourism"],
      ["Lambasingi", "/lambasingi-tourism"],
      ["Maredumilli", "/maredumilli-tourism"],
    ],
  },
  {
    title: "Travel Services",
    links: [
      ["Tour Packages", "/tour-packages"],
      ["Hotels & Resorts", "/hotel-booking"],
      ["Cabs in Vizag", "/cab-service-in-vizag"],
      ["Buses in Vizag", "/bus-travels-in-vizag"],
    ],
  },
];

const linkStyle =
  "rounded-sm text-sm text-[#c8d0c5] transition-colors hover:text-accent-green focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-green";

export default function Footer() {
  return (
    <footer id="footer" className="overflow-hidden bg-[#101913] text-[#f5f5e9]">
      <div className="mx-auto max-w-[92rem] px-4 pt-4 sm:px-6 sm:pt-6 lg:px-10 lg:pt-10">
        <div className="relative isolate flex min-h-[330px] flex-col justify-end overflow-hidden rounded-[28px] bg-[#17271d] px-5 py-7 sm:px-9 sm:py-10 lg:min-h-[390px] lg:flex-row lg:items-end lg:justify-between lg:gap-8 lg:rounded-[36px] lg:px-12 lg:py-12">
          <Image
            src="/madagada/ridge-viewpoint.webp"
            alt=""
            fill
            unoptimized
            sizes="(max-width: 640px) 95vw, 90vw"
            className="-z-20 object-cover object-[center_42%]"
          />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0b140f] via-[#0b140f]/75 to-[#0b140f]/10 lg:bg-gradient-to-r lg:from-[#0b140f]/95 lg:via-[#0b140f]/65 lg:to-[#0b140f]/30" />
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.17em] text-accent-green">
              Araku Tours &amp; Travels
            </p>
            <h2 className="mt-3 max-w-xl font-display text-[clamp(2.25rem,5.5vw,5rem)] font-bold leading-[0.98] tracking-[-0.045em]">
              Ready for the hills?
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#e4eadf] md:text-base">
              Plan a private cab trip to Araku Valley, Lambasingi or Maredumilli with our Visakhapatnam team.
            </p>
          </div>
          <a
            href="#plan-trip"
            className="mt-5 inline-flex min-h-12 w-fit shrink-0 items-center gap-5 rounded-full bg-accent-green px-5 py-3 text-sm font-bold text-text-primary transition-colors hover:bg-[#d1ff8e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-green lg:mt-0 lg:px-6"
          >
            Plan my trip <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="mx-auto max-w-7xl px-1 sm:px-3 lg:px-5">
          <div className="grid grid-cols-2 gap-x-5 gap-y-8 py-9 md:grid-cols-3 md:py-12 lg:grid-cols-[1fr_1fr_1fr_1.55fr] lg:gap-10">
            {linkColumns.map(({ title, links }) => (
              <nav key={title} aria-label={title}>
                <h3 className="font-display text-sm font-bold">{title}</h3>
                <ul className="mt-3 space-y-2.5">
                  {links.map(([label, path]) => (
                    <li key={path}><a href={official(path)} className={linkStyle}>{label}</a></li>
                  ))}
                </ul>
              </nav>
            ))}

            <div className="col-span-2 border-t border-white/15 pt-6 md:col-span-3 lg:col-span-1 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <h3 className="font-display text-sm font-bold">Contact us</h3>
              <address className="mt-3 space-y-2.5 text-sm not-italic leading-relaxed text-[#c8d0c5]">
                <p>Sri Chakra Layout, Valimeraka, near Sivalayam Temple, Juthada, Visakhapatnam</p>
                <div className="flex flex-wrap gap-x-4 gap-y-1">
                  <a className={linkStyle} href={"tel:" + phone}>+91 83748 32456</a>
                  <a className={linkStyle} href="tel:+919948788766">+91 99487 88766</a>
                </div>
                <div className="grid gap-1 [overflow-wrap:anywhere]">
                  <a className={linkStyle} href="mailto:arakutourpackages@gmail.com">arakutourpackages@gmail.com</a>
                  <a className={linkStyle} href="mailto:contact@arakutourpackages.com">contact@arakutourpackages.com</a>
                </div>
              </address>
              <div className="mt-4 flex flex-wrap gap-2">
                <a className={linkStyle + " rounded-full border border-white/20 px-3 py-1.5"} href={whatsapp("Hello, I’d like to plan a tour with Araku Tours & Travels.")}>
                  WhatsApp <span aria-hidden="true">↗</span>
                </a>
                <a className={linkStyle + " rounded-full border border-white/20 px-3 py-1.5"} href={instagram}>
                  Instagram <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4 border-t border-white/15 py-6 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
            <p className="text-xs text-[#aebbac]">© {new Date().getFullYear()} Araku Tours &amp; Travels</p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <a className={linkStyle} href={official("/terms-and-conditions")}>Terms</a>
              <a className={linkStyle} href={official("/privacy-policy")}>Privacy</a>
              <a className={linkStyle} href="#home">Back to top <span aria-hidden="true">↑</span></a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
