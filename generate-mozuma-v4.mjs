#!/usr/bin/env node
/**
 * MOZUMA Investor Pitch Deck — V4 (Final)
 *
 * Design principles applied:
 * - AI + Physical moat on slide 1 (Daniel: "first or second line")
 * - Cut the meta "what VCs want" slide (all 4 investors said cut it)
 * - 19 slides main deck (Konvoy: "15-16 max" → 19 with 3 image placeholders)
 * - Image placeholders for products, campaigns, factory (Daniel: "zero illustration = fail")
 * - Brand personality in the language (Lerer: "make me feel it")
 * - Mega campaigns with image space (Dark Souls $5.4M, Binding of Isaac $6.7M)
 * - Collector's Club labeled as "launching" not "will build" (Konvoy feedback)
 * - EaaS category named (Daniel feedback)
 * - Toontube gets prominence (Daniel: "it appears casually in a row")
 * - Social proof placeholders (Lerer: "one fan reaction > 5 slides of charts")
 */

import { handleCreateDeck } from "./build/tools/create-deck.js";

const slides = [

  // ═══════════════════════════════════════════════
  // 1. COVER — AI + Physical moat UPFRONT
  // ═══════════════════════════════════════════════
  {
    type: "cover",
    title: "MOZUMA",
    subtitle: "Experience as a Service for Gaming Studios.",
    tagline:
      "AI-native operations. Physical moat.\nWe fund, build, and sell licensed fan experiences.\nStudios keep 100% IP. Collect 12% royalty. Risk nothing.",
  },

  // ═══════════════════════════════════════════════
  // 2. THE GAP — Emotional hook
  // ═══════════════════════════════════════════════
  {
    type: "chart",
    title: "Gaming is 2x Disney's size. Its merch revenue is 4x smaller.",
    chart: {
      chartType: "bar",
      categories: ["Disney Licensed Merch", "Gaming Licensed Merch"],
      series: [{ name: "Annual Revenue ($B)", values: [63, 15.5] }],
      valueFormat: "$",
    },
  },

  // ═══════════════════════════════════════════════
  // 3. WHY — One line that reframes everything
  // ═══════════════════════════════════════════════
  {
    type: "content",
    title: "The answer isn't demand. It's infrastructure.",
    body: "Gaming studios sit on $189B in player spend and have no way to turn fans into physical product buyers.\n\nNot because fans won't buy. Because nobody ever built the machine.\n\nDisney has 10,000 people in their consumer products division. The average gaming studio has zero.\n\nWe built that machine. It runs on AI. And the products are real.",
    footnote: "Experience as a Service (EaaS) — a new category.",
  },

  // ═══════════════════════════════════════════════
  // 4. WHY NOW — Timing
  // ═══════════════════════════════════════════════
  {
    type: "table",
    title: "Everything is lining up. All at once.",
    headers: ["What's happening", "Why it matters"],
    rows: [
      [
        "Studios need non-dilutive revenue",
        "VC gaming funding down 69-81% since 2022. Studios are desperate for new income.",
      ],
      [
        "Scarcity is crushing mass production",
        "Pop Mart: $37B market cap, 107% YoY. Funko: down 90%, destroying inventory.",
      ],
      [
        "Fans already make unlicensed merch",
        "Thousands on Etsy. Studios see $0. We make it official and split the revenue.",
      ],
      [
        "The biggest studios are moving",
        "Riot acquired Kanga. Valve opened IP licensing. Epic took $1.5B from Disney.",
      ],
    ],
  },

  // ═══════════════════════════════════════════════
  // 5. HOW IT WORKS — The EaaS model
  // ═══════════════════════════════════════════════
  {
    type: "cards",
    title: "Experience as a Service. One partner. Zero risk. Pure upside.",
    cards: [
      {
        heading: "WE FUND",
        body: "We invest $30-55K per campaign. Studios spend $0. We absorb all financial risk.",
      },
      {
        heading: "WE BUILD",
        body: "Product design, 3D modeling, manufacturing in Vietnam/China, QC, premium packaging.",
      },
      {
        heading: "WE SELL",
        body: "Drop culture campaigns, AI-generated content, community, fulfillment, customer service.",
      },
      {
        heading: "THEY EARN",
        body: "Studios keep 100% IP. Collect 12% royalty on every unit. Approve creative and share with players.",
      },
    ],
  },

  // ═══════════════════════════════════════════════
  // 6. THE DUAL MOAT — The core thesis
  // ═══════════════════════════════════════════════
  {
    type: "two_column",
    title: "AI runs the company. Physics protects it.",
    left: {
      heading: "Operations: entirely AI",
      items: [
        "20+ specialized AI agents across the pipeline",
        "Campaign content, supplier comms, backer management",
        "Financial modeling, lead scoring, customer service",
        "Cost: $1,500/month (vs $30K+/month for 10 people)",
        "2 founders running 6 campaigns simultaneously",
        "This is why net margins are 21-41%",
      ],
    },
    right: {
      heading: "Moat: entirely physical",
      items: [
        "Licensed IP with signed exclusivity contracts",
        "Real products: resin, art books, plushies, comics, board games",
        "Manufacturing network built over years (Vietnam/China)",
        "Unique items: ship model with metal from the original vessel",
        "Every product numbered, limited, never restocked",
        "No AI can manufacture this. No app can disrupt it.",
      ],
    },
  },

  // ═══════════════════════════════════════════════
  // 7. THE FACTORY — Full pipeline control
  // ═══════════════════════════════════════════════
  {
    type: "cards",
    title: "We control the entire pipeline. Planning to doorstep.",
    cards: [
      {
        heading: "PLAN",
        body: "AI: market research, pricing, product-market fit. Studio signs off on concept.",
      },
      {
        heading: "DESIGN",
        body: "3D modeling, product design, packaging. Iterative approval with IP holders.",
      },
      {
        heading: "PRODUCE",
        body: "Vietnam/China manufacturing. QC protocols. Founder on the ground for oversight.",
      },
      {
        heading: "LAUNCH",
        body: "Drop culture campaign on Kickstarter, Toontube, or Gamefund. AI content engine.",
      },
      {
        heading: "SHIP",
        body: "Global fulfillment from Asia. Tracking, customs, returns. All AI-managed.",
      },
      {
        heading: "RETAIN",
        body: "Collector's Club. Early access. Repeat purchases. Data feeds the next drop.",
      },
    ],
  },

  // ═══════════════════════════════════════════════
  // 8. PROOF: PILOT PHASE — 3 projects validated the model
  // ═══════════════════════════════════════════════
  {
    type: "two_column",
    title: "Pilot phase: 3 projects. Model validated. Now we scale.",
    left: {
      heading: "Yamato Art Book — Pilot #1",
      items: [
        "Studio: Wargaming (World of Warships, 50M+ players)",
        "Revenue: $54,000 at 135% of goal",
        "Net profit: $5,500 (10% — first campaign ever)",
        "350 backers shipped. 5.0/5.0 rating. <1% refunds.",
        "25% chose the premium $200+ tier",
        "$0 ad spend. 100% organic.",
        "After first success campaign Wargaming approved 4 more.",
      ],
    },
    right: {
      heading: "Pilots #2 & #3 — In production now",
      items: [
        "Standoff 2 Plushie — Axlebolt (65M+ downloads)",
        "Toilet Guy Resin Figure — Axlebolt",
        "Both launching April on Toontube",
        "",
        "What the pilots proved:",
        "✓ Studios say yes when risk is zero",
        "✓ Fans pay 3-5x market rate for licensed scarcity",
        "✓ One successful drop unlocks multi-campaign contracts",
        "✓ The system works. Time to scale it.",
      ],
    },
  },

  // ═══════════════════════════════════════════════
  // 9. PRODUCT VISUALS — Image placeholder
  // ═══════════════════════════════════════════════
  {
    type: "content",
    title: "You can't talk about physical products without showing them.",
    body: "[FULL-BLEED PRODUCT IMAGES]\n\n• Yamato art book — open spread, print quality close-up\n• Premium packaging — the unboxing IS the experience\n• Standoff 2 plushie + Toilet Guy resin figure renders\n• Factory footage from Vietnam production line\n• QR code → 60-second video walkthrough\n\nAdd images and video links directly in PowerPoint after export.",
  },

  // ═══════════════════════════════════════════════
  // 10. PIPELINE — Pilot done, now scaling
  // ═══════════════════════════════════════════════
  {
    type: "table",
    title: "Pilots done. $590K+ potential revenue from approved projects.",
    headers: ["Product", "Studio", "Channel", "Phase"],
    rows: [
      ["Yamato Art Book", "Wargaming (WoW)", "Kickstarter", "✓ PILOT — Shipped"],
      ["Standoff2 Plushie", "Axlebolt", "Toontube", "✓ PILOT — Production"],
      ["Toilet Guy Resin", "Axlebolt", "Toontube", "✓ PILOT — Production"],
      ["Naval Legends Art Book", "Wargaming (WoW)", "Kickstarter", "SCALE — Pre-launch May 1"],
      ["MSM3 Drop #2", "Mad Skills MX3", "Toontube", "SCALE — Planning"],
      ["WoW Board Game", "Wargaming (WoW)", "Gamefund", "SCALE — Planning"],
    ],
  },

  // ═══════════════════════════════════════════════
  // 11. MEGA CEILING — What's possible
  // ═══════════════════════════════════════════════
  {
    type: "two_column",
    title: "The ceiling is $1M-$15M per campaign. We're at $54K.",
    left: {
      heading: "Proven IP transmedia campaigns",
      items: [
        "Binding of Isaac (video game → cards): $6.7M",
        "Dark Souls (video game → board game): $5.45M",
        "Monster Hunter (video game → board game): $4.4M",
        "Transformers (IP → comics compendium): $4.0M",
        "Good Omens (IP → graphic novel): $3.0M",
        "Bloodborne (video game → board game): $4.0M",
        "Cosmere RPG (books → tabletop): $15.1M",
      ],
    },
    right: {
      heading: "[ADD: CAMPAIGN IMAGES HERE]",
      items: [
        "Add screenshots of these mega campaigns",
        "Show the product quality and backer counts",
        "Visual proof that IP transmedia = massive revenue",
        "",
        "Our thesis: as we sign larger studios,",
        "1 in 5 campaigns breaks into 6-7 figures.",
        "One IP can generate $1M+ across product types.",
      ],
    },
  },

  // ═══════════════════════════════════════════════
  // 12. TOONTUBE — Own platform
  // ═══════════════════════════════════════════════
  {
    type: "two_column",
    title: "Toontube: our own platform. Not dependent on Kickstarter.",
    left: {
      heading: "What it does",
      items: [
        "Direct-to-consumer storefront + crowdfunding",
        "Pledge management and post-campaign upsells",
        "Customer data ownership (not Kickstarter's)",
        "Mini-drops between major campaigns",
        "Collector profiles and purchase tracking",
      ],
    },
    right: {
      heading: "Why it changes the economics",
      items: [
        "Kickstarter takes 13% in fees",
        "Toontube: ~3% (Stripe processing only)",
        "10% margin improvement on every Toontube campaign",
        "We own the fan relationship forever",
        "Foundation for the Collector's Club",
      ],
    },
  },

  // ═══════════════════════════════════════════════
  // 13. COLLECTOR'S CLUB — Retention moat
  // ═══════════════════════════════════════════════
  {
    type: "two_column",
    title: "The Collector's Club turns one-time buyers into lifetime fans.",
    left: {
      heading: "Launching with campaign #2",
      items: [
        "Every buyer joins automatically",
        "Early bird access to every future drop",
        "Founding members (Yamato backers) get permanent VIP",
        "Pre-produced models become collections — fans complete sets",
        "Community votes on designs and colorways",
        "Points reward repeat purchases",
      ],
    },
    right: {
      heading: "The proof this works at scale",
      items: [
        "Pop Mart: 46M members, $1.8B revenue",
        "CMON Zombicide: same backers across campaigns ($9.15M cumul.)",
        "Maestro Media: $15M+ cumulative from repeat gaming IP backers",
        "We avoid subscription (killed Loot Crate at $165M/yr)",
        "Instead: access-gated drops + FOMO + set completion",
        "Target: 40%+ repeat purchase rate",
      ],
    },
  },

  // ═══════════════════════════════════════════════
  // 14. PRICING POWER — Market vs MOZUMA
  // ═══════════════════════════════════════════════
  {
    type: "chart",
    title: "Licensed IP + scarcity = 3-5x what generic products sell for.",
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
  // 15. MARKET + COMPETITION — Combined
  // ═══════════════════════════════════════════════
  {
    type: "stats",
    title: "$36.8B market. Nobody owns the gaming segment.",
    stats: [
      { value: "$36.8B", label: "Licensed collectibles + gaming merch (TAM)" },
      { value: "$609M", label: "Licensed gaming collectibles (SAM)" },
      { value: "$3-5M", label: "Our Year 3 target (<1% of SAM)" },
      { value: "$37B", label: "Pop Mart market cap — on designer toys alone" },
    ],
  },

  // ═══════════════════════════════════════════════
  // 16. COMPETITION
  // ═══════════════════════════════════════════════
  {
    type: "table",
    title: "They sell products. We build worlds.",
    headers: ["Company", "Their model", "Our difference"],
    rows: [
      ["Makeship (~$20M)", "Plushies for YouTubers. Zero risk.", "Gaming studios. Every product type. Story-driven drops."],
      ["Fangamer (~$35M)", "Studios pay upfront. Generic merch.", "We fund it. Studios risk nothing. Every drop has narrative."],
      ["Pop Mart ($37B mkt cap)", "Own IP. Blind boxes. Retail.", "Licensed gaming IP. Direct to fans. Built around the game."],
      ["Funko (down 90%)", "Mass production. Retail.", "Limited drops. Each one a cultural event. Never restocked."],
    ],
  },

  // ═══════════════════════════════════════════════
  // 17. TEAM — Founder-market fit
  // ═══════════════════════════════════════════════
  {
    type: "two_column",
    title: "Two founders who've done this before. AI agents that never sleep.",
    left: {
      heading: "Max Shashkov — CEO",
      items: [
        "Built Mangafy (webcomic platform) → Toontube (D2C commerce)",
        "5 years building the creative + commerce stack that became MOZUMA",
        "Runs design, manufacturing, campaigns, fulfillment end-to-end",
        "On the ground in Vietnam/China for production oversight",
      ],
    },
    right: {
      heading: "Daniel Steiner — Co-Founder",
      items: [
        "Founded Whale Communications (Goldman Sachs, Soros fund)",
        "Acquired by Microsoft, 2006",
        "18+ years as entrepreneur and pre-seed investor",
        "Capital strategy, exit playbook, finance network",
      ],
    },
  },

  // ═══════════════════════════════════════════════
  // 18. FINANCIALS + EXIT — Combined per feedback
  // ═══════════════════════════════════════════════
  {
    type: "table",
    title: "The path from $510K to $6.5M — and how investors exit.",
    headers: ["", "2026", "2027", "2028", "2031", "Exit range"],
    rows: [
      ["Revenue", "$510K", "$820K", "$1.5M", "$6.5M", ""],
      ["Net Income", "$109K", "$262K", "$516K", "$2.69M", ""],
      ["Net Margin", "21%", "32%", "34%", "41%", ""],
      ["Studios", "3", "3", "6", "25", ""],
      ["Campaigns", "6", "18", "18", "55", ""],
      ["Company Value", "", "", "$4-7M", "$15-50M", "3-10x revenue"],
    ],
  },

  // ═══════════════════════════════════════════════
  // 19. THE ASK
  // ═══════════════════════════════════════════════
  {
    type: "two_column",
    title: "$100K deploys 6 approved campaigns. $590K+ potential revenue.",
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
      heading: "The deal",
      items: [
        "SAFE at $1.5M post-money cap",
        "Revenue share floor: 8% of net until 1x returned",
        "Downside protection + full upside participation",
        "At $6.5M revenue (2031): 3-10x multiple = $15-50M+ valuation",
        "This is happening. The only question is how fast.",
      ],
    },
  },

  // ═══════════════════════════════════════════════
  // 20. CLOSING
  // ═══════════════════════════════════════════════
  {
    type: "cover",
    title: "MOZUMA",
    subtitle: "Experience as a Service.",
    tagline:
      "3 pilots shipped. Model validated. $590K+ potential from approved projects.\nNow we scale.\n\nmax@mozuma.co  |  mozuma.co  |  toontube.co",
  },
];

async function main() {
  console.log("Generating MOZUMA Pitch Deck V4 (Final)...\n");
  const result = await handleCreateDeck({
    fileName: "MOZUMA-Pitch-Deck-V4",
    outputDir: "/Users/max/Downloads",
    theme: "dark",
    slides,
  });
  console.log(`${result.slideCount} slides → ${result.filePath}`);
}

main().catch((err) => { console.error(err); process.exit(1); });
