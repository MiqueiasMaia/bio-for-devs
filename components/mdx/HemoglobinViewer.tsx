"use client";

import MoleculeViewer from "./MoleculeViewer";
import { HEMOGLOBIN } from "./molecules";

/** Chapter 6.1: sickle hemoglobin (PDB 2HBS) in 3D, showing the Val6 contact between two molecules. */
export default function HemoglobinViewer({ locale = "en" }: { locale?: string }) {
  return <MoleculeViewer molecule={HEMOGLOBIN} locale={locale} />;
}
