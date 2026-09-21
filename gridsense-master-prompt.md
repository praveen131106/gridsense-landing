# GridSense — Landing Page Master Prompt
*Copy everything below into Antigravity, Claude Code, Lovable, Bolt, or any AI website builder to generate the site.*

## Role & Objective

You are a senior product designer and frontend engineer. Build a complete, production-quality, fully responsive marketing website for **GridSense**, an early-stage Indian energy-tech startup. This is a serious B2G (business-to-government) infrastructure product site aimed at DISCOM engineers, operations managers, and utility decision-makers — not a student project, portfolio piece, or generic SaaS template.

Build the entire site now: every section, full copy, components, styling, responsive behavior, and interactions. Make any design or technical decision not specified below yourself, favoring credibility, clarity, and restraint over flashy startup aesthetics. Do not ask clarifying questions — generate the complete site in this pass.

## Brand Snapshot

- **Name:** GridSense
- **Category:** Energy-tech / distribution IoT & analytics (B2G / B2B)
- **Positioning:** Low-cost, self-powered LT distribution monitoring that helps Indian DISCOMs localize losses and catch transformer failures early.
- **Stage:** Prototype / MVP. Read as a real, credible early-stage deep-tech company — not a finished enterprise platform, and not undersold either.

## Product Truth (the ground facts — keep every line of copy accurate to this)

- **The problem:** DISCOMs struggle to identify where electricity is being lost on distribution feeders, and typically only detect distribution-transformer problems once they've become serious — causing financial losses, higher maintenance costs, and outages.
- **The solution:** A low-cost, clamp-on, self-powered sensor node installs directly on distribution poles and measures current, voltage/phase, and harmonic signatures. Nodes communicate with a gateway near the transformer. Comparing measurements between nodes localizes the feeder section where unexplained losses are occurring. The system also flags transformer overload, phase imbalance, and harmonic abnormalities as early warnings.
- **Target customers:** government DISCOMs in India; distribution engineers and operations managers; private electricity distribution franchisees; industrial campuses with internal electricity distribution.

## Content Rules — Do Not Violate

- Never state or imply GridSense is currently deployed with any DISCOM.
- Never reference paying customers, named clients, partnerships, MoUs, or government approvals.
- Never claim patents (granted or pending) or certifications.
- Never cite specific percentage figures for loss reduction, ROI, or savings as *proven* results — frame every benefit as what the system is **designed to do**, not a documented track record.
- Do not invent founder names, team bios, press mentions, or investor logos.
- All dashboard figures, alerts, feeder names, and transformer IDs are illustrative demo data — label them visibly as demo data.
- Keep the MVP/prototype framing visible (hero + About) — early-stage is a normal, even positive, signal to a pilot-seeking government buyer, so disclose it plainly rather than hiding it or overselling around it.

## Tone & Voice

Confident, precise, technically grounded. Use correct domain terms (feeder, LT line, distribution transformer, phase imbalance, harmonic signature) but pair each with a plain-English clause so a non-technical decision-maker can follow along. Say what the system does in plain terms rather than how impressive it sounds — avoid startup-hype language like "revolutionary" or "disrupting the grid." This is infrastructure for a conservative, safety-conscious buyer; let specificity do the persuading, not adjectives.

## Visual Identity

**Design principles** — the reasoning behind every choice below, so decisions stay consistent wherever this brief doesn't spell something out:
- Deep navy + electric cyan should read as an engineering blueprint and a live grid schematic, not as a trendy "dark-mode SaaS" theme — lean into grid-line textures, schematic diagrams, and precise numerals to earn that read.
- Spend the animation budget on **one** signature moment, not scattered fade-ins and hover flourishes on every element.
- Vary panel treatment by what the object actually is — a feature card, a working product-UI mockup, and an alerts list are different things and shouldn't all collapse into the same rounded-corner-plus-shadow box.
- Predominantly left-aligned, document-like rhythm — this is a tool for engineers, not a lifestyle brand, so avoid defaulting to centered marketing blocks throughout.

**Color system** (define as CSS variables):

