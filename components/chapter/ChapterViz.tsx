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

export default function ChapterViz({ part }: { part: number }) {
  const Viz = VIZ_BY_PART[part];
  if (!Viz) return null;
  return (
    <div
      className="pointer-events-none hidden xl:block shrink-0"
      style={{
        maskImage: "linear-gradient(to left, black 55%, transparent 100%)",
        WebkitMaskImage: "linear-gradient(to left, black 55%, transparent 100%)",
      }}
    >
      <div className="w-[200px] opacity-45">
        <Viz />
      </div>
    </div>
  );
}
