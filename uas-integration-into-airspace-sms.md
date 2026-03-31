Project Brief: UAS-SMS Quick Reference Guide

Stack: React + Vite, deployed to GitHub Pages under keith-PAI org. Single index.html entry point. No backend, no database. All content hardcoded in the app.

Build a React/Vite single-page application called "UAS Integration SMS Quick Reference Guide" for PAI Consulting (paiconsulting.com). This is a public-facing educational resource for aviation safety professionals. Deploy target is GitHub Pages.

## Purpose
A practical reference explaining how commercial and military drone proliferation creates new hazard categories that legacy SMS frameworks (14 CFR Part 5) may not address. Target audience: SMS practitioners, aviation safety managers, FAA-regulated operators.

## Tech Stack
- React + Vite
- No external UI libraries (custom CSS only)
- No backend or database
- react-to-print or browser print CSS for PDF download
- iframe auto-resize support via postMessage (so the Squarespace embed matches the app's full height automatically — no scrollbars inside the iframe)

## Design
- Color scheme: deep slate navy (#0f1c2e) background, electric blue (#1e90ff) accents, amber (#f59e0b) for hazard/warning callouts, white text
- Clean aviation ops dashboard aesthetic
- Sticky left sidebar navigation on desktop, hamburger menu on mobile
- Smooth scroll-to-section navigation
- PAI Consulting branding in header (text logo is fine, link to paiconsulting.com)

## Sections / Features

### 1. Hero Banner
Title: "UAS Integration into Airspace SMS: A Quick Reference Guide"
Subtitle: "How drone proliferation is creating hazard categories your legacy SMS may not address"
"Download PDF" button (triggers browser print)
"Why This Matters Now" — 3 news context cards in a row referencing:
  - AI-autonomous drone interception systems entering mixed airspace (counter-UAS platforms like net-capture systems)
  - Counter-drone industry scaling globally (European defense push, C-UAS infrastructure)
  - Commercial UAS achieving survey-grade precision and FAA clearance for operations over people

### 2. SMS Pillar Navigation
Four tabbed sections, each reframed for UAS:
  a. Safety Policy — Part 107, Remote ID (Part 89), UTM, LAANC explainers
  b. Safety Risk Management — UAS hazard taxonomy + interactive risk matrix
  c. Safety Assurance — Monitoring C-UAS events, mixed-equipage reporting considerations
  d. Safety Promotion — Training gaps, culture shift for UAS integration

### 3. UAS Hazard Taxonomy (in Safety Risk Management section)
Flippable/expandable cards for each hazard category:
  - Rogue UAS Incursion
  - C-UAS System Interference (GPS jamming/spoofing from counter-drone systems)
  - BVLOS Corridor Conflicts
  - Autonomous UAS Behavior (AI-driven, unpredictable maneuvering)
  - Mixed-Equipage Wake/Proximity Conflicts
  - Payload Drop Hazards
  - Remote ID Spoofing
Each card: What it is | Why legacy SMS misses it | Recommended SMS addition

### 4. Interactive Risk Matrix
Dropdown to select UAS scenario type (survey drone, military C-UAS, delivery UAS, inspection UAS)
Auto-populates a 5x5 severity/likelihood matrix with pre-set hazard ratings for that scenario type
Static data, no calculations needed — just display the right matrix for the selection

### 5. SMS Gap Checklist (15 items)
Checkboxes for UAS-specific SMS considerations
Running count: "X of 15 addressed"
Items cover: Remote ID policy, BVLOS SOP, C-UAS reporting protocol, mixed-equipage training, UTM integration, etc.

### 6. Regulatory Quick Reference
Accordion list:
  - 14 CFR Part 107 (Small UAS Rule)
  - 14 CFR Part 89 (Remote ID)
  - 14 CFR Part 5 (SMS)
  - FAA UTM Framework
  - LAANC
  - FAA UAS Integration IPP
Each: one-sentence plain-English summary + formal citation

### 7. Glossary
Inline tooltip definitions for key terms throughout the app: UTM, BVLOS, C-UAS, Remote ID, RID, LAANC, PPK, GCP, mixed-equipage, geofencing

### 8. Footer
"Published by PAI Consulting | paiconsulting.com | SMS experts since [year]"
"This guide is for informational purposes only and does not constitute regulatory or legal advice."

## File Structure
Standard Vite React structure. Keep components modular — one file per major section. Use a `data/` folder for all hardcoded content (hazard cards, matrix data, checklist items, reg references).

## Squarespace iframe Embed Support

Add this script to the app's root component (App.jsx), inside a useEffect:

  useEffect(() => {
    const sendHeight = () => {
      window.parent.postMessage(
        { type: 'resize', height: document.body.scrollHeight },
        '*'
      );
    };
    sendHeight();
    window.addEventListener('resize', sendHeight);
    const observer = new ResizeObserver(sendHeight);
    observer.observe(document.body);
    return () => {
      window.removeEventListener('resize', sendHeight);
      observer.disconnect();
    };
  }, []);

Then in the Squarespace Code Block where the iframe lives, include this 
listener script alongside the iframe:

  <script>
    window.addEventListener('message', function(e) {
      if (e.data && e.data.type === 'resize') {
        document.querySelector('iframe').style.height = e.data.height + 'px';
      }
    });
  </script>

Include a comment in the README explaining both pieces so whoever manages 
the Squarespace side knows what to paste.

## Print / PDF
Add a print stylesheet that: hides nav, renders all sections vertically, adjusts colors for white background, adds PAI header/footer. The "Download PDF" button triggers window.print().

Build this completely. Start with the project scaffold, then build section by section. Ask me before making any major design decisions not specified here.