| Token | Hex | Usage |
|---|---|---|
| Primary Navy | `#0A1930` | Dark backgrounds, nav, footer |
| Navy Surface | `#102A4C` | Panels/surfaces on dark sections |
| Electric Cyan | `#22D3EE` | CTAs, links, data-flow highlights, active states |
| Warning Amber | `#F59E0B` | "Warning"-level status only, used sparingly |
| Critical Ember | `#DC4B3F` | "Critical"-level status only, used sparingly |
| Background Light | `#F8FAFC` | Light-section backgrounds |
| Text Dark | `#0F172A` | Body text on light backgrounds |
| Text Muted | `#64748B` | Secondary/supporting text |
| Border | `#E2E8F0` | Hairlines on light sections |

**Typography:**

| Role | Font | Notes |
|---|---|---|
| Headings | Space Grotesk | Semi-bold/Bold; one deliberate type scale (~1.25–1.333 ratio) rather than ad hoc sizes |
| Body | Inter | Regular/Medium; ~1.6 line-height; keep lines under ~75 characters |
| Data / technical | IBM Plex Mono | Only for genuine instrument-style readouts — dashboard numbers, transformer/feeder IDs — not as a generic "techy" label font elsewhere |

**Layout:** left-align most text blocks and section intros. In the hero, pair a left-aligned headline/CTA block with the sensor diagram anchored to the right (stacked below on mobile) rather than a centered hero over a centered CTA. Cards may center their own icon/heading, but the page's overall rhythm should read as a technical document, not a marketing carousel.

**Motion:** spend the animation budget on one signature moment — a traveling light-pulse tracing sensor → gateway → dashboard — used prominently once (hero and/or System Visualization). If you want a load-in moment, use exactly one, e.g. the hero headline and that pulse animating in together on page load. Elsewhere, keep motion strictly functional: clear hover/focus states on buttons, links, and form fields because they're interactive — not decorative fade-ups repeated on every section or card.

