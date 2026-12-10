"use client";

import MoleculeViewer from "./MoleculeViewer";
import { TRYPSIN } from "./molecules";

/** Chapter 2.5: trypsin (PDB 1GBT) in 3D, with fold, surface and active-site views. */
export default function ProteinViewer({ locale = "en" }: { locale?: string }) {
  return <MoleculeViewer molecule={TRYPSIN} locale={locale} />;
}
