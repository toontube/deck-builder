#!/usr/bin/env node
/**
 * MOZUMA Pricing Power slide — standalone generation
 * Shows Market Average vs MOZUMA price per product category
 */

import { handleCreateDeck } from "./build/tools/create-deck.js";

const slides = [
  {
    type: "chart",
    title: "Licensed IP + scarcity lets us charge 3-5x market rate.",
    chart: {
      chartType: "bar",
      categories: [
        "Plushie",
        "Resin Figure",
        "Comic Book",
        "Art Book",
        "Collector Bundle",
      ],
      series: [
        {
          name: "Market Average",
          values: [12, 18, 8, 35, 80],
        },
        {
          name: "MOZUMA Price",
          values: [29, 49, 30, 99, 299],
        },
      ],
      valueFormat: "$",
    },
  },
];

async function main() {
  const result = await handleCreateDeck({
    fileName: "MOZUMA-Pricing-Slide",
    outputDir: "/Users/max/Downloads",
    theme: "dark",
    slides,
  });

  console.log(`Done! File: ${result.filePath}`);
}

main().catch((err) => {
  console.error("Error:", err);
  process.exit(1);
});
