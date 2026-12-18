# Part I: Workshop Learnings — IIT Delhi Makerspace FDP 2.0

**Programme:** Design as Problem Solving (7-Day Residential Faculty Development Programme)  
**Host & Venue:** [IIT Delhi Makerspace](https://makerspace.iitd.ac.in/About.html) (Labs 216 & 220, 99B Academic Complex West)  
**Organiser:** Maker Bhavan Foundation (MBF)  
**Participant:** Dr. Kiran N. Wakchaure (Sanjivani University)  
**Dates:** 5–11 December 2026 (documented through Day 6; Day 7 Exhibition scheduled 11 Dec 2026, 2–4 pm)

> **Documentation Scope:** Day-wise notes synthesize the official programme brochure, daily timetable, faculty presentation decks (Days 2, 4, and 5), hardware assembly and firmware guides (Day 3), session transcripts and participant notes (Days 2–6), and Makerspace workbench photographs. Day 7 live exhibition outcomes remain scheduled and marked pending.

---

## 1. Programme Context

**Maker Bhavan Foundation (MBF)** conducts this seven-day residential FDP so engineering faculty experience user-centered design thinking, systems analysis, and digital fabrication firsthand and bring studio-style project courses back to their home institutions. Two ~20-participant cohorts rotate across electronics, CAD/3D printing, laser cutting, CNC machining, and structured studio blocks.

---

## Expert Faculty & Resource Persons

| Photo | Name | Designation & Institution | Official Profile |
| :---: | :--- | :--- | :--- |
| ![Prof. Jyoti Kumar](assets/images/experts/jyoti-kumar.jpg) | **Prof. Jyoti Kumar** | Professor, Department of Design, IIT Delhi | [Official Profile](https://design.iitd.ac.in/faculty/jyoti-kumar) |
| ![Prof. Jay Dhariwal](assets/images/experts/jay-dhariwal.png) | **Prof. Jay Dhariwal** | Associate Professor, Department of Design & Faculty In-charge, IIT Delhi Makerspace | [Official Profile](https://design.iitd.ac.in/faculty/jay-dhariwal) |
| ![Prof. P. V. Madhusudhan Rao](assets/images/experts/p-v-madhusudhan-rao.png) | **Prof. P. V. Madhusudhan Rao** | Professor, Departments of Design and Mechanical Engineering, IIT Delhi | [Official Profile](https://design.iitd.ac.in/faculty/p-v-madhusudhan-rao) |
| ![Prof. Sunil Jha](assets/images/experts/sunil-jha.jpg) | **Prof. Sunil Jha** | Associate Dean, Research & Development, IIT Delhi | [Official Profile](https://research.iitd.ac.in/admins) |
| ![Prof. Srinivasan Venkataraman](assets/images/experts/srinivasan-venkataraman.png) | **Prof. Srinivasan Venkataraman** | Associate Professor, Department of Design, IIT Delhi | [Official Profile](https://design.iitd.ac.in/faculty/srinivasan-venkataraman) |
| ![Prof. Pramod Khadilkar](assets/images/experts/pramod-khadilkar.png) | **Prof. Pramod Khadilkar** | Associate Professor, Department of Design, IIT Delhi | [Official Profile](https://design.iitd.ac.in/faculty/pramod-khadilkar) |

---

## 2. Day-by-Day Learnings (Days 1–7)

### Day 1 · 5 Dec 2026 — Makerspace Foundations I *(Plan + Arrival Note)*
- **Schedule:** Session 1 — DIY Electronics (Makerspace); Session 2 — CAD: 2D/3D Design & 3D Printing (Makerspace).
- **Planned Scope:** Hands-on introduction to electronics prototyping, 2D/3D parametric CAD, and rapid fabrication workflows in rotating ~20-member groups.
- **Arrival Note:** A four-hour train delay on 5 December delayed travel arrival (Dr. Kiran Wakchaure and Dr. Vasudev Senger); personal Day 1 session observations remain unrecorded.

### Day 2 · 6 Dec 2026 — Design as Problem Solving · Empathize · Define *(Prof. Jyoti Kumar)*
*Based on Prof. Jyoti Kumar’s deck (`files/DAY_2/FDP Empathize and Define Shared.pdf`) and session notes:*
- **Science of the Artificial (Herbert Simon, 1969):** Design transforms existing conditions into preferred ones via iterative *make → observe* reflection, contrasting with natural sciences (observe/test) and human sciences (study behavior).
- **Problem Taxonomy:** Classify challenges as *well-defined*, *ill-defined*, or *wicked* problems and align discovery depth to problem ambiguity.
- **Solution-Free Framing & Bounded Rationality:** Remove preconceived technology fixes from initial briefs (e.g., begin with a commuter facing polluted air before assuming a mask), accounting for bounded rationality and satisficing under real-world constraints.
- **Process Architecture:** The Double Diamond splits into *designing the right thing* (Discover → Define) and *designing things right* (Develop → Deliver), cycling through **Analysis → Creativity → Decision → Implementation** with explicit Validity, Testing, Failure, and Success feedback loops.
- **Five Mandatory Team Submission Artefacts:** (1) Problem Statement, (2) User Persona, (3) Scenario, (4) Journey Map, and (5) Empathy Map covering both *Existing* and *Preferred* states.

### Day 3 · 7 Dec 2026 — Makerspace Foundations II · Integrated Product Build *(Assembly Guide + Firmware)*
*Based on `files/DAY_3/Assembly guide.pdf` and `files/DAY_3/CodeLampFDPUpdated.ino`:*
- **Morning Tools Rotation:** Laser cutting, CNC routing, and hand/power tool safety & workflows.
- **Afternoon Integrated Product — Smart Multi-Mode Tabletop Lamp:**
  - **Hybrid Fabrication:** CNC-routed base enclosure, CO₂ laser-cut laminated MDF living-hinge top ring + circular IIT logo cap + perforated cane lampshade + LED pole, and 3D-printed switch mount (push button + 3-way rocker switch).
  - **Dual-Control Electronics:** Arduino Nano on a screw-terminal shield interfacing a pushbutton (`D2`), DHT11/DHT22 environmental sensor (`pin 3` / `D5`), 52-LED WS2812/NeoPixel strip (`D4`), and SP621E Bluetooth LED controller selected via a `I / 0 / II` rocker switch (toggling autonomous Arduino logic vs. mobile Bluetooth control).
  - **Five Firmware Modes (`CodeLampFDPUpdated.ino`):** Double-press sets `OFF_MODE`; a 2-second long-press cycles `STATIC_MODE` (brightness steps), `COLOR_MODE` (6 preset hues), `TEMP_MODE` (blue <20 °C through cyan/green/yellow to red >35 °C), and `FLAME_MODE` (flickering fire effect).

### Day 4 · 8 Dec 2026 — Ideate · Low-Fidelity Prototyping *(Prof. Srinivasan Venkataraman & Prototyping Team)*
*Based on `files/DAY_4/2026 05 Ideation - Srinivasan.pdf`, `files/DAY_4/Prototyping Workshop From Flat Nets to 3D Forms.pptx`, and session transcript:*
- **Divergent Ideation Ground Rules:** Defer judgment, generate 20–30+ wide-ranging ideas before narrowing (“हटके सोचो!”), avoid premature lock-in, and decompose complex problems into sub-problems before recombining partial solutions.
- **Five Structured Ideation Methods:**
  1. Moderated *Brainstorming* (5–15 diverse participants).
  2. Improv-based *“Yes, And…”* sequential building to empower quieter voices.
  3. Timed *Gallery Method* (9 / 20 / 6 / 15-min cycles alternating silent sketching and group discussion).
  4. Silent *Brainwriting / Method 6-3-5 & C-Sketch* (6 participants × 3 ideas × four 9-min passing rounds).
  5. *Design-by-Analogy / Biomimetics* (`AskNature`, `IDEA-INSPIRE`, `DANE`).
- **Convergent Selection:** *Datum Method* (`-1, 0, +1`) and *Weighted Pugh Selection Matrix* used to combine strongest sub-features into hybrid concepts rather than blindly picking a single initial sketch.
- **Low-Fidelity Prototyping — From Flat Nets to 3D Forms:** Cut vs. half-cut score line conventions (“score only top layer, fold toward cut side”), 45° tapered tabs on a single mating edge with sheet-thickness clearance, and geometric folding drills (7 cm cross-net cube; 6 cm height open cylinder with $\pi d \approx 12.6\text{ cm}$ circumference).

### Day 5 · 9 Dec 2026 — 3D Printing · Systems Thinking · High-Fi Prototyping & Testing
*Based on `files/DAY_5/3D Printing v4.pptx` (Harshit Mourya) and `files/DAY_5/FDP_Prototyping and Testing for Impact.pdf` (Dr. Jay Dhariwal):*
- **FDM 3D Printing & Slicing Rules:** Contrasted Subtractive, Additive, Joining, and Formative processes; FDM (1.75 mm filament, 0.4 mm nozzle, Bambu Lab A1) vs. SLA/DLP vat polymerization. Nozzle profiles: PLA (190–220 °C), PETG (230–250 °C), ABS (230–260 °C), TPU (210–230 °C). Workflow: `.stl`/`.obj`/`.step` → Slicer (Bambu Studio, PrusaSlicer, Cura) → G-code (`M104`, `G28`, `G1`). Troubleshoot warping, stringing, and layer shift; orient flat faces down, 0.2 mm layers, supports >45°, 15–20% infill, 2–3 walls, and brims on small footprints.
- **Planetary Boundaries & Systems Archetypes:** Grounded human needs (Maslow) within Richardson et al.’s (2023) nine Planetary Boundaries. Analyzed Causal Loop Diagrams (Delhi Winter Smog; Fixes That Fail / Cats in Borneo; Tragedy of the Commons) and the **Iceberg Model** (Events → Patterns → Structures → Mental Models).
- **Leverage & Humanity-Centered Design:** Applied Donella Meadows’ 12 Leverage Points and Don Norman’s (2023) 5 Humanity-Centered Design principles across six prototyping directions (Service, Behavioural, Product, Policy, UX, Communication Design; DSL 732/810 & DDL 124 student exemplars).
- **Spiral Project Management & Testing:** Adopted Fab Academy Spiral Development, Gantt & Critical Path scheduling, supply-side time management, feature triaging, bottom-up vs. top-down debugging, Randomized Controlled Trials (RCTs), and Dassault Systèmes Foundation India grant planning (`files/DAY_5/india-application-form.docx`).

### Day 6 · 10 Dec 2026 — Product Design & Innovation · Manufacturing · Team Build *(PVMR, Sunil Jha, JD)*
- **Start with Student Experience (Dr. P. V. Madhusudhan Reddy):** Diagnose why students disengage—exam dominance, disconnected theory (fluid mechanics, EM theory), and procedural labs without parameter exploration.
- **Introduction to Engineering & Balsa Glider Exercise (~1,200 first-year students):** Non-graded studio combining alumni talks (Atal Setu, Atal Tunnel, FASTag, assistive devices) with same-day glider building and outdoor test flights—turning crashes into structured inquiry across *Science* (lift/drag), *Design* (wing/tail shape), and *Fabrication* (cut accuracy and balance).
- **Product Realization (2 credits, 14 weeks):** 8 weeks of rotational shop practice (carpentry, machining, 3D printing; 50% assessment) + 6 weeks of open team product building (groups of 4–5; 50% assessment; dual feasibility reviews + 3-min demo video).
- **Social Immersion & Valleys of Death:** Real-world inclusive engineering examples (ergonomic sleeping mat for cycle-rickshaw pullers, <₹20,000 Noida rapid worker housing, Chirala handloom sizing rig) showing why field immersion and head-and-tail validation with end adopters determine survival from PoC → functional prototype → MVP → market.
- **Afternoon Sessions & Makerspace Fabrication:** Attended Prof. Sunil Jha’s session (*Innovations in the Manufacturing Space*) alongside live Team Magenta prototyping in the Makerspace (CO₂ laser cutting of laminated MDF panels and workbench hardware assembly) and poster preparation.

![Makerspace laser cutter bed with finger-jointed MDF panels](images/WhatsApp%20Image%202026-12-10%20at%203.17.24%20PM%20%281%29.jpeg)
![Team members dry-fitting laser-cut panels in the Makerspace workshop](images/WhatsApp%20Image%202026-12-10%20at%203.17.24%20PM.jpeg)

### Day 7 · 11 Dec 2026 — Testing, Iteration & Exhibition *(Scheduled)*
- **Morning:** Prototype refinement, user testing, and iteration.
- **Afternoon Exhibition (2–4 pm, Labs 216 & 220, 99B Academic Complex West):** Group Presentations in Exhibition Mode using the 8-part rubric (Background → Problem Statement → Ideation → Key Features → Prototyping → Testing → Future Directions → Team Members) and uncluttered visual slides spotlighting the live product.

![FDP 2.0 Project Exhibition Poster](files/DAY_5/WhatsApp%20Image%202026-12-08%20at%206.05.42%20PM.jpeg)

*(Live user-testing feedback and Exhibition Q&A outcomes remain pending post-Day 7 update.)*

---

## 3. Applications to Sanjivani University Tinkerers’ Lab

1. **Pair Fabrication with Live Performance Tests & Reflection:** Require Makerspace modules (3D printing, laser nets, CNC, microcontroller builds) to end with a measurable test and diagnosis across Science, Design, and Fabrication.
2. **Require Solution-Free Problem Framing Early:** Embed Personas, Journey Maps, Empathy Maps, Systems Icebergs, and Weighted Pugh Matrices in project milestones before teams procure components.
3. **Assess Iteration Spirals Alongside Hardware:** Grade teams on documented user feedback, failure analysis, and spiral improvements rather than only final polished hardware.
4. **Operationalize MBF Playbooks & Student Pipelines:** Implement lab SOPs, equipment/inventory MIS logs, 3-day student design-thinking bootcamps, and pipelines toward AICTE InventX and Vishwakarma Awards.

---

## 4. Reference Materials

- [About IIT Delhi Makerspace](https://makerspace.iitd.ac.in/About.html) — Official lab overview, equipment inventory, and venue details
- [Official Schedule](IIT%20Delhi%20_%20FDP2.0%20Schedule.pdf)
- [Day 2 Empathize & Define Deck (Prof. Jyoti Kumar)](files/DAY_2/FDP%20Empathize%20and%20Define%20Shared.pdf)
- [Day 3 Smart Lamp Assembly Guide](files/DAY_3/Assembly%20guide.pdf) & [Arduino Firmware (`CodeLampFDPUpdated.ino`)](files/DAY_3/CodeLampFDPUpdated.ino)
- [Day 4 Ideation Deck (Prof. Srinivasan Venkataraman)](files/DAY_4/2026%2005%20Ideation%20-%20Srinivasan.pdf)
- [Day 4 Flat Nets to 3D Forms Workshop](files/DAY_4/Prototyping%20Workshop%20From%20Flat%20Nets%20to%203D%20Forms.pptx)
- [Day 5 3D Printing Deck (Harshit Mourya)](files/DAY_5/3D%20Printing%20v4.pptx)
- [Day 5 Prototyping, Systems & Testing Deck (Dr. Jay Dhariwal)](files/DAY_5/FDP_Prototyping%20and%20Testing%20for%20Impact.pdf)
- [Day 5 Systems Thinking Handout](files/DAY_5/Systems%20Thinking_December_Handout.pdf) & [Dassault Systèmes Funding Form](files/DAY_5/india-application-form.docx)
