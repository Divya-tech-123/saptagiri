/** Technology & Infrastructure copy, word for word from the existing page and the client's brief. */

export const techHero = {
  heading: "Technology & Infrastructure",
  subtitle: "Engineered for Precision. Designed for Excellence.",
  index: [
    { label: "Water Purification", href: "#water" },
    { label: "Hatchery Units", href: "#hatchery" },
    { label: "Diagnostics", href: "#diagnostics" },
    { label: "Live Feed", href: "#live-feed" },
    { label: "Biosecurity", href: "#biosecurity" },
  ],
};

export const techIntro =
  "Our infrastructure is not just advanced — it is purpose-built to set new global benchmarks in aquaculture precision, biosecurity, and operational excellence.";

export const water = {
  heading: "Water Purification Systems",
  text: "At Sapthagiri Hatcheries, we understand that the quality of water is the foundation of successful aquaculture. That’s why we have implemented one of the most advanced water treatment systems in the industry.",
  /** `count` animates whole numbers; decimals stay still. */
  specs: [
    { value: "50", count: 50, unit: "TPH", text: "50 Tons Per Hour (TPH) Reverse Osmosis (RO) seawater purification plant" },
    { value: "150", count: 150, unit: "mJ/cm²", text: "Atlantium Hydro-Optic UV Disinfection system with 150\u00a0mJ/cm² UV dose" },
    { value: "0.02", unit: "microns", text: "Multi-tiered mechanical filtration process screening down to 0.02\u00a0microns" },
    { value: "99.999%", text: "Eliminates over 99.999% of viruses, bacteria, and protozoa" },
  ],
};

export const hatchery = {
  heading: "Hatchery Units",
  text: "Our hatchery operations are spread across a highly optimized infrastructure tailored for large-scale, high-quality PL production.",
  cubicles: { count: 117, title: "Dedicated Maturation Cubicles", detail: "with optimal conditions control" },
  specs: [
    { title: "Climate-Controlled Larval Rearing Areas", detail: "with full enclosure" },
    { title: "Separate Larval Rearing Tanks", detail: "with batch segregation" },
    { title: "24/7 Power and Oxygen Backup", detail: "with redundant systems" },
  ],
};

export const diagnostics = {
  heading: "Diagnostic Laboratories",
  text: "Sapthagiri operates one of the most advanced in-house diagnostic labs in the country.",
  specs: [
    { title: "QuantStudio™ Real-Time qRT-PCR Systems", detail: "for pathogen detection" },
    { title: "Routine Batch-Wise Disease Screening", detail: "for all stages" },
    { title: "Microbiology and Biochemistry Lab", detail: "for comprehensive testing" },
  ],
  detectionLabel: "Detection of",
  pathogens: ["WSSV", "EHP", "TSV", "IHHNV", "Vibrio spp."],
};

export const feed = {
  heading: "Live Feed Infrastructure",
  text: "To provide uninterrupted, clean, and nutritionally rich live feed, we have built comprehensive systems.",
  specs: [
    { title: "SPF Polychaete Culture Units", detail: "with pathogen exclusion protocols" },
    { title: "Artemia Biomass Production", detail: "with controlled feeding" },
    { title: "High-Density Algae Cultivation Systems", detail: "with photobioreactors" },
    { title: "Vertical photobioreactors", detail: "and outdoor raceway ponds" },
  ],
};

export const biosecurity = {
  heading: "Facility Hygiene & Biosecurity",
  text: "Every area of our hatchery adheres to best-in-class biosecurity protocols.",
  measures: [
    { icon: "entry", text: "Disinfectant foot baths and air curtains at every entry point" },
    { icon: "people", text: "Dedicated personnel for each production zone" },
    { icon: "clean", text: "Scheduled sanitation and sterilization procedures" },
    { icon: "access", text: "Visitor access control and farm-to-hatchery separation" },
  ],
} as const;

export const benefits = {
  heading: "Together, these technologies create:",
  items: [
    { icon: "shrimp", title: "Pathogen-Free Environment", text: "High survival and growth of larvae" },
    { icon: "shield", title: "Reduced Disease Outbreaks", text: "Enhanced overall biosecurity" },
    { icon: "monitor", title: "Operational Excellence", text: "24/7 monitoring and control" },
  ],
} as const;
