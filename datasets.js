// Registry of datasets selectable via ?data=<key> in the URL.
// To add a new comparison layer, add its GeoJSON script and register an entry here.
const DEFAULT_DATASET = "food";

const DATASETS = {
  food: {
    pageTitle: "Alameda Redlining and Food Insecurity",
    ariaLabel: "Map of 2019 food insecurity rate by census tract",
    headingHtml: "Food Insecurity Rate<br />(2019)",
    scriptSrc: "alameda_food_insecurity_2019.js",
    getData: () => FOOD,
    key: [
      ["#fdf6a2", "1–15%"],
      ["#ffcf5d", "15–25%"],
      ["#FFA500", "25–35%"],
      ["#ff1900", "35–45%"],
      ["#d00026", "45–60%"],
    ],
    tooltip: (p) => `Food insecurity: <b>${p.rate}</b>`,
    footerHtml: `<strong>1937 redlining compared with 2019 food insecurity in Alameda County, CA.</strong>
      Food insecurity data from the map published by the
      <a href="https://www.accfb.org/redlining/" target="_blank" rel="noopener">Alameda County Community Food Bank</a>
      in February 2021 (<a href="https://www.accfb.org/wp-content/uploads/2021/02/ACCFB_blogmap.html" target="_blank" rel="noopener">ACCFB_blogmap.html</a>).
      Food insecurity values are 2019 tract estimates.`,
  },
  asthma: {
    pageTitle: "Alameda Redlining and Asthma Rates",
    ariaLabel: "Map of asthma hospital visits per 10,000 residents by census tract",
    headingHtml: "Asthma Hospital Visits<br />per 10,000 Residents",
    scriptSrc: "alameda_asthma_prevalence.js",
    getData: () => ASTHMA,
    key: [
      ["#fdf6a2", "Lowest (<25)"],
      ["#ffcf5d", "Low (25–40)"],
      ["#FFA500", "Moderate (40–55)"],
      ["#ff1900", "High (55–70)"],
      ["#d00026", "Highest (70+)"],
    ],
    tooltip: (p) => `Asthma visits: <b>${p.rate}</b> per 10,000 (${p.level})`,
    footerHtml: `<strong>1937 redlining compared with asthma rates in Alameda County, CA.</strong>
      Asthma data from
      <a href="https://experience.arcgis.com/experience/be03d78c74454429ab1d3fd9266d4400/page/Population-Characteristics" target="_blank" rel="noopener">OEHHA CalEnviroScreen 5.0</a>,
      showing the age-adjusted rate of emergency department visits for asthma per 10,000
      residents by census tract (averaged from 2022 to 2023) on a 5-level rate scale.`,
  },
};
