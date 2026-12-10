"use client";

import MoleculeViewer from "./MoleculeViewer";
import { ANTIBODY } from "./molecules";

/** Chapter 5.4: antibody CR3022 bound to the SARS-CoV-2 RBD (PDB 6W41) in 3D, with epitope and paratope. */
export default function AntibodyViewer({ locale = "en" }: { locale?: string }) {
  return <MoleculeViewer molecule={ANTIBODY} locale={locale} />;
}
