# Plant Power Prep

Static storefront for **The 4-Week High-Protein Budget Vegan Meal Prep System**.

A brand-new 4-week high-protein vegan meal plan drops every 4 weeks.

- Single 4-Week Plan: **£15.00 GBP**, one-time — [https://payhip.com/b/H8hcd](https://payhip.com/b/H8hcd)
- Monthly Meal Prep Club: **£9.00 GBP / month** — [https://payhip.com/PlantPowerPrep](https://payhip.com/PlantPowerPrep)

The monthly club checkout URL is marked in the HTML (`#monthly-club-checkout`) so it can be swapped for a direct Payhip membership checkout link in one line.

## Pages

- `index.html` — product landing page
- `policies.html` — refunds, privacy, and terms

## Local preview

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Then open [http://127.0.0.1:8000](http://127.0.0.1:8000).
