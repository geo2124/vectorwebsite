# Vescio Vector — Architecture & Design

## Product architecture

A lightweight static Node-served web demo with two first-class routes: `/` for the academy-facing marketing site and `/control-center` for a visual-only SaaS operator/admin experience. The demo uses local HTML, CSS, and browser JavaScript with no database, authentication, CRM, payment, or scheduling integrations. Any pricing, academy, revenue, and activity data shown in the control center is sample UI data only. User actions such as billing cadence, navigation, FAQs, and the demo request modal are front-end interactions only.

## Approved design direction

### Design movement

**Court-side SaaS editorial**: premium sports-performance software meets a confident modern operations console. The public website balances energetic photography, warm ivory space, and deep charcoal product surfaces; the control center uses a compact dark navigation rail and calm data panels. Teal remains the recognizable Vescio signature, lifted from the supplied login screenshot.

### Core principles

- Make the value legible at a glance: one academy platform, three connected disciplines—operations, player development, and finances.
- Give each audience an obvious next step with generous, thumb-friendly calls to action.
- Show the product through plausible interface previews rather than abstract promises.
- Use hierarchy, contrast, and restrained motion to keep dense SaaS information calm and accessible.

### Color philosophy

Deep ink `#0B171B` and blue-charcoal `#122328` echo the reference login screen and give product views a secure, focused feel. Bright teal `#29C7B6` is the ownable action color, signaling momentum and clarity. Warm off-white `#F5F5F0` softens the sales narrative, with soft gray-green surfaces and lime accents reserved for positive progress indicators.

### Layout paradigm

An editorial split hero with asymmetrical media/product layers; a full-bleed dark product proof band; then open, alternating feature and pricing sections. The operator view is a persistent side rail plus a flexible content canvas. Mobile transitions to a compact top bar, stacked content, and horizontally scrollable data tables with clear focus states.

### Signature elements

- A compact “VV” vector mark built from two forward-leaning strokes inside a rounded square.
- Teal trajectory lines and court-mark arcs used sparingly as progress and section motifs.
- Floating, layered product-preview cards with clear labels and believable sample metrics.

### Interaction philosophy

Direct and forgiving: visible focus rings, strong labels, minimum 44px tap targets, explicit close controls, and clear confirmation after demo-request form submission. Controls do not imply real account or billing actions. Use a lightweight pricing-period switch, FAQ disclosure, mobile menu, modal, and admin sidebar tab states.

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

Use a custom typographic “VESCIO VECTOR” wordmark and a separate compact VV mark formed from intersecting forward-motion strokes; avoid a default login-style app badge as the main brand presentation.

### Signature brand color

Vector Teal — `#29C7B6`.
