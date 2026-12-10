"use client";

import MoleculeViewer from "./MoleculeViewer";
import { DNA } from "./molecules";

/** Chapter 2.1: the B-DNA dodecamer (PDB 1BNA) in 3D, with helix, base-pair and groove views. */
export default function DnaViewer({ locale = "en" }: { locale?: string }) {
  return <MoleculeViewer molecule={DNA} locale={locale} />;
}
