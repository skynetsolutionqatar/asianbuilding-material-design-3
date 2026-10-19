// Homepage copy, taken from the Claude Design artboard "Homepage — V3".
// DUMMY DATA: phone, email, address, hours, CR number and the stats below are
// sample values — replace them with the client's real details before launch.

export const contact = {
  whatsapp: "+974 5511 2233",
  phone: "+974 4411 2233",
  phoneHref: "tel:+97444112233",
  whatsappHref: "https://wa.me/97455112233",
  email: "sales@asianbm.qa",
  emailHref: "mailto:sales@asianbm.qa",
  address: "Street 24, Industrial Area, Doha",
  hours: "Sat–Thu 7:00 – 19:00",
  mapsHref: "https://maps.google.com/?q=Industrial+Area+Doha",
  cr: "123456",
};

export const nav = [
  { label: "Products", href: "#index" },
  { label: "Why ABM", href: "#why" },
  { label: "Trade & projects", href: "#supply" },
  { label: "Brands", href: "#brands" },
  { label: "Visit us", href: "#visit" },
];

export const hero = {
  eyebrow: "Building materials trading · Doha, Qatar",
  title: "Build with what",
  accent: "Qatar trusts.",
  lead: "Asian Building Materials imports, stocks and supplies genuine construction, finishing and MEP materials — wholesale to the trade, retail to everyone, delivered across Qatar.",
  checks: ["Genuine, certified brands", "Ready stock in Doha", "Trade accounts & credit"],
  stats: [
    { value: "3,500", label: "Products in stock" },
    { value: "18", label: "Years in Qatar" },
  ],
  badge: "Same-day dispatch in Doha",
};

export const tickerItems = [
  "Cement",
  "Steel & rebar",
  "Blocks",
  "Tiles",
  "Paints",
  "Gypsum",
  "Plumbing",
  "Sanitary ware",
  "Electrical",
  "Waterproofing",
  "Hardware",
  "Safety",
];

export const categories = [
  { name: "Cement & concrete", includes: "OPC, SRC, white cement, adhesives, grout, admixtures", stock: "In stock", image: "/images/product-cement.jpg" },
  { name: "Steel & metal", includes: "Rebar, mesh, binding wire, GI sheets, angles, channels", stock: "In stock", image: "/images/product-rebar.jpg" },
  { name: "Blocks & pavers", includes: "Hollow, solid and thermal blocks, interlock, kerbs", stock: "In stock", image: "/images/product-stacked-blocks.jpg" },
  { name: "Tiles & flooring", includes: "Ceramic, porcelain, marble, skirting and trims", stock: "Showroom", image: "/images/product-tiles-display.jpg" },
  { name: "Paints & gypsum", includes: "Paints, primers, putty, boards, ceiling systems", stock: "In stock", image: "/images/product-paint-cans.jpg" },
  { name: "Plumbing & sanitary", includes: "UPVC/PPR pipes, fittings, valves, tanks, WCs, mixers", stock: "In stock", image: "/images/product-pipes.jpg" },
  { name: "Electrical", includes: "Cables, conduits, switches, sockets, DBs, lighting", stock: "In stock", image: "/images/product-cable-drums.jpg" },
  { name: "Waterproofing & insulation", includes: "Membranes, coatings, sealants, insulation boards", stock: "In stock", image: "/images/product-membrane-rolls.jpg" },
  { name: "Hardware, tools & safety", includes: "Fasteners, locks, tools, PPE, signage, site consumables", stock: "In stock", image: "/images/product-tools.jpg" },
];

export const supplyModes = [
  { letter: "A", title: "Wholesale & bulk", text: "For contractors and resellers: trade rates, monthly price lists, fast loading at our warehouse." },
  { letter: "B", title: "Project supply", text: "Priced BOQs, fixed rates for the life of the project, and scheduled deliveries to site." },
  { letter: "C", title: "Import on request", text: "A brand or specification we don't stock? We source and ship it from the GCC, Asia or Europe." },
];

export const supplyPhotos = [
  { src: "/images/supply-1.jpg", alt: "Flatbed trailer loaded with pallets of blocks and cement in the ABM yard" },
  { src: "/images/supply-2.jpg", alt: "Crew in PPE unloading bricks from a delivery truck at a building site" },
  { src: "/images/supply-3.jpg", alt: "Aerial view of container stacks and gantry cranes at Hamad Port" },
];

// Stand-in logos from the earlier build — replace with the real supplier marks.
export const brands = [
  "gulfcrete",
  "ferroline",
  "blockwerk",
  "stonebridge",
  "dunecoat",
  "aqua-seal",
  "pipemax",
  "voltaline",
  "thermashield",
  "arcwell",
].map((slug) => ({
  slug,
  name: slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
  src: `/brands/${slug}.svg`,
}));

export const visitRows = [
  { label: "Showroom & warehouse", value: contact.address },
  { label: "Hours", value: contact.hours },
  { label: "Sales & WhatsApp", value: contact.phone, href: contact.phoneHref },
  { label: "Delivery", value: "Across Qatar · same day in Doha" },
];

export const customerTypes = ["Contractor", "Trader / reseller", "Developer", "Homeowner"] as const;
