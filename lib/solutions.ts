/** Products & Solutions copy, word for word from the existing page and the client's brief. */

export const solutionsHero = {
  heading: "Products & Solutions",
  subtitle: ["Integrated Aquaculture Solutions.", "From Elite Genetics to Sustainable Harvests."],
  index: [
    { label: "Post-Larvae", href: "#post-larvae" },
    { label: "Broodstock", href: "#broodstock" },
    { label: "Live Feed", href: "#live-feed" },
    { label: "Farms", href: "#farms" },
    { label: "Upcoming Plans", href: "#upcoming" },
  ],
};

export const postLarvae = {
  heading: ["SPF Litopenaeus vannamei", "Post-Larvae (PLS)"],
  text: "At the heart of Sapthagiri Hatcheries lies our world-class SPF L. vannamei post-larvae production. Each larva is the result of meticulous breeding, rigorous screening, and superior nutrition. Sourced from genetically elite broodstock, our PLs are grown in ultra-hygienic, biosecure environments and are consistently tested for all major pathogens.",
  survival: { title: "High Survival Rates", text: "Consistently above 90%, even in challenging pond environments." },
  benefits: [
    { title: "Fast Growth and Uniformity", text: "Genetically selected for rapid growth, even body size, and early harvest." },
    { title: "Adaptability", text: "Suitable for all Indian climatic zones and farming systems (extensive, semi-intensive, intensive)." },
    { title: "Global Certification", text: "Approved and certified by CAA, MPEDA, and BAP, meeting both domestic and export standards." },
    { title: "Stages Offered", text: "Available from PL10 to PL15+ to match farmers’ nursery and grow-out preferences." },
  ],
};

export const broodstock = {
  heading: "Elite Broodstock Program",
  lead: "Sapthagiri’s broodstock program is the backbone of our genetic performance. In partnership with Hendrix Genetics and Kona Bay, our SPF brooders are selected from lines that demonstrate superior feed conversion, faster growth, reproductive efficiency, and resilience to stress and disease.",
  process:
    "Each broodstock undergoes rigorous quarantine, multi-stage PCR testing, and conditioning in climate-controlled tanks with customized salinity, temperature, and biosecurity settings.",
  resultLabel: "The result:",
  results: ["Consistent spawning", "Superior nauplii quality", "Long-term genetic advancement"],
};

export const liveFeed = {
  heading: "Live Feed Innovations",
  text: "We are India’s first hatchery to establish fully biosecure SPF polychaete worm culture facilities, producing both bloodworms and sandworms. These live feeds are naturally rich in essential fatty acids, amino acids, vitamins, and hormones.",
  additional: "Additionally, our in-house production of premium Artemia biomass and high-density algae supports:",
  broodstock: {
    title: "Broodstock nutrition",
    source: "Bloodworms and sandworms, essential for:",
    items: ["Boosting fecundity and spawning consistency in broodstock"],
  },
  larval: {
    title: "Larval development",
    source: "Bloodworms and sandworms, essential for:",
    items: ["Improving larval molting, gut health, and survivability"],
    additionalItems: [
      "Larval mouth opening and early stage development",
      "Stable nutritional profiles without contamination",
      "Fully traceable, consistent feed quality throughout the year",
    ],
  },
};

export const farms = {
  heading: "Vannamei Aquaculture Farms",
  text: "Our in-house Vannamei shrimp farms, spanning over 200 hectares, serve as live demonstration units for sustainable, high-performance aquaculture.",
  featuresLabel: "Key Highlights",
  features: [
    { title: "3-Phase Farming System", text: "Strategic planning to maximize output while minimizing risk." },
    { title: "Smart Monitoring", text: "Real-time IoT-based water quality tracking and feed optimization." },
    { title: "Eco-Friendly Practices", text: "Zero-antibiotic usage, probiotic-based pond management, and water recirculation." },
  ],
  results: {
    title: "Farming Results",
    text: "Up to 8,200 kg/ha yield, 90%+ survival, and excellent FCR of 1.1–1.2.",
  },
  closing: "These farms serve as training, trial, and benchmarking platforms for our clients and partners.",
};

export type Plan = { title: string; intro: string; items: { title?: string; text: string }[]; outro: string };

export const upcoming = {
  heading: "Upcoming Plans",
  status: "These projects are in development. They are not yet operational.",
  processing: {
    title: "Processing Plant",
    intro:
      "Sapthagiri Hatcheries is establishing a world-class shrimp processing plant designed to deliver export-quality, value-added seafood with full traceability and compliance. Engineered to meet global standards, this facility will include:",
    items: [
      { text: "Fully automated lines for raw, cooked, and IQF shrimp formats" },
      { text: "Cold-chain systems to preserve freshness and product integrity" },
      { text: "Integrated traceability from pond to packaging" },
      { text: "Sustainable operations with advanced effluent treatment systems" },
    ],
    outro:
      "Once launched, this facility will complete Sapthagiri’s seed-to-market ecosystem, empowering farmers with better value and connecting Indian aquaculture directly to global markets.",
  } satisfies Plan,
  feed: {
    title: "Custom Feed Solutions",
    intro:
      "Our nutrition scientists are formulating specialized, phase-specific feeds for shrimp larvae, juveniles, and broodstock. These micro-bound and micro-coated diets are designed for:",
    items: [
      { text: "Enhanced digestibility and gut health" },
      { text: "Stage-wise energy distribution for growth and stress resistance" },
      { text: "Climate-specific nutrient balancing for Indian pond conditions" },
    ],
    outro: "Once launched, these feeds will allow farmers to integrate Sapthagiri’s seed-to-harvest nutrition ecosystem.",
  } satisfies Plan,
  probiotic: {
    title: "Probiotic Manufacturing",
    intro: "A proprietary line of hatchery and grow-out probiotics is under development, tailored for Indian aquaculture conditions. These include:",
    items: [
      { title: "Water Probiotics", text: "Improve pond microbial balance, reduce harmful ammonia/nitrite." },
      { title: "Gut Probiotics", text: "Promote beneficial microflora in shrimp intestines, increase disease resistance, and improve FCR." },
    ],
    outro: "All probiotic strains will be developed and tested at our in-house microbiology and qPCR labs for efficacy, shelf life, and stability.",
  } satisfies Plan,
  closing: "Sapthagiri’s integrated solutions form a complete ecosystem — from elite genetics and nutrition to diagnostics, biosecurity, and farm management.",
};

export const closingCta = {
  heading: ["From Genetics to Harvest.", "One Complete Aquaculture Ecosystem."],
  text: "Discover how Sapthagiri integrates genetics, nutrition, diagnostics, biosecurity and farm management to advance aquaculture.",
};
