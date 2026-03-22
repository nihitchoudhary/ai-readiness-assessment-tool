# AI Readiness Assessment Tool

AI Readiness Assessment Tool is a SharePoint-ready assessment app designed for Research and Development departments to measure AI maturity, validate evidence-backed capabilities, identify governance and data risks, and generate a practical roadmap for scalable, secure, production-ready AI adoption.


The contains a static web tool to validate AI readiness in a Research and Development department using an evidence-weighted strategic assessment model.

## What it does

- Scores R&D AI readiness across strategy, data, platform, governance, talent, and delivery.
- Discounts unsupported maturity claims when evidence is missing.
- Flags critical control gaps.
- Produces an executive dashboard and roadmap.
- Runs fully in the browser with no backend dependency.
- Exports and imports assessment data as JSON.

## SharePoint publishing

This app is designed to be uploaded as static files to SharePoint.

### Option 1: Site Assets + Embed web part

1. Upload `index.html`, `styles.css`, and `app.js` to a SharePoint document library such as `Site Assets/SAM-AIR/`.
2. Open the uploaded `index.html` file to confirm the site serves the JavaScript and CSS correctly.
3. Add an `Embed` web part or a link on a SharePoint modern page that points to the hosted `index.html`.
4. If your tenant blocks script execution from document libraries, use an SPFx wrapper or an approved hosting location inside your Microsoft 365 environment.

### Option 2: Wrap inside SPFx later

If your SharePoint environment requires stricter packaging, use these files as the UI payload inside an SPFx web part. Because the app is plain HTML/CSS/JS with no build step, the logic can be moved with minimal rework.

## Local preview

Run a simple static file server from this folder:

```bash
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000).

## Suggested tailoring

You should tune the dimension weights, control statements, and recommendation text for your company before broad rollout, especially if:

- your R&D work is regulated;
- you use agentic workflows in production;
- your governance model already defines approval gates;
- you want department-specific scoring thresholds.
