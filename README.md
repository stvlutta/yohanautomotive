# Yohana Automotive Website

Static marketing site for **Yohana Automotive**, a Kenyan car dealership specialising in direct imports, duty-free vehicles, financing, and certified pre-owned cars.

## Structure

- `index.html` – Single-page layout with all sections:
  - Hero / overview
  - Direct import services
  - Financing
  - Duty-free categories (PWD, returning residents, diplomats, expatriates)
  - Inventory (filterable sample data)
  - Sell with us (upload your details & photos form)
  - Schedule appointment
  - Import duty calculator (placeholder estimation – designed to later integrate calculator.co.ke)
  - Overseas stock
  - Blog section (testimonials, video content placeholder, articles)
- `styles.css` – Global styling and responsive layout using white, red and blue as the primary theme.
- `script.js` – Front-end behaviour:
  - Mobile navigation toggle
  - Dynamic inventory and overseas stock rendering
  - Simple submit handlers for forms (alert + reset)
  - Import duty estimation logic (for illustration only)

## Running the Site

No build step is required – it is a simple static site.

You can open it directly or serve it with any static server:

```bash
cd yohanautomotive
open index.html           # macOS, opens in default browser

# or use a lightweight dev server (example with Python 3):
python -m http.server 8000
# then visit http://localhost:8000 in your browser
```

## Integrating the Official Duty Calculator

The duty calculator section currently uses an approximate client-side formula for planning.

When calculator.co.ke exposes an official API or embeddable widget:

- Replace the estimation logic in `script.js` with calls to that API or
- Embed their calculator directly using an `<iframe>` or script snippet if provided.

