# Vescio Vector — Architecture & Design

## Product architecture

A lightweight static Node-served web demo with two first-class routes: `/` for the academy-facing marketing site and `/control-center` for a visual-only SaaS operator/admin experience. The demo uses local HTML, CSS, and browser JavaScript with no database, authentication, CRM, payment, or scheduling integrations. Pricing, academy, revenue, and activity values are sample UI data. Billing cadence, navigation, FAQs, and demo requests remain front-end interactions only.

## Approved design direction

### Design movement

**Vescio Command Court**: a refined product-led sports-tech identity based on the user's actual in-app dashboard. It blends the focused depth and information hierarchy of a modern command center with expressive basketball energy, rather than separating the public site into a generic light template.

### Core principles

- Make operations, player development, and financial control legible in seconds.
- Use dark slate and layered dashboard panels to feel native to the real Vescio product.
- Let bright Vector Teal signal activity, focus, and action; reserve other colors for meaningful status or data distinctions.
- Balance technical density with generous spacing, readable contrast, accessible controls, and natural mobile stacking.

### Color philosophy

Use near-black blue slate (`#09161C`) as the canvas, with graduated graphite-blue panels (`#10212A`, `#172A33`) and cool high-contrast text. Luminous Vector Teal (`#35D4C6`) is the unmistakable action/selection color. Muted steel-blue rules and restrained green, amber, and coral values support charts and statuses. A fine, low-contrast diagonal texture adds material depth to select panels without compromising readability. No beige-led surfaces.

### Layout paradigm

A compact dark global header anchors an editorial split hero with basketball photography, contextual product cards, and a rich teal-lit backdrop. A tightly composed proof strip leads into textured feature panels and a full-bleed dark product-story section, with an in-product analytics preview as the anchor. Steps, pricing, FAQ, and CTA sections use tone-on-tone surfaces and clear separators. The control center keeps its persistent operator rail and flexible data canvas, using dark metric cards, fine borders, and teal-coded visualization. Mobile keeps the hierarchy, stacks the hero and data panels, and retains the existing responsive navigation and table behavior.

### Signature elements

- The user's supplied Vescio Vector runner mark, extracted and displayed beside the VESCIO / VECTOR wordmark.
- Hairline teal focus rules, small mono labels, and restrained diagonal technical texture.
- Layered player-pulse and dashboard cards with clearly identified illustrative data.

### Interaction philosophy

Keep every focus state visible, controls comfortable to tap, mobile navigation accessible, and dialogs explicitly closable. Pricing, FAQ, search, sample tabs, and modal continue to work as front-end preview interactions. Clearly disclose non-live demo and sample-data states.

### Animation

Use short 180–260ms ease-out transitions for menus, toggles, and hover elevation. Respect `prefers-reduced-motion`; avoid scroll-jacking and continuous movement. Keep decorative lines static.

### Typography system

Use Space Grotesk for expressive headings and Manrope for readable body copy; DM Mono remains for data labels, microcopy, and chart annotations. Use compact tabular figures in dashboards and strong headline scale contrast.

### Brand essence

The academy operations and development platform that helps basketball programs run cleanly, coach with context, and understand the numbers. Personality: focused, supportive, progressive.

### Brand voice

Confident and coach-aware; specific rather than overpromising. Headlines connect the daily work to player progress, while calls to action stay human and low-pressure.

### Wordmark & logo

Use the runner mark from the supplied logo sheet beside the VESCIO / VECTOR wordmark. Preserve its teal strokes and white runner dot against a dark ground.

### Signature brand color

Vector Teal — `#35D4C6`.
