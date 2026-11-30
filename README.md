# Redlining Comparison Maps — Alameda County

Interactive side-by-side comparison maps examining how 1937 Home Owners' Loan Corporation (HOLC) redlining grades align with modern census-tract outcomes in Alameda County, California.

## URL Parameters

Customize the view using query parameters in the URL:

| Parameter | Values | Default | Description |
| --- | --- | --- | --- |
| `data` | `food`, `asthma` | `food` | Selects the dataset shown in the left map (`food` = 2019 food insecurity rates, `asthma` = asthma emergency department visit rates). |
| `schools` | `true`, `1`, `yes`, `false` | `false` | Shows or hides markers for **ASCEND Middle School**, **Claremont Middle School**, and **West Oakland Middle School**. |

**Examples:**
- `index.html` — [Food insecurity (default) vs. 1937 redlining](https://wise-community.github.io/redlining-comparison-maps/)
- `index.html?data=asthma` — [Asthma rates vs. 1937 redlining](https://wise-community.github.io/redlining-comparison-maps/?data=asthma)
- `index.html?data=food&schools=true` — [Food insecurity vs. 1937 redlining with school markers](https://wise-community.github.io/redlining-comparison-maps/?data=food&schools=true)
- `index.html?data=asthma&schools=true` — [Asthma rates vs. 1937 redlining with school markers](https://wise-community.github.io/redlining-comparison-maps/?data=asthma&schools=true)

## Features

- **Synchronized Dual Maps**: Panning or zooming either map updates the other in lockstep, with a mirrored crosshair cursor showing the corresponding location on the opposite map.
- **2019 Food Insecurity Rate** (`?data=food`): Share of residents experiencing food insecurity by census tract (`1–15%`, `15–25%`, `25–35%`, `35–45%`, `45–60%`).
- **Asthma Hospital Visits** (`?data=asthma`): Age-adjusted emergency department visits for asthma per 10,000 residents (2022–2023 average) by census tract (`<25`, `25–40`, `40–55`, `55–70`, `70+`).
- **1937 HOLC Neighborhood Grades** (right): Historical `A` (*Best*), `B` (*Still desirable*), `C` (*Declining*), and `D` (*Hazardous / redlined*) boundaries. Clicking a graded area opens a popup link to its original 1937 HOLC area description.
- **Optional School Markers** (`?schools=true`): Pinpoints three Oakland middle schools with tooltips and address popups.

## Data Sources

- **Food Insecurity Data**: [Alameda County Community Food Bank](https://www.accfb.org/redlining/) (February 2021 map, [ACCFB_blogmap.html](https://www.accfb.org/wp-content/uploads/2021/02/ACCFB_blogmap.html)), 2019 census tract estimates.
- **Asthma Data**: [OEHHA CalEnviroScreen 5.0 (Population Characteristics)](https://experience.arcgis.com/experience/be03d78c74454429ab1d3fd9266d4400/page/Population-Characteristics) — age-adjusted rate of emergency department visits for asthma per 10,000 residents by census tract (2022–2023 average), 378 Alameda County tracts.
- **1937 Redlining Boundaries**: [Mapping Inequality](https://dsl.richmond.edu/panorama/redlining/), Digital Scholarship Lab, University of Richmond.
- **Basemap Tiles**: Esri `World_Light_Gray_Base`.

## Project Structure

- `index.html` — Page markup, URL parameter handling, dynamic dataset loader, and dual-map synchronization script.
- `datasets.js` — Dataset registry (`DATASETS` and `DEFAULT_DATASET`) configuring titles, legends, tooltips, attributions, and script paths.
- `styles.css` — Two-column plate layout, legend overlays, school pin, mirrored cursor, and footer styles.
- `leaflet.css` — Bundled Leaflet 1.3.1 stylesheet.
- `alameda_food_insecurity_2019.js` — Simplified GeoJSON dataset (`FOOD`) for Alameda County census tracts.
- `alameda_asthma_prevalence.js` — Simplified GeoJSON dataset (`ASTHMA`) for Alameda County census tracts.
- `alameda_holc_grades_1937.js` — Simplified GeoJSON dataset (`HOLC`) for 1937 HOLC graded areas.

## Usage

This is a static site with no build step required. Open `index.html` directly in a browser, serve locally:

```bash
python3 -m http.server 8000
```

or deploy directly with **GitHub Pages**.
