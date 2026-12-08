export const official = (path: string) => `https://www.arakutourpackages.com${path}`;
export const contact = official("/contact-us");
export const instagram = "https://www.instagram.com/arakutour_packages/";
export const phone = "+918374832456";
export const whatsapp = (message: string) =>
  `https://wa.me/918374832456?text=${encodeURIComponent(message)}`;

export const packages = [
  { title: "Vizag to Araku Valley", from: "Vizag", duration: "1 day", price: "₹6,000", image: "araku-coffee-wooden-bridge.jpg", highlights: "Borra Caves, coffee estates and Padmapuram Gardens", path: "/vizag-to-araku-one-day-tour-package" },
  { title: "Araku Valley Overnight", from: "Vizag", duration: "2 days / 1 night", price: "₹9,000", image: "araku-pinery-park.jpg", highlights: "Borra Caves, Galikonda Viewpoint and Chaparai", path: "/2-days-araku-tour-package" },
  { title: "Vizag & Araku", from: "Vizag", duration: "3 days / 2 nights", price: "₹18,000", image: "vizag-kailasagiri.jpg", highlights: "RK Beach, Kailasagiri and Borra Caves", path: "/vizag-and-araku-3-days-tour-package" },
  { title: "Araku & Lambasingi", from: "Vizag", duration: "2 days / 1 night", price: "₹15,000", image: "lambasingi.jpg", highlights: "Borra Caves, Lambasingi and strawberry farms", path: "/araku-lambasingi-2-days-tour-package" },
  { title: "Araku & Lambasingi", from: "Vizag", duration: "3 days / 2 nights", price: "₹22,500", image: "borra-caves.jpg", highlights: "Lambasingi Viewpoint, Chaparai and Borra Caves", path: "/araku-lambasingi-3-days-tour-package" },
  { title: "Maredumilli Forest Tour", from: "Rajahmundry", duration: "2 days / 1 night", price: "₹18,500", image: "maredumilli-forest-hills.jpg", highlights: "Forest cottages, Pamuleru and Jalatarangini waterfalls", path: "/maredumilli-2-days-tour-package" },
];
