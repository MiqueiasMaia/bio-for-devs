"use client";

import type { ComponentType } from "react";
import CellMachineViz from "@/components/viz/CellMachineViz";
import CentralDogmaViz from "@/components/viz/CentralDogmaViz";
import GeneExpressionViz from "@/components/viz/GeneExpressionViz";
import SignalingCascadeViz from "@/components/viz/SignalingCascadeViz";
import VirusImmunityViz from "@/components/viz/VirusImmunityViz";
import MutationViz from "@/components/viz/MutationViz";
import NeuronNetworkViz from "@/components/viz/NeuronNetworkViz";
import PipelineViz from "@/components/viz/PipelineViz";

const VIZ_BY_PART: Record<number, ComponentType> = {
  1: CellMachineViz,
  2: CentralDogmaViz,
  3: GeneExpressionViz,
  4: SignalingCascadeViz,
  5: VirusImmunityViz,
  6: MutationViz,
  7: NeuronNetworkViz,
  8: PipelineViz,
};

const CAPTIONS: Record<number, string> = {
  1: "The cell as a distributed computing system",
  2: "Central Dogma: DNA → RNA → Protein",
  3: "Gene expression: TF binding → transcription → mRNA",
  4: "MAP kinase signaling cascade with ERK feedback loop",
  5: "Viral infection and adaptive immune response",
  6: "Point mutation: synonymous vs. missense outcomes",
  7: "Spiking neural circuit: spike propagation and threshold",
  8: "Bioinformatics pipeline: FASTQ to annotated variants",
};

const ALLOWED_SLUGS = new Set([
  // Part 1 — CellMachineViz
  "the-cell-is-a-machine",
  // Part 2 — CentralDogmaViz
  "dna-the-source-code",
  "rna-the-bytecode",
  "proteins-the-runtime-executable",
  "the-central-dogma",
  // Part 3 — GeneExpressionViz
  "gene-expression",
  "gene-regulatory-networks",
  // Part 4 — SignalingCascadeViz
  "receptors-and-ligands",
  "signaling-cascades",
  // Part 5 — VirusImmunityViz
  "what-is-a-virus",
  "infection-mechanisms",
  "the-innate-immune-system",
  "the-adaptive-immune-system",
  // Part 6 — MutationViz
  "mutations-and-variants",
  "genetic-diseases-and-pathogenic-variants",
  // Part 7 — NeuronNetworkViz
  "the-neuron-as-a-computational-unit",
  "biological-neural-networks",
  // Part 8 — PipelineViz
  "reproducibility-and-best-practices",
]);

export default function PartVizSection({ part, slug }: { part: number; slug: string }) {
  const Viz = VIZ_BY_PART[part];
  if (!Viz || !ALLOWED_SLUGS.has(slug)) return null;

  return (
    <figure className="my-10 flex flex-col items-center gap-3">
      <div
        className="w-4/5 border"
        style={{
          borderColor: "var(--color-border-bright)",
          backgroundColor: "var(--color-surface)",
        }}
      >
        <Viz />
      </div>
      <figcaption
        className="font-brand text-[10px] text-center leading-snug"
        style={{ color: "var(--color-text-muted)" }}
      >
        {CAPTIONS[part]}
      </figcaption>
    </figure>
  );
}