**Panel treatment:** the Dashboard Preview should look like an actual product interface (real UI chrome, a status legend, distinct panels) — not a content card. Feature cards (Why GridSense, Who It's For) can be simple: icon, heading, one line, minimal or no border/shadow. Save borders and elevation for places that genuinely need to read as separate system panels.

**Avoid:** heavy multi-color gradients, glassmorphism/frosted-blur panels, cartoon or hand-drawn illustration, generic corporate stock photography, neumorphism, tracked-out all-caps labels floating above every heading, a "→" appended to every button or link, identical radius-and-shadow on every card regardless of what it is.

**Use deliberately, and sparingly:** one soft radial cyan glow behind the hero's signature visual; a faint blueprint-grid or circuit-trace background texture at low opacity for technical atmosphere.

**Logo:** simple typographic wordmark — "Grid" in the primary text color, "Sense" in electric cyan — optionally preceded by a small signal-pulse glyph. Keep it typographic; don't design an elaborate illustrated mark.

## Full Site Copy & Structure

Build sections in this order. Copy below is ready to use — light refinement for flow is fine, but keep the meaning, restraint, and honesty intact.

### Navigation (sticky)
Logo left. Links: Problem, How It Works, Why GridSense, Dashboard, Who It's For, Impact, About, Contact. CTA button, top-right: **"Request a Pilot"**. On mobile, collapse into a hamburger menu with the same links and CTA.

### Hero
**Headline:** "Know Where Your Grid Is Losing Power, Before It Becomes an Outage."
**Subheadline:** "GridSense is a low-cost, clamp-on monitoring system for LT distribution lines. It helps DISCOM engineers localize feeder losses and catch transformer problems early, without a full smart-grid overhaul."
**Primary CTA:** "Request a Pilot" · **Secondary CTA:** "See How It Works" (smooth-scrolls to How It Works)
**Status pill** near the CTA row, sentence case, not all-caps: "Prototype stage — open to pilot partners"
**Visual:** a custom SVG illustration (not a photo) of a utility pole with LT lines, a glowing clamp-on sensor node, and the signature animated pulse arcing up to a small dashboard-panel graphic. Deep-navy background, faint blueprint-grid texture, one soft cyan glow.

### The Problem
**Headline:** "Losses You Can't See Are Losses You Can't Fix"
**Intro line:** "Distribution losses and transformer failures rarely announce themselves — until the outage, the emergency repair, or the year-end loss report."
Three items:
- **Untraceable feeder losses** — Electricity is lost across LT feeders every day, but pinpointing where on a multi-kilometer feeder it's happening is still a largely manual, reactive exercise.
- **Transformers fail silently** — Overload, phase imbalance, and harmonic distortion often go unnoticed until a distribution transformer has already been damaged.
- **Investigation after the fact** — Without section-level field data, engineers are left diagnosing problems only after they've already caused an outage or a loss.

### How GridSense Works
**Headline:** "From Pole to Dashboard, in Four Steps"
**Intro line:** "GridSense turns a live power grid into a chain of actionable intelligence: power grid, sensor data, loss detection, transformer alert, engineer action."
Four connected steps (horizontal on desktop, vertical on mobile), linked by the signature data-flow pulse — numbered, since this genuinely is a sequence:
1. **Sensor Nodes** — Compact, clamp-on, self-powered nodes install directly on distribution poles and continuously measure current, voltage/phase, and harmonic signatures.
2. **Gateway** — A gateway near the distribution transformer collects readings from nearby sensor nodes and relays them onward.
3. **Analytics** — By comparing readings between adjacent nodes, GridSense's analytics engine narrows down the feeder section where losses are occurring, while continuously watching for transformer overload, phase imbalance, and harmonic abnormalities.
4. **Actionable Alerts** — Engineers and operations teams get clear, early alerts tied to a specific feeder section or transformer, so problems can be addressed before they escalate.

### System Visualization
**Headline:** "Your Distribution Network, Finally Visible"
A larger custom SVG diagram (schematic/blueprint style, not photorealistic): two to three utility poles carrying LT lines across a stylized Indian streetscape silhouette, small glowing clamp-on sensor icons on the lines, a distribution-transformer icon near a gateway box, and the animated cyan data-flow pulse converging upward into a laptop/dashboard-panel graphic with simplified chart shapes. Caption strip beneath the diagram, exactly as specified in the brief:
**POWER GRID → SENSOR DATA → LOSS DETECTION → TRANSFORMER ALERT → ENGINEER ACTION**

### Why GridSense
**Headline:** "Built for Real Indian Distribution Networks"
Five items:
- **Low-cost retrofit deployment** — Clamp-on installation means no rewiring, no service interruption, and no replacement of existing infrastructure.
- **Self-powered nodes** — Designed to run without external power or frequent maintenance, keeping long-term operating costs low.
- **Feeder-section loss localization** — Narrows the search from an entire feeder to a specific section.
- **Transformer health monitoring** — Continuous tracking of load, phase balance, and harmonic quality — the leading indicators of transformer stress.
- **Real-time alerts and analytics** — Issues surface as they emerge, not after an outage.

### Dashboard Preview
**Headline:** "A Clear View of Every Feeder"
**Badge:** "Demo Data" (small tag on the panel — this is a prototype interface, say so in the intro line rather than in a second badge). Intro line: "A first look at the monitoring interface — shown here with illustrative demo data."
Build a realistic styled dashboard UI (real product-UI chrome, not a generic content card) with:
- **Feeder status list** (left) — e.g. "Feeder F-04 — Normal," "Feeder F-07 — Warning," "Feeder F-11 — Normal," "Feeder F-15 — Critical," with colored status dots.
- **Feeder line diagram** (center) — a simplified line with a highlighted "Suspected loss zone" between two node markers.
- **Transformer loading gauge** (right) — e.g. "DT-014 — 92% of rated load" — plus a small phase-balance indicator.
- **Recent alerts** (bottom strip) — e.g. "DT-014: Overload risk detected," "Feeder F-07, Section C: Unexplained loss pattern," "DT-021: Phase imbalance detected," each with a relative demo timestamp ("2h ago," "Yesterday").
- **A small 7-day trend chart** using placeholder demo values.
Keep every feeder/transformer ID realistic but generic (F-04, DT-014) — never reference a real, named utility.

### Who It's For
**Headline:** "Built for the People Who Run the Grid"
Three items:
- **DISCOM engineers** — Section-level visibility into feeder health and transformer condition, without walking the line.
- **Operations and maintenance teams** — Prioritize interventions with early, localized alerts instead of reactive, complaint-driven dispatch.
- **Utility decision-makers** — Evaluate loss-reduction and reliability initiatives with clearer, more granular field data.
Supporting line beneath: "Also built for private distribution franchisees and industrial campuses running their own internal LT networks."

### Impact
**Headline:** "What GridSense Is Built to Deliver"
Four items, goal-framed rather than results-framed:
- **Reduced losses** — Section-level localization helps engineers prioritize the interventions likely to matter most.
- **Faster fault investigation** — Narrow the search from an entire feeder to a specific section between two nodes.
- **Improved transformer reliability** — Catch overload and imbalance patterns before they escalate into failure.
- **Better power reliability** — Fewer unplanned outages for the customers a feeder serves.

### About GridSense
**Headline:** "About GridSense"
**Body:** "GridSense is being built to give India's electricity distribution companies real, granular visibility into their LT networks, turning invisible feeder losses and silent transformer stress into early, actionable signals. The technology is currently at prototype stage, developed with the practical realities of Indian distribution infrastructure in mind: low cost, minimal installation disruption, and rugged, low-maintenance hardware. We're looking to work directly with DISCOMs, franchisees, and industrial campuses through early pilots to refine GridSense for real-world distribution networks."

### Pilot CTA & Contact Form
**Headline:** "Bring GridSense to Your Distribution Network"
**Subtext:** "We're inviting a small number of DISCOMs, franchisees, and industrial campuses to pilot GridSense on live feeders. Tell us about your network and we'll be in touch."
**Fields:** Full Name*, Organization / DISCOM*, Designation / Role, Official Email*, Phone (optional), State / Region, Feeder or Network Details (optional textarea)
**Submit button:** "Request a Pilot"
**Behavior:** client-side validation (required fields, email format). Since no backend is specified, show a polished inline success state on submit — "Pilot request received. Our team will get back to you shortly." — rather than a real network call. *(Wire this to a real email/CRM endpoint once one exists.)*

### Footer
GridSense wordmark + one-line tagline. Nav links repeated. Micro-disclaimer: "Prototype-stage technology." Placeholder contact email (e.g. `contact@gridsense.in`, clearly commented in code as a placeholder to replace). Copyright line: "© 2026 GridSense. All rights reserved."

## Technical & Accessibility Requirements

- **Responsive:** mobile (~375–480px), tablet (~768px), desktop (1280–1920px). The hero visual, dashboard preview, and four-step flow must all degrade gracefully to single-column stacked layouts on mobile.
- **Semantic HTML5:** header/nav/main/section/footer landmarks; one H1 (hero headline); H2 per section; H3 for card/item titles.
- **Accessibility:** WCAG AA contrast (use electric cyan for accents/icons/borders rather than body text on navy — pair navy backgrounds with white/light-gray text instead); alt text on all visuals; visible keyboard focus states; ARIA labels on icon-only buttons and the mobile menu toggle; accessible form labels and error messages; respect `prefers-reduced-motion`.
- **SEO:** descriptive `<title>`, meta description, Open Graph tags, favicon placeholder.
- **Performance:** optimize/compress SVG and image assets; limit to 2–3 font weights per family; lazy-load below-the-fold visuals; avoid unnecessary heavy JS dependencies.
- **Component architecture:** modular sections (Navbar, Hero, ProblemSection, HowItWorks, SystemVisualization, WhyGridSense, DashboardPreview, WhoItsFor, ImpactSection, About, PilotForm, Footer) built from shared Button/Card/Badge/SectionHeading components, with centralized design tokens for color, spacing, and type.
- **Stack:** React + Tailwind CSS is the preferred default where the tool supports it; otherwise clean semantic HTML5/CSS3 with CSS variables and vanilla JS. Defer to the platform's own native conventions where it has one.
- **Working interactions:** every nav link, button, and the mobile menu must actually work (smooth-scroll anchors, a functioning toggle). Where no backend exists, build a polished frontend-only interaction (as in the Pilot form above) rather than a dead or fake-looking button.
- **Icons:** a clean line-icon set (e.g., Lucide/Heroicons-style), not colorful flat illustration icons.

## Final Directive

Build the complete GridSense landing page now — every section above, in full, with the copy provided. Make any remaining design or technical decisions yourself, favoring credibility, clarity, and restraint over flashy startup aesthetics. Do not ask clarifying questions.
