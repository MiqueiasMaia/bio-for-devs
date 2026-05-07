# Section Visualizations — Internal Chapter Pages

## Status
Pending. The hero section already has `CentralDogmaViz` (DNA → RNA → Protein pipeline).
This document defines the plan for extending visualizations into chapter and part pages.

---

## Goal

Add per-part SVG animated visualizations that appear as decorative/informational elements
inside chapter pages and part landing pages. The visual language is already established by
`CentralDogmaViz`: thin strokes, dark background, `#00ff9d` accent, monospace labels,
particle flow animations, geometric abstraction of biological entities.

---

## Where to Place Them

### Option A — Part header banners
Each part intro page (`/chapters` list, or a future `/parts/[n]` page) shows a full-width
visualization specific to that part's theme. Placed above the chapter list.

### Option B — Chapter page hero
Each chapter page renders a small (right-aligned, ~220px wide) decorative viz beside
the chapter title/metadata block. Keyed by `part` number from the MDX frontmatter.

### Option C — Inline MDX component
A new `<Viz name="dna-replication" />` MDX component that authors can insert anywhere
in a chapter. Renders the named visualization inline, full-width, with a subtle border.

**Recommended**: implement Option B first (chapter page hero), then Option C for inline use.

---

## Visualizations to Build (one per part)

### Part 1 — The Cell (`CellMachineViz`)
Represent the cell as a distributed system diagram.
- Outer rectangle = plasma membrane (controlled interface, port labels)
- Inner compartments = nucleus, mitochondria, ER (labeled as subroutines)
- Particle flows between compartments = signal/material transport
- Nucleus has a DNA helix icon pulsing inside
- Animation: particles circulate between organelles in a slow loop

### Part 2 — Molecular Biology (`CentralDogmaViz`)
Already exists. Reuse as-is.

### Part 3 — Gene Expression (`GeneExpressionViz`)
Represent the transcription factor → enhancer → gene activation pipeline.
- Horizontal chromatin fiber (repeating nucleosome beads on a line)
- Transcription factor nodes docking to enhancer regions (appear with particle flow)
- RNA polymerase node traversing the gene, emitting mRNA strand
- mRNA strand assembling right-to-left as the polymerase moves
- Animation: TF binding → chromatin opening → RNAP traversal → mRNA output

### Part 4 — Cell Signaling (`SignalingCascadeViz`)
Represent a kinase cascade as a signal propagation graph.
- Vertical stack of labeled nodes: Ligand → Receptor → RAS → RAF → MEK → ERK → TF → Gene
- Each node is a small rectangle with the protein name in mono text
- Phosphorylation events shown as a glowing dot appearing on each node
- Signal propagates top-to-bottom with particle flow + node activation
- A feedback loop arc from ERK back up to RAF
- Animation: signal pulse travels down the chain, ~3s cycle

### Part 5 — Virology & Immunology (`VirusImmunityViz`)
Represent viral infection and immune response as an adversarial protocol.
- Left side: virus particle (icosahedron wireframe, ~30px) approaching a cell
- Cell surface shows receptor nodes
- Viral spike protein docking animation
- Right side: immune cells (NK, T cell) approaching from opposite direction
- Antibody Y-shapes binding to virus
- Animation: virus approaches, receptor docks, then immune response particles converge

### Part 6 — Mutations & Evolution (`MutationViz`)
Represent a mutation as a bit flip in a sequence, propagating downstream.
- DNA sequence of labeled base-pair rectangles (like CentralDogmaViz)
- One base flashes red/amber, changes character
- The codon containing it highlights
- The downstream amino acid in the protein chain changes node size/opacity
- Branch: synonymous (no protein change) vs. missense (protein changes)
- Animation: mutation event → codon highlight → protein effect (or silence)

### Part 7 — Neuroscience (`NeuronNetworkViz`)
Represent a neural circuit as a spiking network.
- 5–7 neuron nodes arranged in a small graph (soma circles, axon lines, dendrite lines)
- Spike propagation: a particle travels along an axon line between neurons
- Post-synaptic neuron membrane potential rises (node border brightens)
- Threshold crossing: node flashes bright green → fires its own spike downstream
- Animation: spike chain propagates through the network in a ~2s cycle

### Part 8 — Computational Methods (`PipelineViz`)
Represent a bioinformatics analysis pipeline as a DAG.
- Nodes: FASTQ → Alignment → BAM → Variant Calling → VCF → Annotation → Report
- Each node is a labeled rectangle in terminal style
- Directed edges with particle flow showing data moving through the pipeline
- A branch showing QC checkpoint (pass/fail)
- Animation: data particles flow left-to-right through the pipeline continuously

---

## Implementation Notes

### Component interface
```tsx
// Each viz is a self-contained "use client" SVG component
// No props required — animations are self-contained CSS/SVG
export default function SignalingCascadeViz() { ... }
```

### File structure
```
components/viz/
  CentralDogmaViz.tsx     ← exists
  CellMachineViz.tsx
  GeneExpressionViz.tsx
  SignalingCascadeViz.tsx
  VirusImmunityViz.tsx
  MutationViz.tsx
  NeuronNetworkViz.tsx
  PipelineViz.tsx
  index.ts                ← export map keyed by part number
```

### Part → viz mapping
```ts
// components/viz/index.ts
export const VIZ_BY_PART: Record<number, React.ComponentType> = {
  1: CellMachineViz,
  2: CentralDogmaViz,
  3: GeneExpressionViz,
  4: SignalingCascadeViz,
  5: VirusImmunityViz,
  6: MutationViz,
  7: NeuronNetworkViz,
  8: PipelineViz,
};
```

### Chapter page integration
In `app/[locale]/chapters/[slug]/page.tsx`, after the chapter header metadata block,
add a right-side or background decorative viz keyed by `part` number.
Use the same pattern as the Hero: `hidden xl:flex`, `opacity-40..55`, gradient mask fading
toward the text column.

### Visual constants (shared across all viz components)
```ts
const G      = "#00ff9d";           // accent green
const G40    = "rgba(0,255,157,0.40)";
const G20    = "rgba(0,255,157,0.20)";
const G06    = "rgba(0,255,157,0.06)";
const MUTED  = "rgba(255,255,255,0.22)";
```

### Animation principles
- Particle flow: SVG `animateMotion` + `animate` for opacity fade-in/out
- Structural pulse: CSS `@keyframes` defined in `<style>` inside the SVG
- All animations loop indefinitely, staggered by index
- No easing on particles (linear feel = computational/data-like)
- Structural elements: `ease-in-out` for organic breathing

---

## Prompt for Implementation Session

> The hero section of Bio for Devs already has `CentralDogmaViz` — an SVG animated
> visualization of DNA → RNA → Protein as a computational pipeline. The visual language:
> dark background, `#00ff9d` accent, thin vector strokes, monospace labels, particle flow
> via `animateMotion`, structural pulse via CSS keyframes, geometric abstraction.
>
> Implement the remaining 7 visualizations listed in `ideas/section-visualizations.md`,
> one per part (Parts 1, 3–8). Follow the spec for each viz exactly. Use the shared color
> constants and animation principles defined in that file. After building the components,
> create `components/viz/index.ts` with the `VIZ_BY_PART` map and integrate the viz into
> the chapter page (`app/[locale]/chapters/[slug]/page.tsx`) as a right-side decorative
> element on xl screens, following the same pattern as the Hero section.
