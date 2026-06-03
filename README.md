# Barkeeper Event Calculator

A vanilla JavaScript web app for planning and costing bartender events — covers recipe costs, staffing, equipment, side costs, buffer calculations, and exports to Excel and PDF. No build tools required.

## Features

- **Event setup** — guest count, event duration, cocktails per guest, breakage/spillage buffer
- **Staffing** — bartender fees (hourly or flat rate), additional staff roles
- **Recipes** — cocktail mix ratios, ingredient quantities per drink, packaging sizes, purchase prices
- **Recipe sliders** — set the planned drink count per recipe; the percentage share updates automatically, and sliders are capped so they never exceed 100% of the total
- **Automatic cost of goods** — per cocktail and for the full planned quantity
- **Equipment** — glassware, bar tools, mobile bar, refrigeration, lighting
- **Side & logistics costs** — setup/teardown, transport, waiting time, consumables, decoration
- **Live cost overview** — running total budget updated as you type
- **Per-cocktail pricing** — break-even price, offer price with profit margin, and expected profit
- **Probabilistic ice planning** — per-recipe ice type (`Cubes`, `Crushed`, or `Both`) with configurable safety stock levels
- **Input validation** — clear error messages before any export
- **Internationalization (i18n)** — full German and English UI, including validation messages, Excel sheets, and PDF summaries
- **Local storage** — save, load, and delete multiple calculations in the browser via `localStorage`; auto-saves the current draft on every change
- **Excel export** — via SheetJS, with separate worksheets for summary, event data, staff, recipes, equipment, and side costs
- **PDF export** — styled calculation summary opened through the browser's print dialog

## Quick Start

The app is fully static — no build step, no dependencies to install.

```bash
# Serve with Python
python3 -m http.server 8000

# Then open http://localhost:8000 in your browser
```

Or simply open `index.html` directly in your browser. SheetJS is bundled locally at `vendor/xlsx.full.min.js`, so Excel export works offline without any CDN dependency.

## How the Calculation Works

### Planned Cocktail Quantity

```
planned cocktails = guests × cocktails per guest
```

Each recipe has a percentage share of the cocktail mix. For example, with 100 guests, 3 cocktails per guest, and a 50% recipe share, the app plans 150 drinks of that recipe.

Each recipe card also has a slider for the planned drink count. Moving the slider automatically recalculates the percentage. Sliders are mutually constrained — you can only increase a recipe up to the remaining free capacity, so the total never exceeds 100%.

### Ingredient Costs

Ingredient costs are calculated from the quantity per drink, purchase price, and packaging size. The app supports compatible unit groups:

- **Volume:** `ml`, `cl`, `l`
- **Mass:** `g`, `kg`
- **Pieces:** `pcs`

The per-drink unit and the packaging unit must belong to the same group. If they don't, validation flags the mismatch.

### Per-Cocktail Pricing

```
break-even price = total budget ÷ planned cocktails
offer price      = break-even price × (1 + profit margin / 100)
expected profit  = (offer price × planned cocktails) − total budget
```

### Ice Planning

Ice requirements are calculated centrally from the planned cocktail quantities. Each recipe can specify an ice type: `Cubes`, `Crushed`, `Both`, or none.

The app uses planning profiles with an average consumption and standard deviation per drink, then calculates an expected quantity and a safety stock. You can set the safety level to 50%, 80%, 90%, or 95%.

Default profiles:

| Ice Type | Average per Drink |
|----------|-------------------|
| Cubes    | 0.18 kg           |
| Crushed  | 0.22 kg           |
| Both     | 0.10 kg each      |

Ice costs are calculated from per-kg prices for cubes and crushed ice and are included in the cost of goods. Ingredients named `Eis`, `Ice`, `Eiswürfel`, or `Crushed Ice` are excluded from normal ingredient costing to avoid double-counting.

## Excel Export

The export includes all inputs and calculated values across separate worksheets:

| Worksheet | Contents |
|-----------|----------|
| **Summary** | Total cost of goods, staff, equipment, side costs, buffer, total budget |
| **Event Data** | Guest count, duration, cocktail quantity, pricing, notes |
| **Staff** | Bartender fees and additional roles |
| **Recipes** | All ingredients, packaging, cost per drink, total costs |
| **Shopping List** | Aggregated ingredient totals, required packages, consumption costs, rounded purchase costs |
| **Ice Planning** | Expected ice needs, safety stock, ice costs by type and cocktail |
| **Equipment** | Glassware, bar tools, optional rental items |
| **Side Costs** | Logistics and miscellaneous costs |

The app validates all inputs before exporting. If there are validation errors, no export is generated.

## PDF Export

Click **Export PDF** to generate a compact, print-optimized calculation summary. The browser opens its print dialog, where you can save the summary as a PDF.

The summary includes:

- Total budget, break-even price, offer price with profit, expected profit
- Event data, buffer, profit margin, ice safety level
- Cost breakdown: goods, staff, equipment/rental, side costs, buffer
- Cocktail mix with planned drinks, ice profiles, recipe costs
- Staff, equipment, and side cost overviews
- Compact shopping list with ice requirements and rounded purchase quantities

## Local Storage

Click **Save** to store the current calculation under its name in `localStorage`. Load or delete saved calculations from the sidebar.

The current draft is also auto-saved locally, so your inputs survive a page reload.

## Project Structure

| File | Purpose |
|------|---------|
| `index.html` | Page structure, CSS/JS/SheetJS imports |
| `styles.css` | Responsive layout and UI styling |
| `app.js` | State management, i18n, calculations, validation, storage, Excel & PDF export |
| `vendor/xlsx.full.min.js` | SheetJS Community Edition (bundled for offline Excel export) |
| `.gitignore` | Standard ignore rules for HTML/JS projects |

## Requirements

- A modern web browser (Chrome, Firefox, Safari, Edge)
- Optional: any static file server (Python, Node, etc.) for local development

## Contributing

Contributions are welcome. Please open an issue to discuss larger changes before submitting a pull request.
