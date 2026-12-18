/* =========================================================================
   LOFTTHEORY.OC — PRODUCT INVENTORY
   =========================================================================

   This file is the single source of truth for what's on the site. It's
   regenerated automatically when you run "sync inventory" against your
   MJ Flips - Website Inventory sheet. Manual edits are fine, but they'll
   be overwritten on the next sync.

   SYNC CAVEAT: salePrice and window.SALE are manual. "sync inventory"
   regenerates this file and will drop them unless the sync is taught to
   preserve salePrice. Do not run a sync during Year-End Clearance
   (2026-12-18 through 2027-01-03, America/Los_Angeles). If a sync does
   run, re-add window.SALE and every salePrice afterward.

   Last sync: 2026-12-18 from Lounge Theory (New) P&L 2026 (82 listings — 16 live, 66 sold)

   FIELD GUIDE:
     id           — short unique slug, lowercase, dashes-only. Used in URLs/anchors.
     name         — display name shown to customers
     brand        — original retailer (Castlery, West Elm, Albany Park, etc.)
                    The retailer's logo is auto-rendered everywhere this
                    product appears (cards + detail page) — the mapping lives
                    in /brand-logos.js. If the brand isn't mapped yet, drop
                    the SVG in /logos and add a line to brand-logos.js.
     category     — one of: "living-room" | "bedroom" | "dining" | "outdoor"  (room-based browsing)
     condition    — one of: "overstock" | "open-box-with-box" | "open-box-no-box" |
                              "open-box" | "showroom" | "like-new" | "return"
                    (overstock = sealed in original packaging /
                     open-box-with-box = customer opened, never used, original box still included /
                     open-box-no-box = customer opened, never used, original box discarded /
                     open-box = generic open-box (legacy — prefer the with-box / no-box variants) /
                     showroom = floor sample / like-new = lightly used / return = customer return)
     price        — current asking price, number (no $ sign, no commas).
                    The site always displays prices as whole dollars — $420,
                    never $420.00. Cents in the number are rounded off.
     salePrice    — optional whole-dollar clearance price. Must be a number
                    less than price. While window.SALE is active (inclusive,
                    America/Los_Angeles) — or when the page is opened with
                    ?sale=1 — the site shows salePrice as the main price and
                    strikes through price. Omit the field when the piece is
                    not on clearance. Sold items never display it.
                    SYNC CAVEAT: the inventory sync overwrites this file and
                    does not preserve salePrice. See the note at the top.
     retailPrice  — original retail price (for the strikethrough), number
     dimensions   — short string, e.g. "84\"W × 38\"D × 33\"H"
                    Use "Measurements available on request" if you don't have them yet.
     description  — 1–2 sentence honest description (auto-written from sheet Notes)
     photos       — array of filenames in /photos folder. First photo is the cover.
     featured     — true to show on the homepage (3 max). false otherwise.
     available    — true if still on the floor. false moves it to the Sold page.
                    SYNC RULE: Available column in the MJ Flips · Website tab maps directly:
                      "yes" → available: true   (shows on shop page + homepage if featured)
                      "no"  → available: false  (moves to /sold.html)
                    A product never gets removed from products.js — flipping available to false
                    just relocates it. This preserves SEO, old links, and the sold archive.
     soldDate     — ISO date string "YYYY-MM-DD" for sold items (optional, sorts the Sold page)
     incoming     — optional boolean. true lists the piece before pickup so a
                    buyer can reserve it. Omit the field, or set false, for
                    in-stock pieces — that is the default, so existing listings
                    are unchanged. Keep available: true while it is incoming
                    (it still shows on the shop). available: false still means sold.
     readyDate    — optional "YYYY-MM-DD" on an incoming listing. When set, the
                    card and detail page show "Ready for pickup around Dec 18".
                    Change the date by editing this one value. Omit it when you
                    don't have a pickup estimate yet.
     photoCredit  — optional map of a photo filename to a short caption,
                    e.g. { "03.jpg": "Manufacturer photo" }. The product
                    page shows that caption on the matching gallery image
                    and in the lightbox. Omit the field when the photos
                    are ours; listings without it stay unchanged.

   ========================================================================= */

/* Manual — a sync will drop this. Inclusive, America/Los_Angeles. */
window.SALE = { label: "Year-End Clearance", startsOn: "2026-12-18", endsOn: "2027-01-03" }; // inclusive, America/Los_Angeles

