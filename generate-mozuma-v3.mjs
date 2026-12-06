#!/usr/bin/env node
/**
 * MOZUMA Investor Pitch Deck — V3 (Daniel's Feedback Integrated)
 * "AI-native company. Physical moat."
 */

import { handleCreateDeck } from "./build/tools/create-deck.js";

const slides = [

  // ═══════════════════════════════════════════════
  // SLIDE 1: COVER — AI-first positioning upfront
  // ═══════════════════════════════════════════════
  {
    type: "cover",
    title: "MOZUMA",
    subtitle: "Experience as a Service for Gaming Studios.",
    tagline:
      "An AI-native company with a physical moat.\nWe fund, build, and sell licensed fan experiences. Studios keep 100% IP.\n\nOperations: entirely AI. Products: entirely physical.",
  },

  // ═══════════════════════════════════════════════
  // SLIDE 2: THE THESIS — What VCs are looking for
  // ═══════════════════════════════════════════════
  {
    type: "two_column",
    title: "The business VCs have been waiting for.",
    left: {
      heading: "What top funds want in 2026",
      items: [
        "Not another app Claude will eat for breakfast",
        "Not deep tech that takes 10 years to monetize",
        "An old business model reborn on AI — end to end",
        "With a moat that's physical, not digital",
        "Already generating revenue",
      ],
    },
    right: {
      heading: "That's MOZUMA",
      items: [
        "Licensed physical products — can't be copied by software",
        "AI agents run the entire operation (2 founders = 10-person output)",
        "Real revenue from Day 1 via crowdfunding",
        "Copyrights, manufacturing relationships, scarcity = durable moat",
        "The intersection of AI operations + physical defensibility",
      ],
    },
  },

  // ═══════════════════════════════════════════════
  // SLIDE 3: THE GAP
  // ═══════════════════════════════════════════════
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

  // ═══════════════════════════════════════════════
  // SLIDE 4: WHY NOW
  // ═══════════════════════════════════════════════
  {
    type: "table",
    title: "Everything is lining up. All at once.",
    headers: ["What's happening", "Why it matters"],
    rows: [
      [
        "Studios need non-dilutive revenue",
        "VC gaming funding down 69-81% since 2022. Studios are actively looking for new income streams.",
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
        "Riot acquired Kanga. Valve opened licensing. Epic took $1.5B from Disney. The shift is happening.",
      ],
    ],
  },

  // ═══════════════════════════════════════════════
  // SLIDE 5: THE CATEGORY — Experience as a Service
  // ═══════════════════════════════════════════════
  {
    type: "cards",
    title: "Experience as a Service (EaaS). We created the category.",
    cards: [
      {
        heading: "FUND",
        body: "We invest $30-55K per campaign. Studios spend nothing. Zero risk for the IP holder.",
      },
      {
        heading: "BUILD",
        body: "Product design, manufacturing in Vietnam/China, QC, premium packaging. End-to-end.",
      },
      {
        heading: "SELL",
        body: "Drop culture campaigns, content, community, fulfillment, customer service.",
      },
      {
        heading: "OWN",
        body: "Studios keep 100% IP. Collect 12% royalty on every unit. Passive income from their world.",
      },
    ],
  },

  // ═══════════════════════════════════════════════
  // SLIDE 6: THE AI ENGINE — moved UP per Daniel
  // ═══════════════════════════════════════════════
  {
    type: "two_column",
    title: "Operations: entirely AI. This is what changes everything.",
    left: {
      heading: "What AI agents run",
      items: [
        "Campaign content (copy, social, ads, translations)",
        "Supplier communications and order management",
        "Backer management and customer service",
        "Financial modeling and campaign planning",
        "Lead scoring and studio outreach",
        "20+ specialized agents across the pipeline",
      ],
    },
    right: {
      heading: "The economics",
      items: [
        "AI ops cost: ~$1,500/month",
        "Equivalent team: $30,000+/month (10 people)",
        "20x cost reduction on operations",
        "This is why net margins are 21-41%",
        "This is why 2 founders can run 6 campaigns",
        "First hire: operations lead at $510K milestone",
      ],
    },
  },

  // ═══════════════════════════════════════════════
  // SLIDE 7: THE PHYSICAL MOAT
  // ═══════════════════════════════════════════════
  {
    type: "two_column",
    title: "The moat is completely physical. AI can't copy this.",
    left: {
      heading: "What makes it defensible",
      items: [
        "Licensed IP with signed contracts and exclusivity",
        "Real physical products: resin figures, art books, plushies, comics",
        "Manufacturing relationships (Vietnam/China) built over years",
        "Unique products: e.g. ship model with metal from the original vessel + museum collaboration",
        "Copyright protection on every design",
      ],
    },
    right: {
      heading: "Why this can't be disrupted",
      items: [
        "No AI can manufacture a resin figure",
        "No software can replace a signed studio license",
        "No app can create the unboxing experience",
        "Physical scarcity is the ultimate moat",
        "Every product is numbered, limited, never restocked",
        "Secondary market prices above retail = proof",
      ],
    },
  },

  // ═══════════════════════════════════════════════
  // SLIDE 8: THE FACTORY — End-to-end pipeline
  // ═══════════════════════════════════════════════
  {
    type: "cards",
    title: "We control the entire pipeline. End to end. No operational risk.",
    cards: [
      {
        heading: "1. PLANNING",
        body: "AI agents: market research, pricing models, product-market fit analysis. Studio approval workflow.",
      },
      {
        heading: "2. DESIGN",
        body: "Product design, 3D modeling, packaging design. Iterative approval with studio IP holders.",
      },
      {
        heading: "3. PRODUCTION",
        body: "Manufacturing partners in Vietnam and China. QC protocols. Max on the ground for oversight.",
      },
      {
        heading: "4. CAMPAIGN",
        body: "Drop culture launch on Kickstarter, Toontube, or Gamefund. AI-generated content. Studio amplification.",
      },
      {
        heading: "5. FULFILLMENT",
        body: "Global shipping from Asia. Tracking, customs, customer service. All AI-managed.",
      },
      {
        heading: "6. COMMUNITY",
        body: "Collector's club, early bird access, repeat purchases. Data feeds next campaign.",
      },
    ],
  },

  // ═══════════════════════════════════════════════
  // SLIDE 9: TOONTUBE PLATFORM
  // ═══════════════════════════════════════════════
  {
    type: "two_column",
    title: "Toontube: our own platform for D2C and crowdfunding.",
    left: {
      heading: "What Toontube does",
      items: [
        "Direct-to-consumer storefront (not dependent on Kickstarter)",
        "Built-in crowdfunding and pledge management",
        "Customer data ownership (email, purchase history, preferences)",
        "Upsells, add-ons, and post-campaign sales",
        "Collector profiles and purchase tracking",
      ],
    },
    right: {
      heading: "Why it matters",
      items: [
        "Kickstarter takes 13% in fees. Toontube: ~3% (Stripe only)",
        "We own the customer relationship, not a platform",
        "Enables mini-drops between major campaigns",
        "Fan purchase data improves every future campaign",
        "Foundation for the Collector's Club membership",
      ],
    },
  },

  // ═══════════════════════════════════════════════
  // SLIDE 10: PROOF — Yamato
  // ═══════════════════════════════════════════════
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
        "350 backers shipped globally",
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

  // ═══════════════════════════════════════════════
  // SLIDE 11: PRODUCT VISUALS placeholder
  // ═══════════════════════════════════════════════
  {
    type: "content",
    title: "The product IS the experience.",
    subtitle: "[ADD PRODUCT PHOTOS / VIDEO QR CODES HERE]",
    body: "This slide should contain:\n\n• Yamato art book — open spread showing print quality\n• Premium packaging — the unboxing experience\n• Standoff 2 plushie and Toilet Guy resin renders\n• Factory footage from Vietnam/China production\n• QR code linking to video walkthrough\n\nYou can't talk about physical products and give zero illustration.\nAdd images directly in PowerPoint/Keynote after export.",
    footnote: "Replace this placeholder with actual product images and video links.",
  },

  // ═══════════════════════════════════════════════
  // SLIDE 12: PIPELINE
  // ═══════════════════════════════════════════════
  {
    type: "table",
    title: "Approved pipeline: $590K+ contracted. 5 products across 3 studios.",
    headers: ["Product", "Studio", "Channel", "Status"],
    rows: [
      ["Naval Legends Art Book", "Wargaming (World of Warships)", "Kickstarter", "Pre-launch, May 1"],
      ["Standoff2 Plushie", "Axlebolt (Standoff 2)", "Toontube", "Production, April"],
      ["Toilet Guy Resin Figure", "Axlebolt (Standoff 2)", "Toontube", "Production, April"],
      ["MSM3 Drop #2", "Mad Skills Motocross 3", "Toontube", "Planning"],
      ["WoW Board Game", "Wargaming (World of Warships)", "Gamefund", "Planning"],
    ],
  },

  // ═══════════════════════════════════════════════
  // SLIDE 13: MEGA CAMPAIGN CEILING
  // ═══════════════════════════════════════════════
  {
    type: "two_column",
    title: "The ceiling for IP campaigns is $1M-$15M. We're just starting.",
    left: {
      heading: "Proven transmedia mega campaigns",
      items: [
        "Dark Souls Board Game: $5.45M (video game IP)",
        "Binding of Isaac Card Game: $6.7M (video game IP)",
        "Monster Hunter Board Game: $4.4M (video game IP)",
        "Transformers Comics Compendium: $4M (licensed IP)",
        "Good Omens Graphic Novel: $3M (book/TV IP)",
        "Cosmere RPG: $15.1M (book IP)",
        "Brandon Sanderson books: $41.7M (all-time record)",
      ],
    },
    right: {
      heading: "Our thesis",
      items: [
        "Our average campaign today: $50-100K",
        "The market ceiling for IP-driven campaigns: $1M-$15M",
        "As we sign larger studios with bigger audiences, campaign sizes grow exponentially",
        "We believe 1 in 5 campaigns will break into 6-7 figures",
        "Board games + comics + collectibles = multiple product lines per IP",
        "One studio relationship can generate $1M+ across product types",
      ],
    },
  },

  // ═══════════════════════════════════════════════
  // SLIDE 14: PRICING POWER — Market vs MOZUMA
  // ═══════════════════════════════════════════════
  {
    type: "chart",
    title: "Licensed IP + scarcity lets us charge 3-5x market rate.",
    chart: {
      chartType: "bar",
      categories: ["Plushie", "Resin Figure", "Comic Book", "Art Book", "Collector Bundle"],
      series: [
        { name: "Market Average", values: [12, 18, 8, 35, 80] },
        { name: "MOZUMA Price", values: [29, 49, 30, 99, 299] },
      ],
      valueFormat: "$",
    },
  },

  // ═══════════════════════════════════════════════
  // SLIDE 15: COLLECTOR'S CLUB — Retention moat
  // ═══════════════════════════════════════════════
  {
    type: "two_column",
    title: "The Collector's Club: every backer becomes a repeat buyer.",
    left: {
      heading: "How it works",
      items: [
        "Every buyer joins the MOZUMA Collector's Club automatically",
        "Members get early bird access to every future drop",
        "Founding members (Yamato backers) get permanent VIP status",
        "Points system rewards repeat purchases",
        "Community votes on upcoming designs and colorways",
        "Pre-produced models become collections — fans complete sets",
      ],
    },
    right: {
      heading: "Why this matters for investors",
      items: [
        "Pop Mart has 46M members driving repeat blind box purchases",
        "Loot Crate hit $165M/yr on subscription collectibles",
        "CMON Zombicide backers follow across campaigns ($9.15M cumulative)",
        "Our model: NOT subscription (avoids Loot Crate's operational death)",
        "Instead: access-gated drops + FOMO + set completion psychology",
        "Target: 40%+ repeat purchase rate across campaigns",
      ],
    },
  },

  // ═══════════════════════════════════════════════
  // SLIDE 16: DROP CULTURE OPERATING SYSTEM
  // ═══════════════════════════════════════════════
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
        "Pre-campaign tease sequence (14 days of hype)",
        "Secondary market prices above retail = proof of scarcity",
      ],
    },
    right: {
      heading: "Tier Architecture (Fear of God model)",
      items: [
        "Gateway ($30-60): Recruit new fans, low friction",
        "Core ($80-150): Primary revenue, best value, numbered editions",
        "Hero ($200-400): Limited 50-100 units, sells out in 48hrs",
        "Whale ($500+): Everything + exclusive, completionists",
        "25% premium tier adoption (vs 5-10% industry average)",
        "40-80% add-on revenue post-campaign via pledge manager",
      ],
    },
  },

  // ═══════════════════════════════════════════════
  // SLIDE 17: DISTRIBUTION
  // ═══════════════════════════════════════════════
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

  // ═══════════════════════════════════════════════
  // SLIDE 18: MARKET SIZE
  // ═══════════════════════════════════════════════
  {
    type: "stats",
    title: "A blind spot in a $36.8B market. Growing 20% yearly.",
    stats: [
      { value: "$36.8B", label: "Licensed collectibles + gaming merch TAM" },
      { value: "$609M", label: "Licensed gaming collectibles (SAM)" },
      { value: "$3-5M", label: "Our target, Year 3 (<1% share)" },
    ],
  },

  // ═══════════════════════════════════════════════
  // SLIDE 19: COMPETITION
  // ═══════════════════════════════════════════════
  {
    type: "table",
    title: "Nobody else sits where we sit.",
    headers: ["Company", "What they do", "What we do differently"],
    rows: [
      ["Makeship (~$20M rev)", "Zero-risk for YouTubers. Plushies only.", "Gaming studios. Every product type. Story-driven drops."],
      ["Fangamer (~$35M rev)", "Studios pay upfront. Generic merch.", "We pay. Studios risk nothing. Every drop has a narrative."],
      ["Pop Mart ($1.8B rev, $37B)", "Own IP. Blind boxes. Retail.", "Licensed gaming IP. Direct to fans. Built around the game's world."],
      ["Funko (down 90%)", "Mass production. Retail. Destroying inventory.", "Limited drops. Sold direct. Each one is a cultural event."],
    ],
  },

  // ═══════════════════════════════════════════════
  // SLIDE 20: TEAM
  // ═══════════════════════════════════════════════
  {
    type: "two_column",
    title: "Two founders + AI agents. Built to scale lean.",
    left: {
      heading: "Max Shashkov — CEO, Product",
      items: [
        "Co-founded Mangafy (webcomic creators platform)",
        "Built Toontube (D2C commerce + crowdfunding platform)",
        "Runs end-to-end: design, manufacturing, campaigns, fulfillment",
        "On the ground in Vietnam/China for production",
        "5 years converging on this exact problem",
      ],
    },
    right: {
      heading: "Daniel Steiner — Co-Founder, Investor",
      items: [
        "Founded Whale Communications (Goldman Sachs, Soros)",
        "Acquired by Microsoft, 2006",
        "18+ years as entrepreneur & pre-seed investor",
        "Capital strategy + exit playbook experience",
        "Network across finance and tech ecosystems",
      ],
    },
  },

  // ═══════════════════════════════════════════════
  // SLIDE 21: FINANCIALS + EXIT
  // ═══════════════════════════════════════════════
  {
    type: "table",
    title: "5 approved campaigns in 2026. Every year, we double.",
    headers: ["", "2026", "2027", "2028", "2029", "2031"],
    rows: [
      ["Gross Revenue", "$510K", "$820K", "$1.5M", "$3.2M", "$6.5M"],
      ["Net Income", "$109K", "$262K", "$516K", "$1.2M", "$2.69M"],
      ["Net Margin", "21%", "32%", "34%", "38%", "41%"],
      ["Studios", "3", "3", "6", "12", "25"],
      ["Campaigns", "6", "18", "18", "35", "55"],
    ],
  },

  // ═══════════════════════════════════════════════
  // SLIDE 22: EXIT PATHS
  // ═══════════════════════════════════════════════
  {
    type: "table",
    title: "How investors make money.",
    headers: ["Exit path", "Who", "Comparable", "Multiple"],
    rows: [
      ["Gaming studio acquisition", "Riot, Epic, Valve, Wargaming", "Riot acquired Kanga (fan engagement)", "3-5x rev"],
      ["Consumer products co.", "Hasbro, Bandai Namco, Jazwares/Berkshire", "Spin Master / Melissa & Doug: 10.5x EBITDA", "2-4x rev"],
      ["Pop Mart acquisition", "Western gaming beachhead", "Pop Mart: $37B mkt cap, licensing gaming IP", "5-10x rev"],
      ["Platform acquisition", "Whatnot ($11.5B), BackerKit", "Whatnot needs hype product supply for live selling", "5-10x rev"],
    ],
  },

  // ═══════════════════════════════════════════════
  // SLIDE 23: THE ASK
  // ═══════════════════════════════════════════════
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

  // ═══════════════════════════════════════════════
  // SLIDE 24: CLOSING
  // ═══════════════════════════════════════════════
  {
    type: "cover",
    title: "MOZUMA",
    subtitle: "Experience as a Service for Gaming.",
    tagline:
      "AI-native operations. Physical moat. 3 studios signed. 6 campaigns approved. $590K+ pipeline.\n\nmax@mozuma.co  |  mozuma.co  |  toontube.co",
  },
];

async function main() {
  console.log("Generating MOZUMA Investor Pitch Deck V3...\n");
  const result = await handleCreateDeck({
    fileName: "MOZUMA-Pitch-Deck-V3",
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
