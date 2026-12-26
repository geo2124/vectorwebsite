# Vescio Vector — Architecture & Design

## Product architecture

A lightweight static Node-served web demo with two first-class routes: `/` for the academy-facing marketing site and `/control-center` for a visual-only SaaS operator/admin experience. The demo uses local HTML, CSS, and browser JavaScript with no database, authentication, CRM, payment, or scheduling integrations. Any pricing, academy, revenue, and activity data shown in the control center is sample UI data only. User actions such as billing cadence, navigation, FAQs, and the demo request modal are front-end interactions only.

## Approved design direction

### Design movement

**Vector Court Editorial**: a fresh, high-contrast sports SaaS identity that combines crisp contemporary editorial layouts, kinetic basketball energy, and polished product UI. It carries forward the supplied runner mark and recognizable Vector Teal while moving away from beige surfaces.

### Core principles

- Make the platform's three connected disciplines immediately legible: academy operations, player development, and finances.
- Pair energetic brand expression with calm, credible product previews and direct, human calls to action.
- Keep every surface bright and breathable unless a dark section is used deliberately to create contrast and focus.
- Maintain clear hierarchy, accessible contrast, responsive layouts, and low-friction interactions.

### Color philosophy

Clean white and cool, pale mint replace beige as the dominant canvas. Deep ink creates confident contrast; Vector Teal (`#11B6AA` / `#29C7B6`) remains the ownable action and momentum color, supported by focused citron and vivid blue accents inspired by court energy. Dark surfaces are used selectively for product proof, not as the default background. Keep text readable and accent color use disciplined.

### Layout paradigm

An editorial split hero with an asymmetric photography/product composition; a concise high-energy proof ribbon; open feature panels and a contrasting product-story band; then clean pricing and FAQ sections. Use bolder spacing, larger typographic statements, crisp borders, soft color fields, and selective overlap instead of beige cards. The operator view retains its persistent rail plus flexible data canvas while adopting brighter surfaces and stronger teal-coded hierarchy. Mobile stacks content naturally and keeps data tables horizontally scrollable.

### Signature elements

- The supplied Vescio Vector runner mark extracted from the reference image, shown alongside a refined VESCIO / VECTOR wordmark.
- Teal trajectory lines, runner/court-inspired arcs, and restrained vivid accents used sparingly.
- Floating, layered product-preview cards with clearly labeled illustrative metrics.

### Interaction philosophy

Direct and forgiving: visible focus rings, strong labels, minimum 44px tap targets, explicit close controls, and clear confirmation after demo-request form submission. Controls do not imply real account or billing actions. Preserve the lightweight pricing-period switch, FAQ disclosure, mobile menu, modal, and admin sidebar tab states.

### Animation

Use short 180–260ms ease-out transitions for menus, toggles, and hover elevation. Respect `prefers-reduced-motion`; avoid scroll-jacking and continuous movement. A subtle one-time hero reveal is acceptable, and decorative court lines remain static.

### Typography system

Use **Manrope** for headings and body text, paired with **DM Mono** for tiny uppercase labels, data tags, and chart annotations. Large headlines use tight tracking and a compact line-height; readable body copy is 16–18px. Keep dense control-center values aligned with tabular numerals.

### Brand essence

The academy operations and development platform that helps basketball programs run cleanly, coach with context, and understand the numbers. Personality: **focused, supportive, progressive**.

### Brand voice

Confident and coach-aware; specific rather than overpromising. Headlines connect the daily work to player progress, while CTAs feel human and low-pressure.

- “Build better systems around every player.”
- “See how Vescio fits your academy.”

### Wordmark & logo

Use the runner mark from the user's supplied sub-logo sheet beside a custom VESCIO / VECTOR wordmark. Preserve the mark's bright teal strokes and white runner dot; display it over a deep ink-green ground where needed for contrast. Do not replace it with generic iconography.

### Signature brand color

Vector Teal — `#11B6AA`, paired with the established brighter reference teal `#29C7B6` for energetic highlights.