window.PRODUCTS = [

  /* ----- AVAILABLE (synced from MJ Flips · Website tab) ----- */

  {
    id: "castlery-harper-diningtable-86",
    name: "Castlery Harper Dining Table 86\"",
    brand: "Castlery",
    category: "dining",
    condition: "open-box-no-box",
    color: "Chestnut",
    price: 900,
    retailPrice: 1600,
    dimensions: "86.6\"W × 41.3\"D × 29.9\"H",
    description: "Castlery Harper dining table in chestnut, 86 inches long. New, open-box — the customer opened it but it was too big for their place. Never used; brand-new condition with all original hardware.",
    retailerUrl: "https://www.castlery.com/us/products/harper-dining-table?color_option=chestnut_oak&length=2_2m",
    photos: [
      "castlery-harper-diningtable-86/01.jpg",
      "castlery-harper-diningtable-86/02.jpg",
      "castlery-harper-diningtable-86/03.jpg",
      "castlery-harper-diningtable-86/04.jpg",
      "castlery-harper-diningtable-86/05.jpg",
      "castlery-harper-diningtable-86/06.jpg",
      "castlery-harper-diningtable-86/07.jpg",
      "castlery-harper-diningtable-86/08.jpg"
    ],
    featured: false,
    available: false,
    soldDate: "2026-05-11"
  },

  {
    id: "polyandbark-bo-lounger-chairs",
    name: "Poly & Bark Bo Lounger Chairs (Set of 2)",
    brand: "Poly & Bark",
    category: "living-room",
    condition: "open-box-with-box",
    color: "Cognac Tan",
    price: 900,
    retailPrice: 1748,
    dimensions: "28.8\"W × 32.5\"D × 27.25\"H",
    description: "Pair of Poly & Bark Bo lounge chairs in cognac tan leather. New, still in the original box.",
    retailerUrl: "https://www.polyandbark.com/products/bo-leather-lounge-chair-cognac-tan",
    photos: [
      "polyandbark-bo-lounger-chairs/02.jpg",
      "polyandbark-bo-lounger-chairs/01.jpg",
      "polyandbark-bo-lounger-chairs/03.jpg",
      "polyandbark-bo-lounger-chairs/04.jpg",
      "polyandbark-bo-lounger-chairs/05.jpg",
      "polyandbark-bo-lounger-chairs/06.jpg",
      "polyandbark-bo-lounger-chairs/07.jpg",
      "polyandbark-bo-lounger-chairs/08.jpg"
    ],
    featured: false,
    available: false,
    soldDate: "2026-05-10"
  },

  {
    id: "roveconcepts-maria-coffee-table",
    name: "Rove Concepts Maria Coffee Table",
    brand: "Rove Concepts",
    category: "living-room",
    condition: "open-box-no-box",
    color: "Alabaster Concrete",
    price: 800,
    retailPrice: 1600,
    dimensions: "48\"W × 32\"D × 14.1\"H",
    description: "Rove Concepts Maria coffee table in alabaster concrete. New condition, original box no longer included; we'll wrap it for safe transport.",
    retailerUrl: "https://www.roveconcepts.com/maria-coffee-table",
    photos: [
      "roveconcepts-maria-coffee-table/01.jpg",
      "roveconcepts-maria-coffee-table/02.jpg",
      "roveconcepts-maria-coffee-table/03.jpg",
      "roveconcepts-maria-coffee-table/04.jpg",
      "roveconcepts-maria-coffee-table/05.jpg"
    ],
    featured: false,
    available: false,
    soldDate: "2026-05-12"
  },

  {
    id: "lovesac-sactional-6piece-darkgrey",
    name: "Lovesac Sactional 6-Piece",
    brand: "Lovesac",
    category: "living-room",
    condition: "open-box-no-box",
    color: "Charcoal Grey Corded Velvet",
    price: 2500,
    retailPrice: 8700,
    dimensions: "117\"W × 117\"D × 29\"H",
    description: "Lovesac Sactional 6-piece in charcoal grey corded velvet. New condition, no original box — modular configuration so you can arrange as L-shape, straight, or U-shape.",
    retailerUrl: "https://www.lovesac.com/sactionals/build/6-seats-8-sides2-sactional-sky-grey-corded-velvet",
    photos: [
      "lovesac-sactional-6piece-darkgrey/01.jpg",
      "lovesac-sactional-6piece-darkgrey/02.jpg",
      "lovesac-sactional-6piece-darkgrey/03.jpg"
    ],
    featured: false,
    available: false,
    soldDate: "2026-05-10"
  },

  {
    id: "castlery-dalton-king-size-storage-bed",
    name: "Castlery Dalton King Size Storage Bed",
    brand: "Castlery",
    category: "bedroom",
    condition: "overstock",
    color: "Beach Linen",
    price: 1400,
    retailPrice: 1900,
    dimensions: "82.7\"W × 89.8\"D × 47.2\"H",
    description: "Castlery Dalton storage bed in beach linen, king size. New in original packaging — never assembled. Features built-in storage under the platform.",
    retailerUrl: "https://www.castlery.com/us/products/dalton-storage-bed?bed_frame_size=king&frame_cover=removable&material=beach_linen",
    photos: [
      "castlery-dalton-king-size-storage-bed/01.jpg",
      "castlery-dalton-king-size-storage-bed/02.jpg",
      "castlery-dalton-king-size-storage-bed/03.jpg",
      "castlery-dalton-king-size-storage-bed/04.jpg",
      "castlery-dalton-king-size-storage-bed/05.jpg",
      "castlery-dalton-king-size-storage-bed/06.jpg",
      "castlery-dalton-king-size-storage-bed/07.jpg",
      "castlery-dalton-king-size-storage-bed/08.jpg"
    ],
    featured: false,
    available: false,
    soldDate: "2026-05-10"
  },

  {
    id: "castlery-marlow-sofa",
    name: "Castlery Marlow Performance Boucle Sofa",
    brand: "Castlery",
    category: "living-room",
    condition: "overstock",
    color: "Performance Infinity Boucle, Rust",
    price: 1000,
    retailPrice: 1700,
    dimensions: "70.1\"W × 38.6\"D × 29.9\"H",
    description: "Castlery Marlow armless 2-seater sofa in performance infinity boucle, rust. New condition.",
    retailerUrl: "https://www.castlery.com/us/products/marlow-performance-boucle-armless-2-seater-sofa?material=performance_ginger&leg_color=caramel",
    photos: [
      "castlery-marlow-sofa/01.jpg",
      "castlery-marlow-sofa/02.jpg",
      "castlery-marlow-sofa/03.jpg",
      "castlery-marlow-sofa/04.jpg",
      "castlery-marlow-sofa/05.jpg",
      "castlery-marlow-sofa/06.jpg"
    ],
    featured: false,
    available: false,
    soldDate: "2026-05-10"
  },

  {
    id: "lulu-and-georgia-cleary-swivel-chairs",
    name: "Cleary Swivel Chairs (Set of 2)",
    brand: "Lulu and Georgia",
    category: "living-room",
    condition: "open-box-no-box",
    color: "Sky Blue Velvet",
    price: 1600,
    retailPrice: 4596,
    dimensions: "33\"W × 36\"D × 32\"H",
    description: "Pair of Lulu and Georgia Cleary swivel chairs in sky blue velvet. Open-box — taken out by the original buyer but didn't suit their space. Never used; brand-new condition. Original box not included.",
    retailerUrl: "https://www.luluandgeorgia.com/products/cleary-swivel-chair",
    photos: [
      "lulu-and-georgia-cleary-swivel-chairs/01.jpg",
      "lulu-and-georgia-cleary-swivel-chairs/02.jpg",
      "lulu-and-georgia-cleary-swivel-chairs/03.jpg",
      "lulu-and-georgia-cleary-swivel-chairs/04.jpg",
      "lulu-and-georgia-cleary-swivel-chairs/05.jpg",
      "lulu-and-georgia-cleary-swivel-chairs/06.jpg"
    ],
    featured: false,
    available: false
  },

  {
    id: "bench-made-modern-skinnyfat",
    name: "Skinny Fat Sofa & Chair Set",
    brand: "Bench Made Modern",
    category: "living-room",
    condition: "open-box-no-box",
    color: "Ponti Butterscotch",
    price: 2895,
    retailPrice: 8146,
    dimensions: "Sofa: 85\"W × 37\"D × 33\"H · Chair: 45\"W × 37\"D × 33\"H",
    description: "BenchMade Modern Skinny Fat sofa and matching chair, sold as a set. Ponti Butterscotch top-grain leather over solid wood frames with mid-century tapered legs. Open-box — never actually used; brand-new condition. Original packaging not included.",
    retailerUrl: "https://benchmademodern.com/products/skinny-fat-sofa",
    photos: [
      "bench-made-modern-skinnyfat/01.jpg",
      "bench-made-modern-skinnyfat/02.jpg",
      "bench-made-modern-skinnyfat/03.jpg",
      "bench-made-modern-skinnyfat/04.jpg",
      "bench-made-modern-skinnyfat/05.jpg",
      "bench-made-modern-skinnyfat/06.jpg",
      "bench-made-modern-skinnyfat/07.jpg"
    ],
    featured: false,
    available: false
  },

  {
    id: "lulu-and-georgia-tasia-swivel-chair",
    name: "Lulu and Georgia Tasia Swivel Chair",
    brand: "Lulu and Georgia",
    category: "living-room",
    condition: "like-new",
    color: "Natural Oatmeal Boucle",
    price: 1000,
    retailPrice: 2400,
    dimensions: "43.5\"W × 36.5\"D × 30.5\"H",
    description: "Lulu and Georgia Tasia swivel chair in natural oatmeal boucle with a flecked weave — sculptural curved silhouette over a smooth swivel base. Like-new customer return; lightly used, inspected end-to-end, no visible wear.",
    retailerUrl: "https://www.luluandgeorgia.com/products/tasia-swivel-chair",
    photos: [
      "lulu-and-georgia-tasia-swivel-chair/01.png",
      "lulu-and-georgia-tasia-swivel-chair/02.png",
      "lulu-and-georgia-tasia-swivel-chair/03.png",
      "lulu-and-georgia-tasia-swivel-chair/04.png",
      "lulu-and-georgia-tasia-swivel-chair/05.png",
      "lulu-and-georgia-tasia-swivel-chair/06.png"
    ],
    featured: false,
    available: false
  },

  {
    id: "castlery-desmond-chair",
    name: "Castlery Desmond Armchair",
    brand: "Castlery",
    category: "living-room",
    condition: "open-box-no-box",
    color: "Performance Mixed-Yarn Chenille, Cream",
    price: 375,
    retailPrice: 799,
    dimensions: "29.5\"W × 30.3\"D × 32.7\"H",
    description: "Castlery Desmond armchair in performance mixed-yarn chenille, cream. Open-box — opened by the buyer but never used. Brand-new condition; original box no longer included.",
    retailerUrl: "https://www.castlery.com/us/products/desmond-armchair",
    photos: [
      "castlery-desmond-chair/01.jpg",
      "castlery-desmond-chair/02.jpg",
      "castlery-desmond-chair/03.jpg",
      "castlery-desmond-chair/04.jpg",
      "castlery-desmond-chair/05.jpg",
      "castlery-desmond-chair/06.jpg"
    ],
    featured: false,
    available: false,
    soldDate: "2026-05-22"
  },

  {
    id: "tikamoon-patio-tv-stand",
    name: "Tikamoon Patio Solid Teak TV Stand",
    brand: "Tikamoon",
    category: "living-room",
    condition: "open-box-no-box",
    color: "Certified Solid Teak",
    price: 600,
    retailPrice: 1700,
    dimensions: "78\"W × 19\"D × 19\"H",
    description: "Tikamoon Patio TV stand in certified solid teak. Open-box — minor shipping damage to the back cover (purely cosmetic, structure is solid and the damage isn't visible once installed). Beautifully built piece for a third of retail.",
    retailerUrl: "https://www.tikamoon.co/art-patio-solid-teak-tv-stand-884.htm",
    photos: [
      "tikamoon-patio-tv-stand/01.jpg",
      "tikamoon-patio-tv-stand/02.jpg",
      "tikamoon-patio-tv-stand/03.jpg",
      "tikamoon-patio-tv-stand/04.jpg",
      "tikamoon-patio-tv-stand/05.jpg",
      "tikamoon-patio-tv-stand/06.jpg"
    ],
    featured: false,
    available: false,
    soldDate: "2026-05-12"
  },

  {
    id: "sundays-showcase-cabinet",
    name: "Sundays Showcase Cabinet",
    brand: "Sundays",
    category: "living-room",
    condition: "open-box-no-box",
    color: "White Oak",
    price: 600,
    retailPrice: 2450,
    dimensions: "44\"W × 18\"D × 72\"H",
    description: "Sundays Showcase cabinet in white oak — tall display cabinet, perfect for dining room or entryway. Open-box with minor shipping damage; functionally and structurally perfect.",
    retailerUrl: "https://www.sundays-company.com/products/showcase-cabinet-white-oak",
    photos: [
      "sundays-showcase-cabinet/01.jpg",
      "sundays-showcase-cabinet/02.jpg",
      "sundays-showcase-cabinet/03.jpg",
      "sundays-showcase-cabinet/04.jpg",
      "sundays-showcase-cabinet/05.jpg",
      "sundays-showcase-cabinet/06.jpg",
      "sundays-showcase-cabinet/07.jpg",
      "sundays-showcase-cabinet/08.jpg"
    ],
    featured: false,
    available: false
  },

  {
    id: "havenly-faulkner-4-door-cabinet",
    name: "Havenly Faulkner 4-Door Cabinet",
    brand: "Havenly",
    category: "living-room",
    condition: "open-box-no-box",
    color: "Oak Grain",
    price: 500,
    retailPrice: 2760,
    dimensions: "68\"W × 19\"D × 32\"H",
    description: "Havenly (Uttermost) Faulkner 4-door cabinet in oak grain. Open-box — never used; brand-new condition. Original packaging not included.",
    retailerUrl: "https://uttermost.com/faulkner-4-door-cabinet-50054",
    photos: [
      "havenly-faulkner-4-door-cabinet/01.jpg",
      "havenly-faulkner-4-door-cabinet/02.jpg",
      "havenly-faulkner-4-door-cabinet/03.jpg",
      "havenly-faulkner-4-door-cabinet/04.jpg",
      "havenly-faulkner-4-door-cabinet/05.jpg",
      "havenly-faulkner-4-door-cabinet/06.jpg",
      "havenly-faulkner-4-door-cabinet/07.jpg"
    ],
    featured: false,
    available: false,
    soldDate: "2026-05-12"
  },

  {
    id: "albany-park-6Pc-Fog",
    name: "Albany Park Kova Pillow Cushion U-Shape (6Pc, Fog Performance Brushed Canvas)",
    brand: "Albany Park",
    category: "living-room",
    condition: "open-box-no-box",
    color: "Fog Performance Brushed Canvas",
    price: 1800,
    retailPrice: 5994,
    dimensions: "158.5\"W × 79\"D × 39\"H",
    description: "Albany Park Kova 6-piece pillow-cushion U-shape sectional in fog performance brushed canvas. Open-box — never used; brand-new condition. Massive U-configuration, modular layout.",
    retailerUrl: "https://www.albanypark.com/collections/sectional-sofas/products/kova-pillow-cushion-u-shape?variant=42806622912563",
    photos: [
      "albany-park-6Pc-Fog/01.jpg",
      "albany-park-6Pc-Fog/02.jpg",
      "albany-park-6Pc-Fog/03.jpg",
      "albany-park-6Pc-Fog/04.jpg",
      "albany-park-6Pc-Fog/05.jpg"
    ],
    featured: false,
    available: false
  },

  {
    id: "rovelabs-m1-sofa",
    name: "Rove Lab M1 Sofa (Three Seater)",
    brand: "Rove Lab",
    category: "living-room",
    condition: "open-box-no-box",
    color: "Hydrogen Blue",
    price: 500,
    retailPrice: 1995,
    dimensions: "102\"W × 37.7\"D × 24.8\"H",
    description: "Rove Lab M1 three-seater modular sofa in Hydrogen Blue. Open-box — never used; brand-new condition. SmartFoam comfort, spill-resistant OEKO-TEX fabric, tool-free zip-together assembly.",
    retailerUrl: "https://rovelab.com/collections/m1-sofa-collection/products/m1-sofa-three-seater",
    photos: [
      "rovelabs-m1-sofa/01.jpg",
      "rovelabs-m1-sofa/02.jpg",
      "rovelabs-m1-sofa/03.jpg",
      "rovelabs-m1-sofa/04.jpg"
    ],
    featured: false,
    available: false,
    soldDate: "2026-05-24"
  },

  {
    id: "rove-labs-marshbello-sectional",
    name: "Marshbello Sectional Sofa",
    brand: "Rove Lab",
    category: "living-room",
    condition: "open-box-no-box",
    color: "Hydrogen Blue",
    price: 800,
    retailPrice: 3995,
    dimensions: "120\"W × 80\"D × 26\"H",
    description: "Rove Lab Marshbello modular tufted sectional in Hydrogen Blue chenille — Camaleonda-style soft puffs, fully modular configuration. Open-box; never used.",
    retailerUrl: "",
    photos: [
      "rove-labs-marshbello-sectional/01.jpg",
      "rove-labs-marshbello-sectional/02.jpg",
      "rove-labs-marshbello-sectional/03.jpg",
      "rove-labs-marshbello-sectional/04.jpg",
      "rove-labs-marshbello-sectional/05.jpg",
      "rove-labs-marshbello-sectional/06.jpg",
      "rove-labs-marshbello-sectional/07.jpg"
    ],
    featured: false,
    available: false,
    soldDate: "2026-05-14"
  },

  {
    id: "lovesac-sactional-6piece-vintageblue",
    name: "Lovesac Sactional 6-Piece (Vintage Blue)",
    brand: "Lovesac",
    category: "living-room",
    condition: "open-box-no-box",
    color: "Vintage Blue",
    price: 2000,
    retailPrice: 8700,
    dimensions: "117\"W × 117\"D × 29\"H",
    description: "Lovesac Sactional 6-piece in Vintage Blue chenille — modular sectional with 6 seats and 8 sides. Configure as L-shape, straight, or U-shape. Open-box, never used.",
    retailerUrl: "https://www.lovesac.com/sactionals/build/6-seats-8-sides2-sactional-sky-grey-corded-velvet",
    photos: [
      "lovesac-sactional-6piece-vintageblue/01.jpg",
      "lovesac-sactional-6piece-vintageblue/02.jpg",
      "lovesac-sactional-6piece-vintageblue/03.jpg",
      "lovesac-sactional-6piece-vintageblue/04.jpg",
      "lovesac-sactional-6piece-vintageblue/05.jpg"
    ],
    featured: false,
    available: false
  },

  {
    id: "albany-park-3Pc-dune",
    name: "Albany Park Kova 3-Piece Sofa (Dune)",
    brand: "Albany Park",
    category: "living-room",
    condition: "open-box-no-box",
    color: "Dune Performance Linen",
    price: 1000,
    retailPrice: 3561,
    dimensions: "122\"W × 42.5\"D × 39\"H",
    description: "Albany Park Kova 3-piece sofa in Dune Performance Linen. Open-box from a customer return; brand-new condition with cream linen upholstery over a clean modern frame.",
    retailerUrl: "",
    photos: [
      "albany-park-3Pc-dune/01.jpg",
      "albany-park-3Pc-dune/02.jpg",
      "albany-park-3Pc-dune/03.jpg",
      "albany-park-3Pc-dune/04.jpg",
      "albany-park-3Pc-dune/05.jpg"
    ],
    featured: false,
    available: false,
    soldDate: "2026-05-13"
  },

  {
    id: "burrow-nomad-leather-sofa-and-chair",
    name: "Burrow Nomad Leather Sofa and Chair",
    brand: "Burrow",
    category: "living-room",
    condition: "open-box-no-box",
    color: "Slate Gray Top Grain Leather",
    price: 2200,
    retailPrice: 5038,
    dimensions: "85\"W × 35\"D × 33\"H",
    description: "Burrow Nomad sofa and matching chair in Slate Gray top grain leather with walnut block legs. New, no original box. Modular tool-free assembly.",
    retailerUrl: "https://burrow.com/products/nomad-plus-leather-sofa-with-ottoman?Fabric=Slate+-+Top+Grain+Leather&Leg+Finish=Walnut+-+Wood&Arm+Style=Block",
    photos: [
      "burrow-nomad-leather-sofa-and-chair/01.jpg",
      "burrow-nomad-leather-sofa-and-chair/02.jpg",
      "burrow-nomad-leather-sofa-and-chair/03.jpg",
      "burrow-nomad-leather-sofa-and-chair/04.jpg",
      "burrow-nomad-leather-sofa-and-chair/05.jpg",
      "burrow-nomad-leather-sofa-and-chair/06.jpg",
      "burrow-nomad-leather-sofa-and-chair/07.jpg"
    ],
    featured: false,
    available: false,
    soldDate: "2026-07-13"
  },

  {
    id: "article-esse-counter-stools",
    name: "Article Esse Counter Stools (Set of 2)",
    brand: "Article",
    category: "dining",
    condition: "open-box-no-box",
    color: "Light Oak",
    price: 300,
    retailPrice: 500,
    dimensions: "17\"W × 13\"D × 27.25\"H",
    description: "Pair of Article Esse counter stools in light oak — solid wood with a curved saddle seat and sculptural splayed legs. New, never used; original boxes not included.",
    retailerUrl: "https://www.article.com/product/29885/esse-counter-stool-light-oak",
    photos: [
      "article-esse-counter-stools/01.jpg",
      "article-esse-counter-stools/02.jpg",
      "article-esse-counter-stools/03.jpg",
      "article-esse-counter-stools/04.jpg",
      "article-esse-counter-stools/05.jpg"
    ],
    featured: false,
    available: false,
    soldDate: "2026-05-17"
  },

  {
    id: "article-zina-outdoor-chairs",
    name: "Article Zina Outdoor Chairs (Set of 6)",
    brand: "Article",
    category: "outdoor",
    condition: "like-new",
    color: "Indigo Blue",
    price: 600,
    retailPrice: 1074,
    dimensions: "21\"W × 25\"D × 35\"H",
    description: "Set of six Article Zina outdoor stackable dining chairs in indigo blue cord over a powder-coated steel frame. Like-new customer return — lightly used, inspected end-to-end, no visible wear.",
    retailerUrl: "https://www.article.com/product/18172/zina-outdoor-stackable-dining-chair-indigo-blue",
    photos: [
      "article-zina-outdoor-chairs/01.jpg",
      "article-zina-outdoor-chairs/02.jpg",
      "article-zina-outdoor-chairs/03.jpg",
      "article-zina-outdoor-chairs/04.jpg",
      "article-zina-outdoor-chairs/05.jpg"
    ],
    featured: false,
    available: false,
    soldDate: "2026-05-17"
  },

  {
    id: "burrow-prospect-nightstands",
    name: "Burrow Prospect Nightstands (Set of 2)",
    brand: "Burrow",
    category: "bedroom",
    condition: "open-box-no-box",
    color: "Oak",
    price: 400,
    retailPrice: 1078,
    dimensions: "20\"W × 17.7\"D × 24\"H",
    description: "Pair of Burrow Prospect nightstands in oak — a single drawer over an open shelf, with a raised lip top and rounded legs. New, never used; original boxes not included.",
    retailerUrl: "https://burrow.com/products/prospect-nightstand",
    photos: [
      "burrow-prospect-nightstands/01.jpg",
      "burrow-prospect-nightstands/02.jpg",
      "burrow-prospect-nightstands/03.jpg",
      "burrow-prospect-nightstands/04.jpg",
      "burrow-prospect-nightstands/05.jpg"
    ],
    featured: false,
    available: false,
    soldDate: "2026-05-15"
  },

  {
    id: "castlery-jonathan-leather-sectional",
    name: "Castlery Jonathan Leather Sectional",
    brand: "Castlery",
    category: "living-room",
    condition: "open-box-no-box",
    color: "Caramel",
    price: 3400,
    retailPrice: 7594,
    dimensions: "123.2\"W × 39.4\"D × 27.6\"H",
    description: "Castlery Jonathan modular leather sectional in caramel — top-grain leather over a low-profile wood frame, configurable layout. New, no original box.",
    retailerUrl: "https://www.castlery.com/us/products/jonathan-sectional",
    photos: [
      "castlery-jonathan-leather-sectional/01.jpg",
      "castlery-jonathan-leather-sectional/02.jpg",
      "castlery-jonathan-leather-sectional/03.jpg",
      "castlery-jonathan-leather-sectional/04.jpg",
      "castlery-jonathan-leather-sectional/05.jpg",
      "castlery-jonathan-leather-sectional/06.jpg",
      "castlery-jonathan-leather-sectional/07.jpg",
      "castlery-jonathan-leather-sectional/08.jpg",
      "castlery-jonathan-leather-sectional/09.jpg"
    ],
    featured: false,
    available: false,
    soldDate: "2026-06-01"
  },

  {
    id: "castlery-dean-armchair",
    name: "Castlery Dean Leather Recliner Armchairs (Set of 2)",
    brand: "Castlery",
    category: "living-room",
    condition: "open-box-no-box",
    color: "Caramel",
    price: 1200,
    retailPrice: 2598,
    dimensions: "32.7\"W × 37.8\"D",
    description: "Pair of Castlery Dean leather recliner armchairs in caramel. New, no original box. Smooth recline mechanism, top-grain leather over a wood frame.",
    retailerUrl: "https://www.castlery.com/us/products/dean-leather-recliner-armchair?quantity=set_of_2&material=caramel",
    photos: [
      "castlery-dean-armchair/01.jpg",
      "castlery-dean-armchair/02.jpg",
      "castlery-dean-armchair/03.jpg",
      "castlery-dean-armchair/04.jpg",
      "castlery-dean-armchair/05.jpg",
      "castlery-dean-armchair/06.jpg",
      "castlery-dean-armchair/07.jpg"
    ],
    featured: false,
    available: false,
    soldDate: "2026-07-06"
  },

  {
    id: "article-maribo-storage",
    name: "Article Maribo 48\" Storage Ottoman",
    brand: "Article",
    category: "bedroom",
    condition: "overstock",
    color: "Ivory Boucle",
    price: 250,
    retailPrice: 400,
    dimensions: "48\"W × 15.5\"D × 18.5\"H",
    description: "Article Maribo 48\" storage ottoman in ivory boucle — sculptural rounded base with a lift-off lid for hidden storage. New, sealed in original box.",
    retailerUrl: "https://www.article.com/product/29603/maribo-48-storage-ottoman-ivory-boucle",
    photos: [
      "article-maribo-storage/01.jpg",
      "article-maribo-storage/02.jpg",
      "article-maribo-storage/03.jpg",
      "article-maribo-storage/04.jpg",
      "article-maribo-storage/05.jpg",
      "article-maribo-storage/06.jpg"
    ],
    featured: false,
    available: false,
    soldDate: "2026-05-20"
  },

  {
    id: "article-cooper-nightstand",
    name: "Article Cooper 1-Drawer Nightstands (Set of 2)",
    brand: "Article",
    category: "bedroom",
    condition: "open-box-no-box",
    color: "Natural Oak",
    price: 400,
    retailPrice: 600,
    dimensions: "19.5\"W × 14.25\"D × 21.5\"H",
    description: "Pair of Article Cooper 1-drawer nightstands in natural oak — clean Scandinavian lines, single soft-close drawer over an open shelf. New, no original box.",
    retailerUrl: "https://www.article.com/product/26896/cooper-1-drawer-nightstand-natural-oak",
    photos: [
      "article-cooper-nightstand/01.jpg",
      "article-cooper-nightstand/02.jpg",
      "article-cooper-nightstand/03.jpg",
      "article-cooper-nightstand/04.jpg",
      "article-cooper-nightstand/05.jpg",
      "article-cooper-nightstand/06.jpg"
    ],
    featured: false,
    available: false
  },

  {
    id: "rove-concepts-asher-bed-king",
    name: "Rove Concepts Asher Bed (King)",
    brand: "Rove Concepts",
    category: "bedroom",
    condition: "return",
    color: "Walnut",
    price: 1200,
    retailPrice: 2479,
    dimensions: "67\"W × 87.5\"D × 35\"H",
    description: "Rove Concepts Asher king bed in walnut — low-profile platform frame with a wrapped upholstered headboard. Like-new customer return; inspected, no visible wear.",
    retailerUrl: "https://www.roveconcepts.com/asher-bed",
    photos: [
      "rove-concepts-asher-bed-king/01.jpg",
      "rove-concepts-asher-bed-king/02.jpg",
      "rove-concepts-asher-bed-king/03.jpg",
      "rove-concepts-asher-bed-king/04.jpg",
      "rove-concepts-asher-bed-king/05.jpg",
      "rove-concepts-asher-bed-king/06.jpg",
      "rove-concepts-asher-bed-king/07.jpg"
    ],
    featured: false,
    available: false
  },

  {
    id: "burrow-opera-media-console",
    name: "Burrow Opera Media Console (70\")",
    brand: "Burrow",
    category: "living-room",
    condition: "overstock",
    color: "Walnut",
    price: 600,
    retailPrice: 1149,
    dimensions: "70\"W",
    description: "Burrow Opera 70\" media console in walnut — wire-managed cabinet with soft-close doors and modular tool-free assembly. New, in original box.",
    retailerUrl: "https://burrow.com/products/opera-media-console?Wood+Finish=Walnut+-+Wood",
    photos: [
      "burrow-opera-media-console/01.jpg",
      "burrow-opera-media-console/02.jpg",
      "burrow-opera-media-console/03.jpg",
      "burrow-opera-media-console/04.jpg",
      "burrow-opera-media-console/05.jpg",
      "burrow-opera-media-console/06.jpg",
      "burrow-opera-media-console/07.jpg"
    ],
    featured: false,
    available: false,
    soldDate: "2026-05-26"
  },

  {
    id: "rove-concepts-wishbone-counter-stools",
    name: "Rove Concepts Wishbone Counter Stools (Set of 4)",
    brand: "Rove Concepts",
    category: "living-room",
    condition: "open-box-no-box",
    color: "Natural Wood",
    price: 650,
    retailPrice: 1488,
    dimensions: "21.7\"W × 20.3\"D × 37\"H",
    description: "Set of 4 Rove Concepts Wishbone counter stools in natural wood — woven cord seat over a sculptural solid-wood frame. New, no original box.",
    retailerUrl: "https://www.roveconcepts.com/wishbone-counter-stool",
    photos: [
      "rove-concepts-wishbone-counter-stools/02.jpg",
      "rove-concepts-wishbone-counter-stools/01.jpg",
      "rove-concepts-wishbone-counter-stools/03.jpg",
      "rove-concepts-wishbone-counter-stools/04.jpg",
      "rove-concepts-wishbone-counter-stools/05.jpg",
      "rove-concepts-wishbone-counter-stools/06.jpg",
      "rove-concepts-wishbone-counter-stools/07.jpg"
    ],
    featured: false,
    available: false,
    soldDate: "2026-06-01"
  },

  {
    id: "castlery-casa-round-table",
    name: "Castlery Casa Round Coffee Table",
    brand: "Castlery",
    category: "living-room",
    condition: "open-box-no-box",
    color: "Solid Acacia Wood",
    price: 300,
    retailPrice: 600,
    dimensions: "33.5\"W × 33.5\"D × 15.7\"H",
    description: "Castlery Casa round coffee table in solid acacia wood — warm grain, rounded box silhouette. New, no original box.",
    retailerUrl: "https://www.castlery.com/us/products/casa-round-coffee-table-33-5",
    photos: [
      "castlery-casa-round-table/01.jpg",
      "castlery-casa-round-table/02.jpg",
      "castlery-casa-round-table/03.jpg",
      "castlery-casa-round-table/04.jpg"
    ],
    featured: false,
    available: false
  },

  {
    id: "castlery-casa-rectangular-table",
    name: "Castlery Casa Rectangular Coffee Table",
    brand: "Castlery",
    category: "living-room",
    condition: "open-box-no-box",
    color: "Solid Acacia Wood",
    price: 250,
    retailPrice: 400,
    dimensions: "35.4\"W × 23.6\"D × 15.7\"H",
    description: "Castlery Casa rectangular box coffee table in solid acacia wood. New, no original box.",
    retailerUrl: "https://www.castlery.com/us/products/casa-rectangular-box-coffee-table",
    photos: [
      "castlery-casa-rectangular-table/01.jpg",
      "castlery-casa-rectangular-table/02.jpg",
      "castlery-casa-rectangular-table/03.jpg",
      "castlery-casa-rectangular-table/04.jpg",
      "castlery-casa-rectangular-table/05.jpg"
    ],
    featured: false,
    available: false
  },

  {
    id: "castlery-seb-dining-4chairs",
    name: "Castlery Seb Extendable Dining Table Set w/ 4 Chairs",
    brand: "Castlery",
    category: "dining",
    condition: "return",
    color: "Solid Acacia Wood",
    price: 1400,
    retailPrice: 2115,
    dimensions: "74.8\"–94.5\"W × 39.4\"D × 29.5\"H",
    description: "Castlery Seb extendable dining table in solid acacia with 4 matching wood chairs. Extends from 74.8\" to 94.5\" for 6–8 seats. Like-new customer return; inspected, no visible wear.",
    retailerUrl: "https://www.castlery.com/us/products/seb-extendable-dining-set-for-6-8",
    photos: [
      "castlery-seb-dining-4chairs/01.jpg",
      "castlery-seb-dining-4chairs/02.jpg",
      "castlery-seb-dining-4chairs/03.jpg",
      "castlery-seb-dining-4chairs/04.jpg",
      "castlery-seb-dining-4chairs/05.jpg",
      "castlery-seb-dining-4chairs/06.jpg",
      "castlery-seb-dining-4chairs/07.jpg",
      "castlery-seb-dining-4chairs/08.jpg",
      "castlery-seb-dining-4chairs/09.jpg",
      "castlery-seb-dining-4chairs/10.jpg",
      "castlery-seb-dining-4chairs/11.jpg"
    ],
    featured: false,
    available: false
  },

  {
    id: "rovelabs-m1-loveseat-outdoor",
    name: "Rove Lab M1 Outdoor Loveseat Sofa (w/ Cover)",
    brand: "Rove Lab",
    category: "outdoor",
    condition: "open-box-no-box",
    color: "Celestial Stone",
    price: 600,
    retailPrice: 2097,
    dimensions: "Measurements available on request",
    description: "Rove Lab M1 outdoor loveseat sofa in Celestial Stone — a modular two-seat design with deep weatherproof cushions and a low, boxy profile. Includes the fitted Rove Lab outdoor cover. New, no original box.",
    retailerUrl: "",
    photos: [
      "rovelabs-m1-loveseat-outdoor/01.jpg",
      "rovelabs-m1-loveseat-outdoor/02.jpg",
      "rovelabs-m1-loveseat-outdoor/03.jpg",
      "rovelabs-m1-loveseat-outdoor/04.jpg",
      "rovelabs-m1-loveseat-outdoor/05.jpg",
      "rovelabs-m1-loveseat-outdoor/06.jpg",
      "rovelabs-m1-loveseat-outdoor/07.jpg",
      "rovelabs-m1-loveseat-outdoor/08.jpg"
    ],
    featured: false,
    available: false,
    soldDate: "2026-06-12"
  },

  {
    id: "polyandbark-laso-nightstand",
    name: "Poly & Bark Laso Nightstand",
    brand: "Poly & Bark",
    category: "bedroom",
    condition: "like-new",
    color: "Black & Solid Mango Wood",
    price: 200,
    retailPrice: 437,
    dimensions: "24\"W × 16\"D × 24\"H",
    description: "Poly & Bark Laso nightstand — a single deep drawer with a glossy black faceted geometric front set into a warm solid mango wood frame. Like-new customer return; inspected end-to-end, no visible wear.",
    retailerUrl: "",
    photos: [
      "polyandbark-laso-nightstand/01.jpg",
      "polyandbark-laso-nightstand/02.jpg",
      "polyandbark-laso-nightstand/03.jpg",
      "polyandbark-laso-nightstand/04.jpg",
      "polyandbark-laso-nightstand/05.jpg",
      "polyandbark-laso-nightstand/06.jpg",
      "polyandbark-laso-nightstand/07.jpg"
    ],
    featured: false,
    available: false,
    soldDate: "2026-06-30"
  },

  {
    id: "article-nera-nightstand",
    name: "Article Nera 1-Drawer Nightstand",
    brand: "Article",
    category: "bedroom",
    condition: "overstock",
    color: "Oak",
    price: 200,
    retailPrice: 350,
    dimensions: "23\"W × 16.75\"D × 22\"H",
    description: "Article Nera 1-drawer nightstand in oak — a single soft-close drawer with a slim metal pull over an open shelf, set into a clean rectangular oak frame. New, sealed in original box.",
    retailerUrl: "https://www.article.com/product/25362/nera-1-drawer-nightstand-oak",
    photos: [
      "article-nera-nightstand/01.jpg",
      "article-nera-nightstand/02.jpg",
      "article-nera-nightstand/03.jpg",
      "article-nera-nightstand/04.jpg",
      "article-nera-nightstand/05.jpg",
      "article-nera-nightstand/06.jpg",
      "article-nera-nightstand/07.jpg"
    ],
    featured: false,
    available: false,
    soldDate: "2026-06-30"
  },

  {
    id: "article-nosh-dining-chairs-green",
    name: "Article Nosh Dining Chairs (Set of 4)",
    brand: "Article",
    category: "dining",
    condition: "open-box-no-box",
    color: "Hemlock Green & Walnut",
    price: 400,
    retailPrice: 600,
    dimensions: "20\"W × 21\"D × 31\"H",
    description: "Set of four Article Nosh dining chairs in Hemlock Green with a walnut frame — mid-century silhouette with a tweed upholstered back and seat over solid wood legs. New, no original box.",
    retailerUrl: "https://www.article.com/product/24359/nosh-dining-chair-walnut-and-hemlock-green",
    photos: [
      "article-nosh-dining-chairs-green/01.jpg",
      "article-nosh-dining-chairs-green/02.jpg",
      "article-nosh-dining-chairs-green/03.jpg",
      "article-nosh-dining-chairs-green/04.jpg",
      "article-nosh-dining-chairs-green/05.jpg",
      "article-nosh-dining-chairs-green/06.jpg"
    ],
    featured: false,
    available: false
  },

  {
    id: "castlery-vincent-dining-table-59",
    name: "Castlery Vincent Dining Table 59\"",
    brand: "Castlery",
    category: "dining",
    condition: "open-box-no-box",
    color: "Solid American White Oak",
    price: 550,
    retailPrice: 800,
    dimensions: "59\"W × 31.5\"D × 29.9\"H",
    description: "Castlery Vincent dining table in solid American white oak, 59 inches long — soft rounded edges and tapered round legs for a clean Scandinavian profile. New, no original box.",
    retailerUrl: "https://www.castlery.com/us/products/vincent-dining-table-oak",
    photos: [
      "castlery-vincent-dining-table-59/01.jpg",
      "castlery-vincent-dining-table-59/02.jpg",
      "castlery-vincent-dining-table-59/03.jpg",
      "castlery-vincent-dining-table-59/04.jpg",
      "castlery-vincent-dining-table-59/05.jpg"
    ],
    featured: false,
    available: false,
    soldDate: "2026-06-30"
  },

  {
    id: "rove-concepts-norman-counter-stools",
    name: "Rove Concepts Norman Counter Stools (Set of 3)",
    brand: "Rove Concepts",
    category: "dining",
    condition: "open-box-no-box",
    color: "Walnut",
    price: 650,
    retailPrice: 1200,
    dimensions: "17.3\"W × 20.1\"D × 40.6\"H",
    description: "Set of three Rove Concepts Norman counter stools in walnut — Cherner-style molded plywood with a sculpted butterfly back and a chrome footrest over splayed wood legs. New, no original box.",
    retailerUrl: "https://www.roveconcepts.com/norman-counter-stool",
    photos: [
      "rove-concepts-norman-counter-stools/01.jpg",
      "rove-concepts-norman-counter-stools/02.jpg",
      "rove-concepts-norman-counter-stools/03.jpg",
      "rove-concepts-norman-counter-stools/04.jpg",
      "rove-concepts-norman-counter-stools/05.jpg",
      "rove-concepts-norman-counter-stools/06.jpg"
    ],
    featured: false,
    available: false,
    soldDate: "2026-06-30"
  },

  {
    id: "rove-concepts-bennett-media-console",
    name: "Rove Concepts Bennett Media Console 83\"",
    brand: "Rove Concepts",
    category: "living-room",
    condition: "like-new",
    color: "Walnut",
    price: 800,
    retailPrice: 1732,
    dimensions: "83\"W",
    description: "Rove Concepts Bennett media console in walnut, 83 inches long — a low-profile cabinet with two doors, a center cabinet, and two side drawers, set on slim black steel hairpin legs. Like-new customer return; inspected end-to-end, no visible wear.",
    retailerUrl: "",
    photos: [
      "rove-concepts-bennett-media-console/01.jpg",
      "rove-concepts-bennett-media-console/02.jpg",
      "rove-concepts-bennett-media-console/03.jpg",
      "rove-concepts-bennett-media-console/04.jpg",
      "rove-concepts-bennett-media-console/05.jpg",
      "rove-concepts-bennett-media-console/06.jpg",
      "rove-concepts-bennett-media-console/07.jpg"
    ],
    featured: false,
    available: false
  },

  {
    id: "albany-park-kova-box-oyster-white-5pc",
    name: "Albany Park Kova Box Cushion L-Shape + Ottoman",
    brand: "Albany Park",
    category: "living-room",
    condition: "overstock",
    color: "Oyster White Performance Chenille",
    price: 1995,
    retailPrice: 5010,
    dimensions: "122\"W × 79\"D × 39\"H",
    description: "Albany Park Kova box-cushion L-shape sectional with matching ottoman in Oyster White Performance Chenille. New, sealed in original packaging — modular configuration with structured box cushions and a clean low profile.",
    retailerUrl: "https://www.albanypark.com/collections/sectional-sofas/products/kova-pillow-cushion-l-shape-ottoman?variant=42806397141043",
    photos: [
      "albany-park-kova-box-oyster-white-5pc/01.jpg",
      "albany-park-kova-box-oyster-white-5pc/02.jpg",
      "albany-park-kova-box-oyster-white-5pc/03.jpg",
      "albany-park-kova-box-oyster-white-5pc/04.jpg",
      "albany-park-kova-box-oyster-white-5pc/05.jpg",
      "albany-park-kova-box-oyster-white-5pc/06.jpg",
      "albany-park-kova-box-oyster-white-5pc/07.jpg",
      "albany-park-kova-box-oyster-white-5pc/08.jpg",
      "albany-park-kova-box-oyster-white-5pc/09.jpg"
    ],
    featured: false,
    available: false,
    soldDate: "2026-06-20"
  },

  {
    id: "albany-park-kova-bone-performance-4pc",
    name: "Albany Park Kova Pillow Cushion 122\" + Storage Ottoman",
    brand: "Albany Park",
    category: "living-room",
    condition: "overstock",
    color: "Bone Performance Chenille (Light Gray)",
    price: 1795,
    retailPrice: 4251,
    dimensions: "122\"W × 79\"D × 39\"H",
    description: "Albany Park Kova pillow-cushion sofa (122\") with matching storage ottoman in Bone Performance Chenille — a soft light gray. New, sealed in original packaging — deep pillow cushions, clean low profile, modular.",
    retailerUrl: "https://www.albanypark.com/collections/all/products/kova-pillow-cushion-sofa-ottoman?variant=42806352478259",
    photos: [
      "albany-park-kova-bone-performance-4pc/01.jpg",
      "albany-park-kova-bone-performance-4pc/02.jpg",
      "albany-park-kova-bone-performance-4pc/03.jpg",
      "albany-park-kova-bone-performance-4pc/04.jpg",
      "albany-park-kova-bone-performance-4pc/05.jpg",
      "albany-park-kova-bone-performance-4pc/06.jpg",
      "albany-park-kova-bone-performance-4pc/07.jpg"
    ],
    featured: false,
    available: false,
    soldDate: "2026-07-12"
  },

  {
    id: "albany-park-kova-pillow-oyster-white-4pc",
    name: "Albany Park Kova Pillow Cushion 122\" + Ottoman",
    brand: "Albany Park",
    category: "living-room",
    condition: "open-box-no-box",
    color: "Oyster White Performance Chenille",
    price: 1795,
    retailPrice: 4251,
    dimensions: "122\"W × 79\"D × 39\"H",
    description: "Albany Park Kova pillow-cushion 122\" sofa with matching ottoman in Oyster White Performance Chenille. New, no original box — deep pillow cushions, clean low profile, modular configuration.",
    retailerUrl: "https://www.albanypark.com/collections/sectional-sofas/products/kova-pillow-cushion-sofa-ottoman",
    photos: [
      "albany-park-kova-pillow-oyster-white-4pc/01.jpg",
      "albany-park-kova-pillow-oyster-white-4pc/02.jpg",
      "albany-park-kova-pillow-oyster-white-4pc/03.jpg",
      "albany-park-kova-pillow-oyster-white-4pc/04.jpg",
      "albany-park-kova-pillow-oyster-white-4pc/05.jpg",
      "albany-park-kova-pillow-oyster-white-4pc/06.jpg",
      "albany-park-kova-pillow-oyster-white-4pc/07.jpg"
    ],
    featured: false,
    available: false,
    soldDate: "2026-07-08"
  },

  {
    id: "article-burrard-lounge-chair-ivory",
    name: "Article Burrard 32\" Lounge Chair",
    brand: "Article",
    category: "living-room",
    condition: "open-box-no-box",
    color: "Seasalt Ivory",
    price: 800,
    retailPrice: 1400,
    dimensions: "32\"W × 35\"D × 33\"H",
    description: "Article Burrard 32\" lounge chair in Seasalt Ivory. Brand new, no original box — sculptural low-slung silhouette, mid-century inspired.",
    retailerUrl: "https://www.article.com/product/22422/burrard-32-lounge-chair-seasalt-ivory",
    photos: [
      "article-burrard-lounge-chair-ivory/01.jpg",
      "article-burrard-lounge-chair-ivory/02.jpg",
      "article-burrard-lounge-chair-ivory/03.jpg",
      "article-burrard-lounge-chair-ivory/04.jpg",
      "article-burrard-lounge-chair-ivory/05.jpg",
      "article-burrard-lounge-chair-ivory/06.jpg",
      "article-burrard-lounge-chair-ivory/07.jpg",
      "article-burrard-lounge-chair-ivory/08.jpg"
    ],
    featured: false,
    available: false,
    soldDate: "2026-06-30"
  },

  {
    id: "article-seno-table-oak-71",
    name: "Article Seno Dining Table 71\" (with Bench + 2 Chairs)",
    brand: "Article",
    category: "dining",
    condition: "open-box-no-box",
    color: "Oak",
    price: 950,
    retailPrice: 1600,
    dimensions: "71\"W × 37.5\"D × 29\"H",
    description: "Article Seno 71\" dining table in oak, included with a matching bench and two chairs. Brand new, no original box — clean modern dining set ready to go.",
    retailerUrl: "https://www.article.com/product/27600/seno-71-dining-table-oak",
    photos: [
      "article-seno-table-oak-71/01.jpg",
      "article-seno-table-oak-71/02.jpg",
      "article-seno-table-oak-71/03.jpg",
      "article-seno-table-oak-71/04.jpg",
      "article-seno-table-oak-71/05.jpg",
      "article-seno-table-oak-71/06.jpg",
      "article-seno-table-oak-71/07.jpg",
      "article-seno-table-oak-71/08.jpg",
      "article-seno-table-oak-71/09.jpg",
      "article-seno-table-oak-71/10.jpg"
    ],
    featured: false,
    available: false
  },

  {
    id: "albany-park-kova-pillow-almond-velvet-4pc",
    name: "Albany Park Kova Pillow Cushion 122\" + Ottoman (Almond Velvet)",
    brand: "Albany Park",
    category: "living-room",
    condition: "open-box-no-box",
    color: "Almond Performance Velvet",
    price: 1795,
    retailPrice: 4251,
    dimensions: "122\"W × 79\"D × 39\"H",
    description: "Albany Park Kova pillow-cushion 122\" sofa with matching ottoman in Almond Performance Velvet — a warm, soft tan. Brand new, no original box — deep pillow cushions, clean low profile, modular configuration.",
    retailerUrl: "https://www.albanypark.com/collections/sectional-sofas/products/kova-pillow-cushion-sofa-ottoman",
    photos: [
      "albany-park-kova-pillow-almond-velvet-4pc/01.jpg",
      "albany-park-kova-pillow-almond-velvet-4pc/02.jpg",
      "albany-park-kova-pillow-almond-velvet-4pc/03.jpg",
      "albany-park-kova-pillow-almond-velvet-4pc/04.jpg",
      "albany-park-kova-pillow-almond-velvet-4pc/05.jpg",
      "albany-park-kova-pillow-almond-velvet-4pc/06.jpg"
    ],
    featured: false,
    available: false,
    soldDate: "2026-06-15"
  },

  {
    id: "article-ayra-6-drawer-dresser-walnut",
    name: "Article Ayra 6-Drawer Double Dresser",
    brand: "Article",
    category: "bedroom",
    condition: "open-box-no-box",
    color: "Walnut",
    price: 950,
    retailPrice: 1500,
    dimensions: "69.25\"W × 20.25\"D × 29.75\"H",
    description: "Article Ayra 6-drawer double dresser in walnut. Brand new, no original box — wide low-profile design with smooth metal pulls.",
    retailerUrl: "https://www.article.com/product/27358/ayra-6-drawer-double-dresser-walnut",
    photos: [
      "article-ayra-6-drawer-dresser-walnut/01.jpg",
      "article-ayra-6-drawer-dresser-walnut/02.jpg",
      "article-ayra-6-drawer-dresser-walnut/03.jpg",
      "article-ayra-6-drawer-dresser-walnut/04.jpg",
      "article-ayra-6-drawer-dresser-walnut/05.jpg"
    ],
    featured: false,
    available: false
  },

  {
    id: "article-lubek-outdoor-sectional-sand",
    name: "Article Lubek 82.5\" Outdoor Low Right Sectional",
    brand: "Article",
    category: "outdoor",
    condition: "open-box-no-box",
    color: "Beach Sand",
    price: 1100,
    retailPrice: 1989,
    dimensions: "82.5\"W × 69.25\"D × 22\"H",
    description: "Article Lubek 82.5\" outdoor low right sectional in beach sand — a deep, low-slung L-shape on a solid teak frame with weather-resistant sand cushions. Includes the fitted outdoor cover. New, no original box.",
    retailerUrl: "https://www.article.com/product/28110/lubek-82-5-outdoor-low-right-sectional-beach-sand",
    photos: [
      "article-lubek-outdoor-sectional-sand/01.png",
      "article-lubek-outdoor-sectional-sand/02.png",
      "article-lubek-outdoor-sectional-sand/03.png",
      "article-lubek-outdoor-sectional-sand/04.png",
      "article-lubek-outdoor-sectional-sand/05.png",
      "article-lubek-outdoor-sectional-sand/06.png",
      "article-lubek-outdoor-sectional-sand/07.png",
      "article-lubek-outdoor-sectional-sand/08.png"
    ],
    featured: false,
    available: false
  },

  {
    id: "castlery-casa-dining-table-w-bench-86",
    name: "Castlery Casa 86\" Dining Table with Bench Set",
    brand: "Castlery",
    category: "dining",
    condition: "open-box-no-box",
    color: "Solid Acacia Wood",
    price: 950,
    retailPrice: 1468,
    dimensions: "86.6\"W × 39.4\"D × 29.9\"H",
    description: "Castlery Casa 86\" dining table and matching bench set in solid acacia wood — clean rectangular silhouette with rounded chunky legs and a warm natural grain. New, no original box.",
    retailerUrl: "https://www.castlery.com/us/products/casa-dining-table-with-bench-set?variant=220cm_table_and_180cm_bench",
    photos: [
      "castlery-casa-dining-table-w-bench-86/01.png",
      "castlery-casa-dining-table-w-bench-86/02.png",
      "castlery-casa-dining-table-w-bench-86/03.png",
      "castlery-casa-dining-table-w-bench-86/04.png",
      "castlery-casa-dining-table-w-bench-86/05.png",
      "castlery-casa-dining-table-w-bench-86/06.png",
      "castlery-casa-dining-table-w-bench-86/07.png",
      "castlery-casa-dining-table-w-bench-86/08.png",
      "castlery-casa-dining-table-w-bench-86/09.png",
      "castlery-casa-dining-table-w-bench-86/10.png"
    ],
    featured: false,
    available: false
  },

  {
    id: "castlery-sloane-5-drawer-dresser",
    name: "Castlery Sloane 5-Drawer Dresser",
    brand: "Castlery",
    category: "bedroom",
    condition: "open-box-no-box",
    color: "Grey Oak",
    price: 800,
    retailPrice: 1400,
    dimensions: "35.4\"W × 17.7\"D × 46.1\"H",
    description: "Castlery Sloane 5-drawer dresser in grey oak — tall vertical silhouette with sleek metal pulls. Brand new, no original box.",
    retailerUrl: "https://www.castlery.com/us/products/sloane-5-drawer-dresser",
    photos: [
      "castlery-sloane-5-drawer-dresser/01.jpg",
      "castlery-sloane-5-drawer-dresser/02.jpg",
      "castlery-sloane-5-drawer-dresser/03.jpg",
      "castlery-sloane-5-drawer-dresser/04.jpg",
      "castlery-sloane-5-drawer-dresser/05.jpg",
      "castlery-sloane-5-drawer-dresser/06.jpg",
      "castlery-sloane-5-drawer-dresser/07.jpg",
      "castlery-sloane-5-drawer-dresser/08.jpg"
    ],
    featured: false,
    available: false,
    soldDate: "2026-06-28"
  },

  {
    id: "castlery-callie-storage-banquette",
    name: "Castlery Callie Slipcover Storage Banquette",
    brand: "Castlery",
    category: "dining",
    condition: "return",
    color: "Beach Linen",
    price: 600,
    retailPrice: 1847,
    dimensions: "75.6\"W × 75.6\"D × 31.5\"H",
    description: "Castlery Callie slipcover storage banquette in Beach Linen — L-shaped corner banquette with hidden storage under the seats. Like-new customer return, inspected end-to-end.",
    retailerUrl: "https://www.castlery.com/us/products/callie-slipcovered-extended-l-shaped-storage-banquette",
    photos: [
      "castlery-callie-storage-banquette/01.jpg",
      "castlery-callie-storage-banquette/02.jpg",
      "castlery-callie-storage-banquette/03.jpg",
      "castlery-callie-storage-banquette/04.jpg",
      "castlery-callie-storage-banquette/05.jpg",
      "castlery-callie-storage-banquette/06.jpg"
    ],
    featured: false,
    available: false
  },

  {
    id: "modus-cade-dining-table-w-four-chairs",
    name: "Modus Cade Square Dining Table (with 4 Cade Dining Chairs)",
    brand: "Modus Furniture",
    category: "dining",
    condition: "open-box-no-box",
    color: "Gun / Ash Grey",
    price: 800,
    retailPrice: 3049,
    dimensions: "Measurements available on request",
    description: "Modus Cade square dining table paired with four matching Cade dining chairs in gun / ash grey. Brand new, no original box.",
    retailerUrl: "",
    photos: [
      "modus-cade-dining-table-w-four-chairs/01.jpg",
      "modus-cade-dining-table-w-four-chairs/02.jpg",
      "modus-cade-dining-table-w-four-chairs/03.jpg",
      "modus-cade-dining-table-w-four-chairs/04.jpg",
      "modus-cade-dining-table-w-four-chairs/05.jpg",
      "modus-cade-dining-table-w-four-chairs/06.jpg",
      "modus-cade-dining-table-w-four-chairs/07.jpg"
    ],
    featured: false,
    available: false
  },

  {
    id: "albany-park-6pc-ushape-sand-basketweave",
    name: "Albany Park Kova Pillow Cushion U-Shape (6Pc, Sand Basketweave)",
    brand: "Albany Park",
    category: "living-room",
    condition: "open-box-no-box",
    color: "Sand Basketweave",
    price: 2100,
    retailPrice: 5994,
    dimensions: "158.5\"W × 79\"D × 39\"H",
    description: "Albany Park Kova 6-piece pillow-cushion U-shape sectional in Sand Basketweave — generous modular U-configuration with deep pillow cushions. Brand new, no original box.",
    retailerUrl: "https://www.albanypark.com/products/kova-pillow-cushion-u-shape",
    photos: [
      "albany-park-6pc-ushape-sand-basketweave/01.jpg",
      "albany-park-6pc-ushape-sand-basketweave/02.jpg",
      "albany-park-6pc-ushape-sand-basketweave/03.jpg",
      "albany-park-6pc-ushape-sand-basketweave/04.jpg",
      "albany-park-6pc-ushape-sand-basketweave/05.jpg",
      "albany-park-6pc-ushape-sand-basketweave/06.jpg"
    ],
    featured: false,
    available: false,
    soldDate: "2026-07-09"
  },

  {
    id: "burrow-prospect-3-drawer-dresser",
    name: "Burrow Prospect 3-Drawer Dresser",
    brand: "Burrow",
    category: "bedroom",
    condition: "open-box-no-box",
    color: "Walnut",
    price: 400,
    retailPrice: 1049,
    dimensions: "32.5\"W × 20\"D × 33\"H",
    description: "Burrow Prospect 3-drawer low dresser in walnut — clean modern silhouette with sleek pulls and soft-close drawers. Brand new, no original box.",
    retailerUrl: "https://burrow.com/products/prospect-3-drawer-low-dresser",
    photos: [
      "burrow-prospect-3-drawer-dresser/01.jpg",
      "burrow-prospect-3-drawer-dresser/02.jpg",
      "burrow-prospect-3-drawer-dresser/03.jpg",
      "burrow-prospect-3-drawer-dresser/04.jpg",
      "burrow-prospect-3-drawer-dresser/05.jpg",
      "burrow-prospect-3-drawer-dresser/06.jpg"
    ],
    featured: false,
    available: false,
    soldDate: "2026-07-07"
  },

  {
    id: "burrow-prospect-5-drawer-dresser",
    name: "Burrow Prospect 5-Drawer Tall Dresser",
    brand: "Burrow",
    category: "bedroom",
    condition: "open-box-no-box",
    color: "Walnut",
    price: 600,
    retailPrice: 1405,
    dimensions: "32.5\"W × 20\"D × 51\"H",
    description: "Burrow Prospect 5-drawer tall dresser in walnut — vertical silhouette with sleek pulls and soft-close drawers, perfect for compact bedrooms. Brand new, no original box.",
    retailerUrl: "https://burrow.com/products/prospect-5-drawer-tall-dresser",
    photos: [
      "burrow-prospect-5-drawer-dresser/01.jpg",
      "burrow-prospect-5-drawer-dresser/02.jpg",
      "burrow-prospect-5-drawer-dresser/03.jpg",
      "burrow-prospect-5-drawer-dresser/04.jpg",
      "burrow-prospect-5-drawer-dresser/05.jpg"
    ],
    featured: false,
    available: false,
    soldDate: "2026-07-18"
  },

  {
    id: "article-abisko-quartz-white",
    name: "Article Abisko 94.5\" Right Sectional",
    brand: "Article",
    category: "living-room",
    condition: "open-box-no-box",
    color: "Quartz White",
    price: 800,
    retailPrice: 1600,
    dimensions: "94.5\"W × 63.5\"D × 28\"H",
    description: "Article Abisko 94.5\" right-facing sectional in quartz white — clean modern silhouette with deep cushions and a chaise on the right. Brand new, no original box.",
    retailerUrl: "https://www.article.com/product/22595/abisko-94-5-right-sectional-quartz-white",
    photos: [
      "article-abisko-quartz-white/01.jpg",
      "article-abisko-quartz-white/02.jpg",
      "article-abisko-quartz-white/03.jpg",
      "article-abisko-quartz-white/04.jpg",
      "article-abisko-quartz-white/05.jpg",
      "article-abisko-quartz-white/06.jpg",
      "article-abisko-quartz-white/07.jpg"
    ],
    featured: false,
    available: false,
    soldDate: "2026-07-08"
  },

  {
    id: "article-nosh-dining-chairs-quarry-gray",
    name: "Article Nosh Dining Chairs (6) - Quarry Gray",
    brand: "Article",
    category: "dining",
    condition: "open-box-no-box",
    color: "Quarry Gray & Walnut",
    price: 400,
    retailPrice: 600,
    dimensions: "20\"W × 21\"D × 31\"H",
    description: "Set of 6 Article Nosh dining chairs in quarry gray with walnut legs — clean mid-century silhouette with soft curved back. Brand new, no original box.",
    retailerUrl: "https://www.article.com/product/24362/nosh-dining-chair-walnut-and-quarry-gray",
    photos: [
      "article-nosh-dining-chairs-quarry-gray/01.jpg",
      "article-nosh-dining-chairs-quarry-gray/02.jpg",
      "article-nosh-dining-chairs-quarry-gray/03.jpg",
      "article-nosh-dining-chairs-quarry-gray/04.jpg",
      "article-nosh-dining-chairs-quarry-gray/05.jpg",
      "article-nosh-dining-chairs-quarry-gray/06.jpg"
    ],
    featured: false,
    available: false,
    soldDate: "2026-06-30"
  },

  {
    id: "article-leif-two-drawer-nightstands",
    name: "Article Leif 2-Drawer Nightstands",
    brand: "Article",
    category: "bedroom",
    condition: "open-box-no-box",
    color: "Natural Oak",
    price: 450,
    retailPrice: 700,
    dimensions: "18\"W × 16\"D × 22.5\"H",
    description: "Article Leif 2-drawer nightstands in natural oak — clean Scandinavian profile with rounded edges and subtle metal pulls. Brand new, no original box.",
    retailerUrl: "https://www.article.com/product/24868/leif-2-drawer-nightstand-white-oak",
    photos: [
      "article-leif-two-drawer-nightstands/01.jpg",
      "article-leif-two-drawer-nightstands/02.jpg",
      "article-leif-two-drawer-nightstands/03.jpg",
      "article-leif-two-drawer-nightstands/04.jpg",
      "article-leif-two-drawer-nightstands/05.jpg",
      "article-leif-two-drawer-nightstands/06.jpg"
    ],
    featured: false,
    available: false,
    soldDate: "2026-06-27"
  },

  {
    id: "article-lenia-twin-daybed-white-oak",
    name: "Article Lenia Twin Daybed",
    brand: "Article",
    category: "bedroom",
    condition: "overstock",
    color: "White Oak",
    price: 450,
    retailPrice: 900,
    dimensions: "79.5\"W × 42.5\"D × 36\"H",
    description: "Article Lenia twin daybed in white oak — a low-profile platform frame with clean rectangular lines that doubles as a lounge or guest bed. New, sealed in original box.",
    retailerUrl: "https://www.article.com/product/28886/lenia-twin-daybed-white-oak",
    photos: [],
    featured: false,
    available: false,
    soldDate: "2026-07-06"
  },

  {
    id: "article-sede-leather-dining-chairs",
    name: "Article Sede Leather Dining Chairs",
    brand: "Article",
    category: "dining",
    condition: "open-box-no-box",
    color: "Walnut & Toscana Tan Leather",
    price: 650,
    retailPrice: 1200,
    dimensions: "18\"W × 19\"D × 32\"H",
    description: "Article Sede leather dining chairs in Toscana tan over walnut wood frames — a mid-century silhouette with a curved leather-wrapped seat and back. New, no original box.",
    retailerUrl: "https://www.article.com/product/22619/sede-leather-dining-chair-walnut-and-toscana-tan",
    photos: [
      "article-sede-leather-dining-chairs/01.png",
      "article-sede-leather-dining-chairs/02.png",
      "article-sede-leather-dining-chairs/03.png",
      "article-sede-leather-dining-chairs/04.png",
      "article-sede-leather-dining-chairs/05.png"
    ],
    featured: false,
    available: false,
    soldDate: "2026-08-23"
  },

  {
    id: "burrow-prospect-6-drawer-dresser",
    name: "Burrow Prospect 6-Drawer Dresser",
    brand: "Burrow",
    category: "bedroom",
    condition: "open-box-no-box",
    color: "Walnut",
    price: 650,
    retailPrice: 1392,
    dimensions: "64\"W × 20\"D × 33\"H",
    description: "Burrow Prospect 6-drawer low dresser in walnut — long horizontal silhouette with slim edge pulls and modular tool-free assembly. New, no original box.",
    retailerUrl: "https://burrow.com/products/prospect-6-drawer-low-dresser",
    photos: [
      "burrow-prospect-6-drawer-dresser/01.png",
      "burrow-prospect-6-drawer-dresser/02.png",
      "burrow-prospect-6-drawer-dresser/03.png"
    ],
    featured: false,
    available: false
  },

  {
    id: "castlery-dawson-queen-storage-bed",
    name: "Castlery Dawson Queen Storage Bed",
    brand: "Castlery",
    category: "bedroom",
    condition: "like-new",
    color: "Beach Linen",
    price: 1000,
    retailPrice: 1700,
    dimensions: "76.8\"W × 98.4\"D × 37\"H",
    description: "Castlery Dawson queen storage bed in beach linen — upholstered platform frame with a wrapped headboard and built-in under-platform storage. Like-new customer return; inspected end-to-end, no visible wear.",
    retailerUrl: "https://www.castlery.com/us/products/dawson-storage-bed?material=beach_linen&bed_frame_size=queen",
    photos: [
      "castlery-dawson-queen-storage-bed/01.png",
      "castlery-dawson-queen-storage-bed/02.png",
      "castlery-dawson-queen-storage-bed/03.png",
      "castlery-dawson-queen-storage-bed/04.png",
      "castlery-dawson-queen-storage-bed/05.png",
      "castlery-dawson-queen-storage-bed/06.png",
      "castlery-dawson-queen-storage-bed/07.png",
      "castlery-dawson-queen-storage-bed/08.png",
      "castlery-dawson-queen-storage-bed/09.png"
    ],
    featured: false,
    available: false,
    soldDate: "2026-07-05"
  },

  {
    id: "article-judith-low-media-unit-79",
    name: "Article Judith 79\" Low Media Unit",
    brand: "Article",
    category: "living-room",
    condition: "open-box-no-box",
    color: "White Oak",
    price: 500,
    retailPrice: 1000,
    dimensions: "79\"W × 16.5\"D × 15\"H",
    description: "Article Judith 79\" low media unit in white oak — a long, low-profile media console with soft-close doors and a warm oak grain. New, no original box.",
    retailerUrl: "https://www.article.com/product/24769/judith-79-low-media-unit-white-oak",
    photos: [
      "article-judith-low-media-unit-79/01.png",
      "article-judith-low-media-unit-79/02.png",
      "article-judith-low-media-unit-79/03.png",
      "article-judith-low-media-unit-79/04.png",
      "article-judith-low-media-unit-79/05.png",
      "article-judith-low-media-unit-79/06.png"
    ],
    featured: false,
    available: false,
    soldDate: "2026-07-02"
  },

  {
    id: "article-cigar-leather-reversible-sectional",
    name: "Article Cigar 94.5\" Leather Reversible Sectional",
    brand: "Article",
    category: "living-room",
    condition: "open-box-no-box",
    color: "Rawhide Tan Leather",
    price: 2400,
    retailPrice: 4100,
    dimensions: "92\"W × 94.5\"D × 26\"H",
    description: "Article Cigar 94.5\" reversible sectional in Rawhide Tan top-grain leather — a deep, low-slung modular sectional with a reversible chaise. New, no original box.",
    retailerUrl: "https://www.article.com/product/31732/cigar-94-5-leather-reversible-sectional-rawhide-tan",
    photos: [
      "article-cigar-leather-reversible-sectional/01.png",
      "article-cigar-leather-reversible-sectional/02.png",
      "article-cigar-leather-reversible-sectional/03.png",
      "article-cigar-leather-reversible-sectional/04.png",
      "article-cigar-leather-reversible-sectional/05.png"
    ],
    featured: false,
    available: false,
    soldDate: "2026-07-01"
  },

  /* ----- AVAILABLE (synced 2026-12-09) ----- */

  {
    id: "joybird-holt-modular-wedge-corner-sectional-lava-rock",
    name: "Joybird Holt Modular Wedge Corner Sectional - Crave Lava Rock",
    brand: "Joybird",
    category: "living-room",
    condition: "open-box-no-box",
    color: "Crave Lava Rock",
    price: 2000,
    salePrice: 1800,
    retailPrice: 6295,
    dimensions: "133\"W x 133\"D x 34\"H",
    description: "Big, cozy statement sectional in moody Crave Lava Rock fabric with deep seats, wide armrests, pillowed backs and a wood base - seats 4+ comfortably. Brand new, open box, at a big discount off retail.",
    retailerUrl: "https://joybird.com/corner-sectionals/holt-modular-wedge-corner-sectional/",
    photos: [
      "photos/joybird-holt-modular-wedge-corner-sectional-lava-rock/01.jpg",
      "photos/joybird-holt-modular-wedge-corner-sectional-lava-rock/02.jpg",
      "photos/joybird-holt-modular-wedge-corner-sectional-lava-rock/03.jpg",
      "photos/joybird-holt-modular-wedge-corner-sectional-lava-rock/04.jpg",
      "photos/joybird-holt-modular-wedge-corner-sectional-lava-rock/05.jpg",
      "photos/joybird-holt-modular-wedge-corner-sectional-lava-rock/06.jpg",
      "photos/joybird-holt-modular-wedge-corner-sectional-lava-rock/07.jpg",
      "photos/joybird-holt-modular-wedge-corner-sectional-lava-rock/08.jpg"
    ],
    featured: true,
    available: true
  },

  {
    id: "joybird-lewis-83-sofa-royale-peacock",
    name: "Joybird Lewis 83\" Sofa - Royale Peacock",
    brand: "Joybird",
    category: "living-room",
    condition: "open-box-no-box",
    color: "Royale Peacock",
    price: 1000,
    salePrice: 900,
    retailPrice: 2753,
    dimensions: "83\"W x 42\"D x 32\"H",
    description: "One of Joybird's best-selling sofas in rich peacock-teal velvet: ultra-deep seats, low shelter arms, pillowed backs and solid wood legs. Brand new, open box, at a big discount off retail.",
    retailerUrl: "https://joybird.com/sofas/lewis-sofa/",
    photos: [
      "photos/joybird-lewis-83-sofa-royale-peacock/01.jpg",
      "photos/joybird-lewis-83-sofa-royale-peacock/02.jpg",
      "photos/joybird-lewis-83-sofa-royale-peacock/03.jpg",
      "photos/joybird-lewis-83-sofa-royale-peacock/04.jpg",
      "photos/joybird-lewis-83-sofa-royale-peacock/05.jpg",
      "photos/joybird-lewis-83-sofa-royale-peacock/06.jpg",
      "photos/joybird-lewis-83-sofa-royale-peacock/07.jpg",
      "photos/joybird-lewis-83-sofa-royale-peacock/08.jpg"
    ],
    featured: true,
    available: true
  },

  {
    id: "article-ceni-88-corner-sectional-buckler-ivory",
    name: "Article Ceni 88\" Corner Sectional - Buckler Ivory",
    brand: "Article",
    category: "living-room",
    condition: "open-box-no-box",
    color: "Buckler Ivory",
    price: 1000,
    salePrice: 900,
    retailPrice: 1799,
    dimensions: "88\"W x 88\"D x 31\"H",
    description: "Article's Ceni corner sectional in soft Buckler Ivory with plush seat and back cushions, sleek track arms and a solid wood base with slanted legs. Brand new, open box, at a big discount off retail.",
    retailerUrl: "https://www.article.com/product/25710/ceni-88-corner-sectional-buckler-ivory",
    photos: [
      "photos/article-ceni-88-corner-sectional-buckler-ivory/01.jpg",
      "photos/article-ceni-88-corner-sectional-buckler-ivory/02.jpg",
      "photos/article-ceni-88-corner-sectional-buckler-ivory/03.jpg",
      "photos/article-ceni-88-corner-sectional-buckler-ivory/04.jpg",
      "photos/article-ceni-88-corner-sectional-buckler-ivory/05.jpg",
      "photos/article-ceni-88-corner-sectional-buckler-ivory/06.jpg",
      "photos/article-ceni-88-corner-sectional-buckler-ivory/07.jpg",
      "photos/article-ceni-88-corner-sectional-buckler-ivory/08.jpg"
    ],
    featured: false,
    available: true
  },

  {
    id: "article-nora-77-sofa-hestia-caramel",
    name: "Article Nora 77\" Sofa - Hestia Caramel",
    brand: "Article",
    category: "living-room",
    condition: "open-box-no-box",
    color: "Hestia Caramel",
    price: 720,
    retailPrice: 1199,
    dimensions: "77\"W x 38.5\"D x 34.5\"H",
    description: "A cozier, rounded take on Scandinavian style in warm Hestia Caramel, with plush loose cushions and a stain-repellent performance fabric. Brand new, open box, at a big discount off retail.",
    retailerUrl: "https://www.article.com/product/28876/nora-77-sofa-hestia-caramel",
    photos: [
      "photos/article-nora-77-sofa-hestia-caramel/01.jpg",
      "photos/article-nora-77-sofa-hestia-caramel/02.jpg",
      "photos/article-nora-77-sofa-hestia-caramel/03.jpg",
      "photos/article-nora-77-sofa-hestia-caramel/04.jpg",
      "photos/article-nora-77-sofa-hestia-caramel/05.jpg",
      "photos/article-nora-77-sofa-hestia-caramel/06.jpg",
      "photos/article-nora-77-sofa-hestia-caramel/07.jpg",
      "photos/article-nora-77-sofa-hestia-caramel/08.jpg"
    ],
    featured: false,
    available: false,
    soldDate: "2026-12-16"
  },

  {
    id: "article-baarlo-46-coffee-table-oak",
    name: "Article Baarlo 46\" Coffee Table - Oak",
    brand: "Article",
    category: "living-room",
    condition: "open-box-no-box",
    color: "Oak",
    price: 375,
    retailPrice: 699,
    dimensions: "46\"W x 25\"D x 14.75\"H",
    description: "Organically shaped oval oak top on contrasting cylindrical legs - calm, Japandi-style warmth for any living room. Brand new, open box, at a big discount off retail.",
    retailerUrl: "https://www.article.com/product/24149/baarlo-46-coffee-table-oak",
    photos: [
      "photos/article-baarlo-46-coffee-table-oak/01.jpg",
      "photos/article-baarlo-46-coffee-table-oak/02.jpg",
      "photos/article-baarlo-46-coffee-table-oak/03.jpg",
      "photos/article-baarlo-46-coffee-table-oak/04.jpg",
      "photos/article-baarlo-46-coffee-table-oak/05.jpg",
      "photos/article-baarlo-46-coffee-table-oak/06.jpg",
      "photos/article-baarlo-46-coffee-table-oak/07.jpg",
      "photos/article-baarlo-46-coffee-table-oak/08.jpg"
    ],
    featured: false,
    available: false,
    soldDate: "2026-12-13"
  },

  {
    id: "sundays-haven-counter-stools-stained-walnut-set-of-2",
    name: "Sundays Haven Counter Stools (Set of 2) - Stained Walnut",
    brand: "Sundays",
    category: "dining",
    condition: "open-box-no-box",
    color: "Stained Walnut",
    price: 500,
    salePrice: 450,
    retailPrice: 1340,
    dimensions: "Each stool: 21\"W x 20.5\"D x 34.4\"H (seat depth 15.75\")",
    description: "Pair of Japanese/Danish-inspired counter stools with a solid ash frame in walnut stain, visible joinery and a contoured seat and backrest. Brand new, open box, at a big discount off retail.",
    retailerUrl: "https://www.sundays-company.com/products/haven-counter-stool-stained-walnut",
    photos: [
      "photos/sundays-haven-counter-stools-stained-walnut-set-of-2/01.jpg",
      "photos/sundays-haven-counter-stools-stained-walnut-set-of-2/02.jpg",
      "photos/sundays-haven-counter-stools-stained-walnut-set-of-2/03.jpg",
      "photos/sundays-haven-counter-stools-stained-walnut-set-of-2/04.jpg",
      "photos/sundays-haven-counter-stools-stained-walnut-set-of-2/05.jpg",
      "photos/sundays-haven-counter-stools-stained-walnut-set-of-2/06.jpg",
      "photos/sundays-haven-counter-stools-stained-walnut-set-of-2/07.jpg",
      "photos/sundays-haven-counter-stools-stained-walnut-set-of-2/08.jpg"
    ],
    featured: false,
    available: true
  },

  {
    id: "castlery-seb-nightstand",
    name: "Castlery Seb 2-Drawer Nightstands (Pair)",
    brand: "Castlery",
    category: "bedroom",
    condition: "open-box-no-box",
    color: "Acacia",
    price: 420,
    retailPrice: 718,
    dimensions: "22\"W x 17.7\"D x 21.6\"H (each)",
    description: "A matching pair of Castlery Seb 2-drawer nightstands in warm acacia wood, with rounded corners, splayed legs and sleek black metal pulls. Brand new, open box, at a big discount off the pair's retail price. Manufacturer photos shown; real photos of our pair coming soon.",
    retailerUrl: "https://www.castlery.com/us/products/seb-nightstand",
    photos: [
      "photos/castlery-seb-nightstand/01.jpg",
      "photos/castlery-seb-nightstand/02.jpg",
      "photos/castlery-seb-nightstand/03.jpg"
    ],
    featured: false,
    available: true,
    photoCredit: {
      "01.jpg": "Manufacturer photo",
      "02.jpg": "Manufacturer photo",
      "03.jpg": "Manufacturer photo"
    }
  },

  {
    id: "castlery-jonathan-u-shape-chaise-sectional-warm-taupe",
    name: "Castlery Jonathan Leather U-Shape Chaise Sectional (5pc) - Warm Taupe",
    brand: "Castlery",
    category: "living-room",
    condition: "open-box-no-box",
    color: "Warm Taupe",
    price: 3800,
    salePrice: 3420,
    retailPrice: 6995,
    dimensions: "148\"W x 118.9\"D x 27.6\"H overall (5 pieces: left arm, 2 armless, corner, right chaise)",
    description: "Castlery Jonathan U-shape chaise sectional in Warm Taupe top-grain leather: five modular pieces (left arm, two armless, corner and right-facing chaise) on a low-profile frame. Brand new, open box, at a big discount off retail.",
    retailerUrl: "https://www.castlery.com/us/products/jonathan-leather-u-shape-chaise-sectional-couch",
    photos: [
      "photos/castlery-jonathan-u-shape-chaise-sectional-warm-taupe/01.jpg",
      "photos/castlery-jonathan-u-shape-chaise-sectional-warm-taupe/02.jpg",
      "photos/castlery-jonathan-u-shape-chaise-sectional-warm-taupe/03.jpg",
      "photos/castlery-jonathan-u-shape-chaise-sectional-warm-taupe/04.jpg",
      "photos/castlery-jonathan-u-shape-chaise-sectional-warm-taupe/05.jpg",
      "photos/castlery-jonathan-u-shape-chaise-sectional-warm-taupe/06.jpg",
      "photos/castlery-jonathan-u-shape-chaise-sectional-warm-taupe/07.jpg",
      "photos/castlery-jonathan-u-shape-chaise-sectional-warm-taupe/08.jpg"
    ],
    featured: true,
    available: true
  },

  {
    id: "article-sven-88-tufted-sofa-bed-stone-gray",
    name: "Article Sven 88\" Tufted Sofa Bed - Stone Gray",
    brand: "Article",
    category: "living-room",
    condition: "open-box-no-box",
    color: "Stone Gray",
    price: 950,
    retailPrice: 1599,
    dimensions: "88\"W x 38.5\"D x 34.5\"H (bed sleeping area 78.5\"W x 62\"D)",
    description: "Article's Sven tufted sofa in Stone Gray with a pull-out bed, tufted seat, bolster pillows and clean track arms. Brand new, open box, at a big discount off retail.",
    retailerUrl: "https://www.article.com/product/24688/sven-88-tufted-sofa-bed-stone-gray",
    photos: [
      "photos/article-sven-88-tufted-sofa-bed-stone-gray/01.jpg",
      "photos/article-sven-88-tufted-sofa-bed-stone-gray/02.jpg",
      "photos/article-sven-88-tufted-sofa-bed-stone-gray/03.jpg",
      "photos/article-sven-88-tufted-sofa-bed-stone-gray/04.jpg",
      "photos/article-sven-88-tufted-sofa-bed-stone-gray/05.jpg",
      "photos/article-sven-88-tufted-sofa-bed-stone-gray/06.jpg",
      "photos/article-sven-88-tufted-sofa-bed-stone-gray/07.jpg",
      "photos/article-sven-88-tufted-sofa-bed-stone-gray/08.jpg"
    ],
    featured: false,
    available: false,
    soldDate: "2026-12-17"
  },

  {
    id: "article-olsen-40-lounge-chair-ratine-vine-green",
    name: "Article Olsen 40\" Lounge Chair - Ratine Vine Green",
    brand: "Article",
    category: "living-room",
    condition: "open-box-no-box",
    color: "Ratine Vine Green",
    price: 350,
    salePrice: 315,
    retailPrice: 699,
    dimensions: "40\"W x 36.5\"D x 32\"H (seat height 19.5\")",
    description: "Article's Olsen lounge chair in Ratine Vine Green: an oversized, deep seat with plush loose back cushions on slim black metal legs. Brand new, open box, at a big discount off retail.",
    retailerUrl: "https://www.article.com/product/29533/olsen-40-lounge-chair-ratine-vine-green",
    photos: [
      "photos/article-olsen-40-lounge-chair-ratine-vine-green/01.jpg",
      "photos/article-olsen-40-lounge-chair-ratine-vine-green/02.jpg",
      "photos/article-olsen-40-lounge-chair-ratine-vine-green/03.jpg",
      "photos/article-olsen-40-lounge-chair-ratine-vine-green/04.jpg",
      "photos/article-olsen-40-lounge-chair-ratine-vine-green/05.jpg",
      "photos/article-olsen-40-lounge-chair-ratine-vine-green/06.jpg",
      "photos/article-olsen-40-lounge-chair-ratine-vine-green/07.jpg",
      "photos/article-olsen-40-lounge-chair-ratine-vine-green/08.jpg"
    ],
    featured: false,
    available: true
  },

  {
    id: "castlery-seb-59-dining-table",
    name: "Castlery Seb 59\" Dining Table",
    brand: "Castlery",
    category: "dining",
    condition: "open-box-no-box",
    color: "Acacia, muted honey tone",
    price: 450,
    salePrice: 405,
    retailPrice: 699,
    dimensions: "59\"W x 31.4\"D x 29.5\"H",
    description: "Castlery Seb dining table in solid acacia with a muted honey tone, wire-brushed finish and tapered legs; seats 4. Brand new, open box, at a big discount off retail.",
    retailerUrl: "https://www.castlery.com/us/products/seb-dining-table",
    photos: [
      "photos/castlery-seb-59-dining-table/01.jpg",
      "photos/castlery-seb-59-dining-table/02.jpg",
      "photos/castlery-seb-59-dining-table/03.jpg",
      "photos/castlery-seb-59-dining-table/04.jpg",
      "photos/castlery-seb-59-dining-table/05.jpg",
      "photos/castlery-seb-59-dining-table/06.jpg",
      "photos/castlery-seb-59-dining-table/07.jpg",
      "photos/castlery-seb-59-dining-table/08.jpg"
    ],
    featured: false,
    available: true
  },

  {
    id: "castlery-marlow-boucle-6pc-modular-white-quartz",
    name: "Castlery Marlow Performance Boucle Modular Set (6pc: 4 Wedges + 2 Armless) - White Quartz",
    brand: "Castlery",
    category: "living-room",
    condition: "open-box-with-box",
    color: "White Quartz Boucle / White Wash",
    price: 2250,
    salePrice: 2025,
    retailPrice: 5794,
    dimensions: "Each wedge: 49.2\"W x 39.4\"D x 29.9\"H (x4); each armless: 34.6\"W x 38.6\"D x 29.9\"H (x2)",
    description: "The full 6-piece Castlery Marlow set in White Quartz performance boucle with channel-tufted backs and White Wash bases: 4 wedges and 2 armless pieces to arrange as a wide curve, U or rounded sectional. Sold together as one set at a big discount off retail.",
    retailerUrl: "https://www.castlery.com/us/products/marlow-performance-boucle-wedge-sofa?material=performance_white_quartz_boucle_new&leg_color=white_wash",
    photos: [
      "photos/castlery-marlow-boucle-6pc-modular-white-quartz/01.jpg",
      "photos/castlery-marlow-boucle-6pc-modular-white-quartz/02.jpg",
      "photos/castlery-marlow-boucle-6pc-modular-white-quartz/03.jpg",
      "photos/castlery-marlow-boucle-6pc-modular-white-quartz/04.jpg",
      "photos/castlery-marlow-boucle-6pc-modular-white-quartz/05.jpg",
      "photos/castlery-marlow-boucle-6pc-modular-white-quartz/06.jpg",
      "photos/castlery-marlow-boucle-6pc-modular-white-quartz/07.jpg",
      "photos/castlery-marlow-boucle-6pc-modular-white-quartz/08.jpg"
    ],
    featured: false,
    available: true
  },

  {
    id: "article-heidi-extendable-round-dining-table-walnut",
    name: "Article Heidi 48\"-67.75\" Extendable Round Dining Table - Walnut",
    brand: "Article",
    category: "dining",
    condition: "open-box-with-box",
    color: "Walnut",
    price: 400,
    salePrice: 360,
    retailPrice: 699,
    dimensions: "48\"W (extends to 67.75\"W) x 48\"D x 30\"H",
    description: "Article's Heidi round dining table in walnut that extends from 48\" to 67.75\" with a leaf, on solid tapered legs. Still in its original box. Manufacturer photos shown.",
    retailerUrl: "https://www.article.com/product/25776/heidi-48-67-75-extendable-round-dining-table-walnut",
    photos: [
      "photos/article-heidi-extendable-round-dining-table-walnut/01.jpg",
      "photos/article-heidi-extendable-round-dining-table-walnut/02.jpg",
      "photos/article-heidi-extendable-round-dining-table-walnut/03.jpg",
      "photos/article-heidi-extendable-round-dining-table-walnut/04.jpg",
      "photos/article-heidi-extendable-round-dining-table-walnut/05.jpg"
    ],
    featured: false,
    available: true,
    photoCredit: {
      "01.jpg": "Manufacturer photo",
      "02.jpg": "Manufacturer photo",
      "03.jpg": "Manufacturer photo",
      "04.jpg": "Manufacturer photo",
      "05.jpg": "Manufacturer photo"
    }
  },

  {
    id: "article-torme-48-console-white-oak",
    name: "Article Torme 48\" Console - White Oak",
    brand: "Article",
    category: "living-room",
    condition: "open-box-no-box",
    color: "White Oak",
    price: 389,
    retailPrice: 649,
    dimensions: "48\"W x 14\"D x 30\"H",
    description: "Article's Torme console in white oak with soft curves, a slim top and an open lower shelf, sized for an entryway or behind a sofa. Brand new, open box, at a big discount off retail.",
    retailerUrl: "https://www.article.com/product/torme-48-console-white-oak",
    photos: [
      "photos/article-torme-48-console-white-oak/01.jpg",
      "photos/article-torme-48-console-white-oak/02.jpg",
      "photos/article-torme-48-console-white-oak/03.jpg",
      "photos/article-torme-48-console-white-oak/04.jpg",
      "photos/article-torme-48-console-white-oak/05.jpg",
      "photos/article-torme-48-console-white-oak/06.jpg",
      "photos/article-torme-48-console-white-oak/07.jpg",
      "photos/article-torme-48-console-white-oak/08.jpg"
    ],
    featured: false,
    available: true
  },

  {
    id: "article-isla-25-travertine-nesting-side-tables-natural-oak",
    name: "Article Isla 25\" Travertine Nesting Side Tables - Natural Oak",
    brand: "Article",
    category: "living-room",
    condition: "open-box-no-box",
    color: "Natural Oak",
    price: 300,
    retailPrice: 649,
    dimensions: "Large: 24.75\"W x 15.75\"D x 18.25\"H; small: 17.75\"W x 13\"D x 15.75\"H",
    description: "Article's Isla nesting side tables: two natural oak bases with real travertine tops that tuck together or split apart. Brand new, open box, at a big discount off retail.",
    retailerUrl: "https://www.article.com/product/31302/isla-25-travertine-nesting-side-tables-natural-oak",
    photos: [
      "photos/article-isla-25-travertine-nesting-side-tables-natural-oak/01.jpg",
      "photos/article-isla-25-travertine-nesting-side-tables-natural-oak/02.jpg",
      "photos/article-isla-25-travertine-nesting-side-tables-natural-oak/03.jpg",
      "photos/article-isla-25-travertine-nesting-side-tables-natural-oak/04.jpg",
      "photos/article-isla-25-travertine-nesting-side-tables-natural-oak/05.jpg",
      "photos/article-isla-25-travertine-nesting-side-tables-natural-oak/06.jpg",
      "photos/article-isla-25-travertine-nesting-side-tables-natural-oak/07.jpg",
      "photos/article-isla-25-travertine-nesting-side-tables-natural-oak/08.jpg"
    ],
    featured: false,
    available: true
  },

  {
    id: "castlery-dawson-leather-chaise-sectional-ottoman-cocoa",
    name: "Castlery Dawson Leather Chaise Sectional (Right-Facing) + Large Ottoman (set) - Cocoa",
    brand: "Castlery",
    category: "living-room",
    condition: "like-new",
    color: "Cocoa",
    price: 3800,
    salePrice: 3420,
    retailPrice: 7245,
    dimensions: "Sectional 126.4\"W x 81.5\"D x 31.9\"H; Large Ottoman 44.9\"W x 36.6\"D x 17.7\"H",
    description: "Castlery Dawson right-facing chaise sectional in Cocoa top-grain leather with feather-filled cushions, plus the matching Dawson Large Ottoman. Sold together as a 2-piece set. Like new, used less than 30 days, at a big discount off retail.",
    retailerUrl: "https://www.castlery.com/us/products/dawson-leather-chaise-sectional-sofa",
    photos: [
      "photos/castlery-dawson-leather-chaise-sectional-ottoman-cocoa/01.jpg",
      "photos/castlery-dawson-leather-chaise-sectional-ottoman-cocoa/02.jpg",
      "photos/castlery-dawson-leather-chaise-sectional-ottoman-cocoa/03.jpg",
      "photos/castlery-dawson-leather-chaise-sectional-ottoman-cocoa/04.jpg",
      "photos/castlery-dawson-leather-chaise-sectional-ottoman-cocoa/05.jpg",
      "photos/castlery-dawson-leather-chaise-sectional-ottoman-cocoa/06.jpg",
      "photos/castlery-dawson-leather-chaise-sectional-ottoman-cocoa/07.jpg",
      "photos/castlery-dawson-leather-chaise-sectional-ottoman-cocoa/08.jpg"
    ],
    featured: false,
    available: true
  },

  {
    id: "castlery-hamilton-leather-loveseat-storage-ottoman-marche-ivory",
    name: "Castlery Hamilton Leather Loveseat + Storage Ottoman (set) - Marche Ivory",
    brand: "Castlery",
    category: "living-room",
    condition: "like-new",
    color: "Marche Ivory",
    price: 1700,
    retailPrice: 3148,
    dimensions: "Loveseat 70.9\"W x 39.4\"D x 32.3\"H; Storage Ottoman 35.8\"W x 28\"D x 16.5\"H",
    description: "Castlery Hamilton loveseat in Marche Ivory top-grain leather with deep seats, plus the matching Hamilton Storage Ottoman. Sold together as a 2-piece set. Like new, used less than 30 days, at a big discount off retail.",
    retailerUrl: "https://www.castlery.com/us/products/hamilton-leather-loveseat-with-storage-ottoman",
    photos: [
      "photos/castlery-hamilton-leather-loveseat-storage-ottoman-marche-ivory/01.jpg",
      "photos/castlery-hamilton-leather-loveseat-storage-ottoman-marche-ivory/02.jpg",
      "photos/castlery-hamilton-leather-loveseat-storage-ottoman-marche-ivory/03.jpg",
      "photos/castlery-hamilton-leather-loveseat-storage-ottoman-marche-ivory/04.jpg",
      "photos/castlery-hamilton-leather-loveseat-storage-ottoman-marche-ivory/05.jpg",
      "photos/castlery-hamilton-leather-loveseat-storage-ottoman-marche-ivory/06.jpg",
      "photos/castlery-hamilton-leather-loveseat-storage-ottoman-marche-ivory/07.jpg",
      "photos/castlery-hamilton-leather-loveseat-storage-ottoman-marche-ivory/08.jpg"
    ],
    featured: false,
    available: true
  },

  {
    id: "article-munk-velvet-dining-chair-pair-hale-fir-green",
    name: "Article Munk Velvet Dining Chairs (Set of 2) - Smoked Oak & Hale Fir Green",
    brand: "Article",
    category: "dining",
    condition: "open-box-no-box",
    color: "Hale Fir Green / Smoked Oak",
    price: 350,
    retailPrice: 598,
    dimensions: "Each chair: 22.5\"W x 22\"D x 31\"H; seat height 20\", seat depth 17.25\" (set of 2)",
    description: "Pair of Article Munk dining chairs in Hale Fir Green performance velvet on smoked oak frames, with round cushioned seats and curved backs. Sold together as a set of 2. Brand new, open box, at a big discount off retail.",
    retailerUrl: "https://www.article.com/product/31370/munk-velvet-dining-chair-smoked-oak-and-hale-fir-green",
    photos: [
      "photos/article-munk-velvet-dining-chair-pair-hale-fir-green/01.jpg",
      "photos/article-munk-velvet-dining-chair-pair-hale-fir-green/02.jpg",
      "photos/article-munk-velvet-dining-chair-pair-hale-fir-green/03.jpg",
      "photos/article-munk-velvet-dining-chair-pair-hale-fir-green/04.jpg",
      "photos/article-munk-velvet-dining-chair-pair-hale-fir-green/05.jpg",
      "photos/article-munk-velvet-dining-chair-pair-hale-fir-green/06.jpg",
      "photos/article-munk-velvet-dining-chair-pair-hale-fir-green/07.jpg"
    ],
    featured: false,
    available: true
  },

  {
    id: "castlery-vincent-59-dining-table-walnut",
    name: "Castlery Vincent 59\" Dining Table - Walnut",
    brand: "Castlery",
    category: "dining",
    condition: "open-box-with-box",
    color: "Walnut",
    price: 600,
    retailPrice: 1099,
    dimensions: "59\"W x 31.4\"D x 29.5\"H",
    description: "Castlery Vincent dining table in solid American walnut, 59 inches long, with a clear lacquer finish, soft rounded edges and tapered legs; seats 4. Brand new, still in its original box, at a big discount off retail. Manufacturer photos shown.",
    retailerUrl: "https://www.castlery.com/us/products/vincent-dining-table-walnut",
    photos: [
      "photos/castlery-vincent-59-dining-table-walnut/01.jpg",
      "photos/castlery-vincent-59-dining-table-walnut/02.jpg",
      "photos/castlery-vincent-59-dining-table-walnut/03.jpg"
    ],
    featured: false,
    available: true,
    photoCredit: {
      "01.jpg": "Manufacturer photo",
      "02.jpg": "Manufacturer photo",
      "03.jpg": "Manufacturer photo"
    }
  }

];
