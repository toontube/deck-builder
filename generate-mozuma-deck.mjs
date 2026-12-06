#!/usr/bin/env node
/**
 * MOZUMA Investor Pitch Deck — V2 (Rebuilt)
 * Generated via deck-builder MCP internals
 */

import { handleCreateDeck } from "./build/tools/create-deck.js";

const slides = [

  // ──────────────────────────────────────────────
  // SLIDE 1: COVER
  // ──────────────────────────────────────────────
  {
    type: "cover",
    title: "MOZUMA",
    subtitle: "Experience Infrastructure for Gaming Studios.",
    tagline:
      "Disney-scale fan experiences. Funded, built, and sold by us.\nStudios keep 100% IP. Collect 12% royalty. Risk nothing.",
  },

  // ──────────────────────────────────────────────
  // SLIDE 2: THE GAP (Disney vs Gaming)
  // ──────────────────────────────────────────────
  {
    type: "chart",
    title: "Disney generated $63B in licensed merch. Gaming does 4x less.",
    chart: {
      chartType: "bar",
      categories: ["Disney", "Gaming"],
      series: [{ name: "Licensed Merch Revenue ($B)", values: [63, 15.5] }],
      valueFormat: "$",
    },
  },

  // ──────────────────────────────────────────────
  // SLIDE 3: WHY NOW — Timing
  // ──────────────────────────────────────────────
  {
    type: "table",
    title: "Everything is lining up. All at once.",
    headers: ["What's happening", "Why it matters"],
    rows: [
      [
        "Studios need non-dilutive revenue",
        "VC gaming funding down 69-81% since 2022. Studios are looking for new income.",
      ],
      [
        "Scarcity is beating mass production",
        "Pop Mart: $37B market cap, 107% YoY growth. Funko: down 90%, destroying inventory.",
      ],
      [
        "Fans already make unlicensed merch",
        "Thousands sell fan-made gaming merch on Etsy. Studios see $0 from it.",
      ],
      [
        "Studios want physical experiences",
        "Riot acquired Kanga. Valve opened licensing. Epic took $1.5B from Disney. The shift is real.",
      ],
    ],
  },

  // ──────────────────────────────────────────────
  // SLIDE 4: THE CATEGORY — What we built
  // ──────────────────────────────────────────────
  {
    type: "cards",
    title: "We created a new category.",
    cards: [
      {
        heading: "FUND",
        body: "We invest $30-55K per campaign. Studios spend nothing.",
      },
      {
        heading: "BUILD",
        body: "Product design, manufacturing, QC, packaging. End-to-end.",
      },
      {
        heading: "SELL",
        body: "Campaign, content, community, fulfillment, customer service.",
      },
      {
        heading: "OWN",
        body: "Studios keep 100% IP. Collect 12% royalty on every unit sold.",
      },
    ],
  },

  // ──────────────────────────────────────────────
  // SLIDE 5: HOW IT WORKS — Studio vs MOZUMA
  // ──────────────────────────────────────────────
  {
    type: "table",
    title: "They make the game. We make the physical experience.",
    headers: ["MOZUMA delivers", "Studios do"],
    rows: [
      ["Product design and all creative assets", "Approve the creative"],
      ["Manufacturing, quality control, supply chain", "Share the drop with their players"],
      ["Campaign, content, community management", "Collect 12% royalty on every unit"],
      ["Fulfillment and customer service", "Keep 100% IP ownership"],
    ],
  },

  // ──────────────────────────────────────────────
  // SLIDE 6: PROOF — Yamato First Drop
  // ──────────────────────────────────────────────
  {
    type: "two_column",
    title: "First drop: Yamato x World of Warships",
    left: {
      heading: "Campaign Economics",
      items: [
        "Revenue: $54,000 at 135% of goal",
        "Production cost: -$30,000",
        "Platform fees (13%): -$7,020",
        "Book development: -$5,000",
        "Studio royalty (12% gross): -$6,480",
        "MOZUMA net profit: $5,500 (10% net)",
        "Timeline: 4 months concept to delivery",
      ],
    },
    right: {
      heading: "Quality Signals",
      items: [
        "350 backers shipped",
        "5.0 / 5.0 star rating",
        "< 1% refund rate",
        "$0 ad spend (100% organic)",
        "25% chose premium tier ($200+)",
        "First campaign — margins improve with scale",
        "",
        "After first success campaign Wargaming approved 4 more.",
      ],
    },
  },

  // ──────────────────────────────────────────────
  // SLIDE 7: PIPELINE
  // ──────────────────────────────────────────────
  {
    type: "table",
    title: "Approved pipeline: $590K+ contracted.",
    headers: ["Product", "Studio", "Channel", "Status"],
    rows: [
      ["Naval Legends Art Book", "Wargaming (World of Warships)", "Kickstarter", "Pre-launch, May 1"],
      ["Standoff2 Plushie", "Axlebolt (Standoff 2)", "Toontube", "Production, April launch"],
      ["Toilet Guy Resin Figure", "Axlebolt (Standoff 2)", "Toontube", "Production, April launch"],
      ["MSM3 Drop #2", "Mad Skills Motocross 3", "Toontube", "Planning"],
      ["WoW Board Game", "Wargaming (World of Warships)", "Gamefund", "Planning"],
    ],
  },

  // ──────────────────────────────────────────────
  // SLIDE 8: THE OPERATING SYSTEM
  // ──────────────────────────────────────────────
  {
    type: "two_column",
    title: "We don't run campaigns. We orchestrate cultural moments.",
    left: {
      heading: "Drop Culture Methodology",
      items: [
        "14-day drops, not 30-day stores",
        "50%+ revenue in first 48 hours",
        "Limited runs. Never restocked. Ever.",
        "Chase mechanics: 1-in-10 surprise inserts",
        "Pre-campaign tease sequence (14 days)",
        "Secondary market validates scarcity",
      ],
    },
    right: {
      heading: "Tier Architecture",
      items: [
        "Gateway ($30-60): Recruit new fans",
        "Core ($80-150): Primary revenue, best value",
        "Hero ($200-400): Limited to 50-100 units, sells out in 48hrs",
        "Whale ($500+): Everything + exclusive",
        "25% premium tier adoption (vs 5-10% industry avg)",
        "40-80% add-on revenue post-campaign",
      ],
    },
  },

  // ──────────────────────────────────────────────
  // SLIDE 9: PRICING POWER
  // ──────────────────────────────────────────────
  {
    type: "chart",
    title: "We don't compete on price. Licensed IP + scarcity = 3-5x market rate.",
    chart: {
      chartType: "bar",
      categories: [
        "Candle $15",
        "Plushie $19",
        "Resin $45",
        "Art Book $99",
        "Bundle $399",
      ],
      series: [{ name: "Gross Margin %", values: [70, 59, 53, 45, 35] }],
      valueFormat: "%",
    },
  },

  // ──────────────────────────────────────────────
  // SLIDE 10: DISTRIBUTION
  // ──────────────────────────────────────────────
  {
    type: "two_column",
    title: "Studios are the marketing. We spend almost nothing on ads.",
    left: {
      heading: "How we reach fans",
      body: "Studios post to their 100K-50M players. Free. Creator army picks it up. Reactions, unboxings, shares. Near-zero customer acquisition cost.",
    },
    right: {
      heading: "The math (by studio size)",
      items: [
        "Small studio (100K-500K players): $8-15K revenue",
        "Mid studio (1M-10M players): $25-50K revenue",
        "Major studio (10M-50M+): $50-150K+ revenue",
        "Yamato (Wargaming, 50M+ players): $54K on $0 ad spend",
        "That's our floor, not our ceiling.",
      ],
    },
  },

  // ──────────────────────────────────────────────
  // SLIDE 11: MARKET SIZE
  // ──────────────────────────────────────────────
  {
    type: "stats",
    title: "A blind spot in a $36.8B market. Growing 20% yearly.",
    stats: [
      { value: "$36.8B", label: "Licensed collectibles + gaming merch TAM" },
      { value: "$609M", label: "Licensed gaming collectibles (SAM)" },
      { value: "$3-5M", label: "Our target, Year 3 (<1% share)" },
    ],
  },

  // ──────────────────────────────────────────────
  // SLIDE 12: COMPETITION
  // ──────────────────────────────────────────────
  {
    type: "table",
    title: "Nobody else sits where we sit.",
    headers: ["Company", "What they do", "What we do differently"],
    rows: [
      [
        "Makeship (~$20M rev)",
        "Zero-risk for YouTubers. Plushies only.",
        "Gaming studios. Every product type. Story-driven drops.",
      ],
      [
        "Fangamer (~$35M rev)",
        "Studios pay upfront. Generic merch.",
        "We pay. Studios risk nothing. Every drop has a narrative.",
      ],
      [
        "Pop Mart ($1.8B rev, $37B mkt cap)",
        "Own IP. Blind boxes. Retail.",
        "Licensed gaming IP. Direct to fans. Built around the game's world.",
      ],
      [
        "Funko (down 90%)",
        "Mass production. Retail. Destroying inventory.",
        "Limited drops. Sold direct. Each one is a cultural event.",
      ],
    ],
  },

  // ──────────────────────────────────────────────
  // SLIDE 13: UNFAIR ADVANTAGE + FLYWHEEL
  // ──────────────────────────────────────────────
  {
    type: "cards",
    title: "Our moat deepens with every drop.",
    cards: [
      {
        heading: "Studio Lock-In",
        body: "Multi-campaign contracts. Studios that ship once, ship again. 3 studios signed, expanding.",
      },
      {
        heading: "Manufacturing Network",
        body: "Vietnam/China factories with tested QC pipelines. Takes 6-12 months to replicate.",
      },
      {
        heading: "Toontube Platform",
        body: "Proprietary D2C + pledge management. Data flywheel on fan purchasing behavior.",
      },
      {
        heading: "AI Operations",
        body: "Campaign content, supplier comms, backer management automated. 2 people = 10-person output.",
      },
      {
        heading: "Campaign Data",
        body: "Every drop teaches pricing, product-market fit, and conversion per genre. Competitors start at zero.",
      },
    ],
  },

  // ──────────────────────────────────────────────
  // SLIDE 14: TEAM
  // ──────────────────────────────────────────────
  {
    type: "two_column",
    title: "Two founders + AI agents. Built to scale lean.",
    left: {
      heading: "Max Shashkov — CEO, Product",
      items: [
        "Co-founded Mangafy (webcomic creators platform)",
        "Built Toontube (D2C commerce infrastructure)",
        "Runs end-to-end: design, manufacturing, campaigns, fulfillment",
        "5 years converging on this exact problem",
      ],
    },
    right: {
      heading: "Daniel Steiner — Co-Founder, Investor",
      items: [
        "Founded Whale Communications (Goldman Sachs, Soros)",
        "Acquired by Microsoft, 2006",
        "18+ years as entrepreneur & pre-seed investor",
        "Brings capital strategy + exit experience",
      ],
    },
  },

  // ──────────────────────────────────────────────
  // SLIDE 15: AI-NATIVE OPERATIONS
  // ──────────────────────────────────────────────
  {
    type: "two_column",
    title: "AI agents handle what used to require 10 people.",
    left: {
      heading: "What AI runs",
      items: [
        "Campaign content generation (copy, social, ads)",
        "Supplier communications and order management",
        "Backer management and customer service",
        "Financial modeling and campaign planning",
        "Lead scoring and studio outreach",
      ],
    },
    right: {
      heading: "The economics",
      items: [
        "AI ops cost: ~$1,500/month",
        "Equivalent headcount: $30,000+/month",
        "20x cost reduction on operations",
        "This is why margins are 27%+ at small scale",
        "First hire: operations lead at $510K revenue milestone",
      ],
    },
  },

  // ──────────────────────────────────────────────
  // SLIDE 16: FINANCIALS
  // ──────────────────────────────────────────────
  {
    type: "table",
    title: "5 approved campaigns in 2026. Every year after, we double.",
    headers: ["", "2026", "2027", "2028", "2029", "2031"],
    rows: [
      ["Gross Revenue", "$510K", "$820K", "$1.5M", "$3.2M", "$6.5M"],
      ["Net Income", "$109K", "$262K", "$516K", "$1.2M", "$2.69M"],
      ["Net Margin", "21%", "32%", "34%", "38%", "41%"],
      ["Studios", "3", "3", "6", "12", "25"],
      ["Campaigns", "6", "18", "18", "35", "55"],
    ],
  },

  // ──────────────────────────────────────────────
  // SLIDE 17: EXIT PATHS (NEW)
  // ──────────────────────────────────────────────
  {
    type: "table",
    title: "How investors make money.",
    headers: ["Exit path", "Who", "Comparable", "Multiple range"],
    rows: [
      [
        "Acquired by gaming studio",
        "Riot, Epic, Valve, Wargaming",
        "Riot acquired Kanga (fan engagement)",
        "3-5x revenue",
      ],
      [
        "Acquired by consumer products co.",
        "Hasbro, Bandai Namco, Jazwares",
        "Spin Master / Melissa & Doug: 10.5x EBITDA",
        "2-4x revenue",
      ],
      [
        "Acquired by Pop Mart",
        "Western gaming beachhead",
        "Pop Mart: $37B mkt cap, expanding into gaming IP",
        "5-10x revenue",
      ],
      [
        "Acquired by platform",
        "Whatnot ($11.5B), BackerKit",
        "Whatnot needs hype product supply",
        "5-10x revenue",
      ],
    ],
  },

  // ──────────────────────────────────────────────
  // SLIDE 18: THE ASK
  // ──────────────────────────────────────────────
  {
    type: "two_column",
    title: "Raising $100K. Deploying 6 approved campaigns.",
    left: {
      heading: "Where the money goes",
      items: [
        "6 campaign production: $55K",
        "12 months runway: $18K",
        "First operations hire (6 mo): $12K",
        "Marketing + new studios: $10K",
        "Buffer: $5K",
      ],
    },
    right: {
      heading: "What $100K unlocks",
      items: [
        "2026 Revenue: $510K (projected)",
        "Net Income: $109K",
        "At Year 3 ($3-5M rev), company valued at $15-50M",
        "Structure: SAFE at $1.5M cap + revenue share floor",
        "Investor gets downside protection AND upside participation",
      ],
    },
  },

  // ──────────────────────────────────────────────
  // SLIDE 19: CLOSING
  // ──────────────────────────────────────────────
  {
    type: "cover",
    title: "MOZUMA",
    subtitle: "Experience Infrastructure for Gaming.",
    tagline:
      "3 studios signed. 6 campaigns approved. $590K+ contracted pipeline.\n\nmax@mozuma.co  |  mozuma.co  |  toontube.co",
  },
];

async function main() {
  console.log("Generating MOZUMA Investor Pitch Deck V2...\n");

  const result = await handleCreateDeck({
    fileName: "MOZUMA-Pitch-Deck-V2",
    outputDir: "/Users/max/Downloads",
    theme: "dark",
    slides,
  });

  console.log(`Done! ${result.slideCount} slides generated.`);
  console.log(`File: ${result.filePath}`);
}

main().catch((err) => {
  console.error("Error:", err);
  process.exit(1);
});
