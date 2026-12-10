import type { Molecule } from "./MoleculeViewer";

/**
 * The molecules shown with MoleculeViewer. Structures are real PDB entries
 * served from public/structures; residue numbers are the files' author numbers.
 */

const SOURCE_VIEWER = "Mol* 5.13.1";

/** Chapter 2.5 — trypsin and its catalytic triad (PDB 1GBT). */
export const TRYPSIN: Molecule = {
  file: "1GBT.cif",
  text: {
    en: {
      title: ["A protein you can ", "turn"],
      lede: "This is trypsin, a digestive enzyme that cuts other proteins. The structure is real, measured by X-ray crystallography. Drag to rotate, scroll or pinch to zoom.",
      group: "Ways of looking at the protein",
      views: [
        { id: "fold", tab: "Fold", h: "The fold", p: "One chain of 223 amino acids, folded into two barrels. Each ribbon is a stretch of backbone; the brick molecule is an inhibitor caught in the middle of the reaction.", key: [["navy", "protein chain"], ["brick", "bound inhibitor"]] },
        { id: "surface", tab: "Surface", h: "The surface", p: "What another molecule actually meets. The inhibitor sits in a pocket on the surface — the same pocket where trypsin grips the protein it is about to cut.", key: [["soft", "molecular surface"], ["brick", "bound inhibitor"]] },
        { id: "site", tab: "Active site", h: "The active site", p: "Three residues do the cutting: His57, Asp102 and Ser195. Ser195 attacks the bond; His57 and Asp102 pass protons to make it reactive. Here Ser195 is still bonded to the inhibitor.", key: [["navy", "catalytic triad"], ["brick", "bound inhibitor"]] },
      ],
      dev: ["For developers.", "The sequence is the source code; this fold is what actually runs. Trypsin's job lives in three residues, far apart in the sequence and side by side in space — like functions from different files that only work when loaded together."],
      source: `Structure: PDB 1GBT, guanidinobenzoyl-trypsin, an acyl-enzyme intermediate. Viewer: ${SOURCE_VIEWER}.`,
      aria: "3D view of trypsin",
    },
    pt: {
      title: ["Uma proteína que você pode ", "girar"],
      lede: "Esta é a tripsina, uma enzima digestiva que corta outras proteínas. A estrutura é real, medida por cristalografia de raios X. Arraste para girar; role ou faça pinça para dar zoom.",
      group: "Formas de olhar a proteína",
      views: [
        { id: "fold", tab: "Dobra", h: "A dobra", p: "Uma cadeia de 223 aminoácidos, dobrada em dois barris. Cada fita é um trecho do esqueleto; a molécula em tijolo é um inibidor capturado no meio da reação.", key: [["navy", "cadeia da proteína"], ["brick", "inibidor ligado"]] },
        { id: "surface", tab: "Superfície", h: "A superfície", p: "O que outra molécula realmente encontra. O inibidor fica num bolso da superfície — o mesmo bolso onde a tripsina segura a proteína que vai cortar.", key: [["soft", "superfície molecular"], ["brick", "inibidor ligado"]] },
        { id: "site", tab: "Sítio ativo", h: "O sítio ativo", p: "Três resíduos fazem o corte: His57, Asp102 e Ser195. A Ser195 ataca a ligação; His57 e Asp102 passam prótons para deixá-la reativa. Aqui a Ser195 ainda está ligada ao inibidor.", key: [["navy", "tríade catalítica"], ["brick", "inibidor ligado"]] },
      ],
      dev: ["Para desenvolvedores.", "A sequência é o código-fonte; esta dobra é o que de fato roda. O trabalho da tripsina está em três resíduos, distantes na sequência e lado a lado no espaço — como funções de arquivos diferentes que só funcionam quando carregadas juntas."],
      source: `Estrutura: PDB 1GBT, guanidinobenzoil-tripsina, um intermediário acil-enzima. Visualizador: ${SOURCE_VIEWER}.`,
      aria: "Visão 3D da tripsina",
    },
  },
  draw(s, view, c) {
    const poly = s.component({ selector: "polymer" });
    const lig = s.component({ selector: { label_comp_id: "GBS" } });
    const triadSel = [{ auth_seq_id: 57 }, { auth_seq_id: 102 }, { auth_seq_id: 195 }];
    if (view === "fold") {
      poly.representation({ type: "cartoon" }).color({ color: c.navy });
      lig.representation({ type: "ball_and_stick" }).color({ color: c.brick });
      poly.focus({});
    } else if (view === "surface") {
      poly.representation({ type: "surface" }).color({ color: c.soft });
      lig.representation({ type: "ball_and_stick" }).color({ color: c.brick });
      poly.focus({});
    } else {
      poly.representation({ type: "cartoon" }).color({ color: c.dim });
      s.component({ selector: triadSel }).representation({ type: "ball_and_stick" }).color({ color: c.navy });
      lig.representation({ type: "ball_and_stick" }).color({ color: c.brick });
      s.component({ selector: { auth_seq_id: 57 } }).label({ text: "His57" });
      s.component({ selector: { auth_seq_id: 102 } }).label({ text: "Asp102" });
      s.component({ selector: { auth_seq_id: 195 } }).label({ text: "Ser195" });
      s.component({ selector: [...triadSel, { label_comp_id: "GBS" }] }).focus({ radius_extent: 6 });
    }
  },
};

/** Chapter 6.1 — sickle hemoglobin, two tetramers in contact (PDB 2HBS). */
const HB_ALPHA = ["A", "C"];
const HB_BETA = ["B", "D"];
const HB_POCKET = [70, 73, 84, 85, 88].map((n) => ({ auth_asym_id: "B", auth_seq_id: n }));
const HB_VAL6 = { auth_asym_id: "H", auth_seq_id: 6 };

export const HEMOGLOBIN: Molecule = {
  file: "2HBS.cif",
  text: {
    en: {
      title: ["A mutation you can ", "see"],
      lede: "Sickle hemoglobin, measured by X-ray crystallography. One DNA change in the β-globin gene — GAG to GTG — swaps glutamate 6 for valine. Drag to rotate, scroll to zoom.",
      group: "Ways of looking at sickle hemoglobin",
      views: [
        { id: "one", tab: "One molecule", h: "One hemoglobin", p: "Four chains: two α (light) and two β (navy), each holding an iron-carrying heme. Valine 6 (brick) sits on the outside of each β chain, where a charged glutamate used to be.", key: [["navy", "β chains"], ["soft", "α chains"], ["brick", "Val6 (mutant)"]] },
        { id: "two", tab: "Two molecules", h: "Two molecules stick", p: "Without oxygen, the valine of one hemoglobin docks into a hydrophobic pocket on its neighbour. In the crystal, as in the red cell, the molecules line up into strands.", key: [["navy", "one hemoglobin"], ["soft", "its neighbour"], ["brick", "Val6 at the contact"]] },
        { id: "contact", tab: "The contact", h: "The contact", p: "Close up: Val6 of one β chain against Phe85 and Leu88 of a β chain on the neighbouring molecule. Normal hemoglobin has a charged glutamate here, which does not stick.", key: [["brick", "Val6"], ["navy", "Phe85, Leu88 and neighbours"]] },
      ],
      dev: ["For developers.", "A one-character diff in the source. The protein still folds and still carries oxygen — every unit test passes. The bug only shows at scale, when millions of molecules polymerize into fibres that bend the red cell into a sickle."],
      source: `Structure: PDB 2HBS, deoxyhemoglobin S (two tetramers in the crystal). Viewer: ${SOURCE_VIEWER}.`,
      aria: "3D view of sickle hemoglobin",
    },
    pt: {
      title: ["Uma mutação que dá para ", "ver"],
      lede: "Hemoglobina falciforme, medida por cristalografia de raios X. Uma troca no DNA do gene da β-globina — GAG por GTG — substitui o glutamato 6 por valina. Arraste para girar; role para dar zoom.",
      group: "Formas de olhar a hemoglobina falciforme",
      views: [
        { id: "one", tab: "Uma molécula", h: "Uma hemoglobina", p: "Quatro cadeias: duas α (claras) e duas β (navy), cada uma com um heme que carrega ferro. A valina 6 (tijolo) fica do lado de fora de cada cadeia β, onde antes havia um glutamato com carga.", key: [["navy", "cadeias β"], ["soft", "cadeias α"], ["brick", "Val6 (mutante)"]] },
        { id: "two", tab: "Duas moléculas", h: "Duas moléculas grudam", p: "Sem oxigênio, a valina de uma hemoglobina se encaixa num bolso hidrofóbico da vizinha. No cristal, como na hemácia, as moléculas se alinham em fileiras.", key: [["navy", "uma hemoglobina"], ["soft", "a vizinha"], ["brick", "Val6 no contato"]] },
        { id: "contact", tab: "O contato", h: "O contato", p: "De perto: a Val6 de uma cadeia β contra a Phe85 e a Leu88 de uma cadeia β da molécula vizinha. Na hemoglobina normal há aqui um glutamato com carga, que não gruda.", key: [["brick", "Val6"], ["navy", "Phe85, Leu88 e vizinhos"]] },
      ],
      dev: ["Para desenvolvedores.", "Um diff de um caractere no código-fonte. A proteína ainda dobra e ainda carrega oxigênio — todos os testes unitários passam. O bug só aparece em escala, quando milhões de moléculas polimerizam em fibras que deformam a hemácia em foice."],
      source: `Estrutura: PDB 2HBS, desoxi-hemoglobina S (dois tetrâmeros no cristal). Visualizador: ${SOURCE_VIEWER}.`,
      aria: "Visão 3D da hemoglobina falciforme",
    },
  },
  draw(s, view, c) {
    const chains = (ids: string[]) => ids.map((id) => ({ auth_asym_id: id }));
    if (view === "one") {
      s.component({ selector: chains(HB_ALPHA) }).representation({ type: "cartoon" }).color({ color: c.soft });
      s.component({ selector: chains(HB_BETA) }).representation({ type: "cartoon" }).color({ color: c.navy });
      s.component({ selector: [...chains(["A", "B", "C", "D"])].map((x) => ({ ...x, label_comp_id: "HEM" })) })
        .representation({ type: "ball_and_stick" })
        .color({ color: c.dim });
      s.component({ selector: HB_BETA.map((id) => ({ auth_asym_id: id, auth_seq_id: 6 })) })
        .representation({ type: "spacefill" })
        .color({ color: c.brick });
      s.component({ selector: chains(["A", "B", "C", "D"]) }).focus({});
    } else if (view === "two") {
      s.component({ selector: chains(["A", "B", "C", "D"]) }).representation({ type: "cartoon" }).color({ color: c.soft });
      s.component({ selector: chains(["E", "F", "G", "H"]) }).representation({ type: "cartoon" }).color({ color: c.navy });
      s.component({ selector: HB_VAL6 }).representation({ type: "spacefill" }).color({ color: c.brick });
      s.component({ selector: "polymer" }).focus({});
    } else {
      s.component({ selector: "polymer" }).representation({ type: "cartoon" }).color({ color: c.dim });
      s.component({ selector: HB_POCKET }).representation({ type: "ball_and_stick" }).color({ color: c.navy });
      s.component({ selector: HB_VAL6 }).representation({ type: "ball_and_stick" }).color({ color: c.brick });
      s.component({ selector: HB_VAL6 }).label({ text: "Val6" });
      s.component({ selector: { auth_asym_id: "B", auth_seq_id: 85 } }).label({ text: "Phe85" });
      s.component({ selector: { auth_asym_id: "B", auth_seq_id: 88 } }).label({ text: "Leu88" });
      s.component({ selector: [...HB_POCKET, HB_VAL6] }).focus({ radius_extent: 5 });
    }
  },
};

/** Chapter 5.4 — antibody CR3022 Fab bound to the SARS-CoV-2 RBD (PDB 6W41). */
const EPITOPE = [369, 370, 371, 372, 374, 376, 377, 378, 379, 380, 381, 382, 383, 384, 385, 386, 389, 390, 392, 427, 428, 429, 430, 515, 516, 517, 519].map(
  (n) => ({ auth_asym_id: "C", auth_seq_id: n }),
);
const PARATOPE = [
  ...[27, 28, 30, 31, 32, 33, 52, 54, 56, 96, 97, 98, 99, 100, 101].map((n) => ({ auth_asym_id: "H", auth_seq_id: n })),
  ...[27, 28, 29, 32, 49, 50, 55].map((n) => ({ auth_asym_id: "L", auth_seq_id: n })),
];

export const ANTIBODY: Molecule = {
  file: "6W41.cif",
  text: {
    en: {
      title: ["An antibody you can ", "turn"],
      lede: "Human antibody CR3022 gripping the receptor-binding domain of the SARS-CoV-2 spike, measured by X-ray crystallography. Drag to rotate, scroll to zoom.",
      group: "Ways of looking at the antibody and its antigen",
      views: [
        { id: "complex", tab: "Complex", h: "Antibody and antigen", p: "Only one arm of the antibody (the Fab) is shown: a heavy chain and a light chain. Their tips close around a patch of the viral protein.", key: [["navy", "heavy chain"], ["soft", "light chain"], ["brick", "viral RBD"]] },
        { id: "surface", tab: "Surface", h: "A tight fit", p: "As surfaces, the two proteins fit like a key in a lock: shapes and chemistry complementary over a broad interface.", key: [["navy", "antibody"], ["brick", "viral RBD"]] },
        { id: "contact", tab: "Epitope", h: "Epitope and paratope", p: "The 27 viral residues in contact (the epitope) meet residues on the antibody's loops (the paratope) — the CDRs, the variable part tuned for each target.", key: [["brick", "epitope"], ["navy", "paratope (CDR loops)"]] },
      ],
      dev: ["For developers.", "Pattern matching in hardware. The antibody's frame is reused; only the loops at the tip vary — one interface, a different lookup key per target. B cells build those loops by recombining gene segments, then refine them by mutation and selection."],
      source: `Structure: PDB 6W41, SARS-CoV-2 RBD bound to the CR3022 Fab. Contacts: residues within 4.5 Å. Viewer: ${SOURCE_VIEWER}.`,
      aria: "3D view of an antibody bound to a viral protein",
    },
    pt: {
      title: ["Um anticorpo que você pode ", "girar"],
      lede: "O anticorpo humano CR3022 segurando o domínio de ligação ao receptor da spike do SARS-CoV-2, medido por cristalografia de raios X. Arraste para girar; role para dar zoom.",
      group: "Formas de olhar o anticorpo e seu antígeno",
      views: [
        { id: "complex", tab: "Complexo", h: "Anticorpo e antígeno", p: "Só um braço do anticorpo (o Fab) aparece: uma cadeia pesada e uma leve. As pontas se fecham em volta de um trecho da proteína viral.", key: [["navy", "cadeia pesada"], ["soft", "cadeia leve"], ["brick", "RBD viral"]] },
        { id: "surface", tab: "Superfície", h: "Encaixe justo", p: "Como superfícies, as duas proteínas se encaixam como chave e fechadura: formas e química complementares numa interface ampla.", key: [["navy", "anticorpo"], ["brick", "RBD viral"]] },
        { id: "contact", tab: "Epítopo", h: "Epítopo e parátopo", p: "Os 27 resíduos virais em contato (o epítopo) encontram resíduos nas alças do anticorpo (o parátopo) — as CDRs, a parte variável ajustada para cada alvo.", key: [["brick", "epítopo"], ["navy", "parátopo (alças CDR)"]] },
      ],
      dev: ["Para desenvolvedores.", "Pattern matching em hardware. A estrutura do anticorpo é reaproveitada; só as alças da ponta variam — uma interface, uma chave de busca diferente por alvo. Os linfócitos B montam essas alças recombinando segmentos de genes e depois as refinam por mutação e seleção."],
      source: `Estrutura: PDB 6W41, RBD do SARS-CoV-2 ligado ao Fab CR3022. Contatos: resíduos a menos de 4,5 Å. Visualizador: ${SOURCE_VIEWER}.`,
      aria: "Visão 3D de um anticorpo ligado a uma proteína viral",
    },
  },
  draw(s, view, c) {
    const heavy = s.component({ selector: { auth_asym_id: "H" } });
    const light = s.component({ selector: { auth_asym_id: "L" } });
    const rbd = s.component({ selector: { auth_asym_id: "C" } });
    if (view === "complex") {
      heavy.representation({ type: "cartoon" }).color({ color: c.navy });
      light.representation({ type: "cartoon" }).color({ color: c.soft });
      rbd.representation({ type: "cartoon" }).color({ color: c.brick });
      s.component({ selector: "polymer" }).focus({});
    } else if (view === "surface") {
      s.component({ selector: [{ auth_asym_id: "H" }, { auth_asym_id: "L" }] }).representation({ type: "surface" }).color({ color: c.navy });
      rbd.representation({ type: "surface" }).color({ color: c.brick });
      s.component({ selector: "polymer" }).focus({});
    } else {
      s.component({ selector: "polymer" }).representation({ type: "cartoon" }).color({ color: c.dim });
      s.component({ selector: EPITOPE }).representation({ type: "ball_and_stick" }).color({ color: c.brick });
      s.component({ selector: PARATOPE }).representation({ type: "ball_and_stick" }).color({ color: c.navy });
      s.component({ selector: [...EPITOPE, ...PARATOPE] }).focus({ radius_extent: 4 });
    }
  },
};

/** Chapter 2.1 — the Drew–Dickerson B-DNA dodecamer (PDB 1BNA). */
export const DNA: Molecule = {
  file: "1BNA.cif",
  text: {
    en: {
      title: ["DNA you can ", "turn"],
      lede: "Twelve base pairs of DNA, CGCGAATTCGCG — the first double helix solved at atomic detail, in 1981. Drag to rotate, scroll to zoom.",
      group: "Ways of looking at the double helix",
      views: [
        { id: "helix", tab: "Helix", h: "The double helix", p: "Two strands wind around each other. The backbones (sugar and phosphate) run along the outside; the bases stack inside like the steps of a spiral staircase.", key: [["navy", "strand 1"], ["soft", "strand 2"]] },
        { id: "bases", tab: "Base pairs", h: "The base pairs", p: "Each step is a pair: G with C (brick, three hydrogen bonds) and A with T (navy, two). That pairing rule is what makes each strand a template for the other.", key: [["brick", "G–C pairs"], ["navy", "A–T pairs"]] },
        { id: "grooves", tab: "Grooves", h: "Major and minor grooves", p: "As a surface, the helix shows two grooves of different widths. Proteins read the sequence through the grooves, without unzipping the DNA.", key: [["navy", "strand 1"], ["soft", "strand 2"]] },
      ],
      dev: ["For developers.", "The shape is three-dimensional; the information is not. It is a string over a four-letter alphabet, stored twice — once as its complement. The second copy is the checksum, and the template for every copy that follows."],
      source: `Structure: PDB 1BNA, the Drew–Dickerson dodecamer. Viewer: ${SOURCE_VIEWER}.`,
      aria: "3D view of a DNA double helix",
    },
    pt: {
      title: ["Um DNA que você pode ", "girar"],
      lede: "Doze pares de bases de DNA, CGCGAATTCGCG — a primeira dupla hélice resolvida em detalhe atômico, em 1981. Arraste para girar; role para dar zoom.",
      group: "Formas de olhar a dupla hélice",
      views: [
        { id: "helix", tab: "Hélice", h: "A dupla hélice", p: "Duas fitas se enrolam uma na outra. Os esqueletos (açúcar e fosfato) correm por fora; as bases se empilham por dentro, como os degraus de uma escada em espiral.", key: [["navy", "fita 1"], ["soft", "fita 2"]] },
        { id: "bases", tab: "Pares de bases", h: "Os pares de bases", p: "Cada degrau é um par: G com C (tijolo, três pontes de hidrogênio) e A com T (navy, duas). Essa regra de pareamento faz de cada fita o molde da outra.", key: [["brick", "pares G–C"], ["navy", "pares A–T"]] },
        { id: "grooves", tab: "Sulcos", h: "Sulcos maior e menor", p: "Como superfície, a hélice mostra dois sulcos de larguras diferentes. Proteínas leem a sequência pelos sulcos, sem precisar abrir o DNA.", key: [["navy", "fita 1"], ["soft", "fita 2"]] },
      ],
      dev: ["Para desenvolvedores.", "A forma é tridimensional; a informação não. É uma string num alfabeto de quatro letras, guardada duas vezes — uma delas como complemento. A segunda cópia é o checksum, e o molde de toda cópia que vier depois."],
      source: `Estrutura: PDB 1BNA, o dodecâmero de Drew–Dickerson. Visualizador: ${SOURCE_VIEWER}.`,
      aria: "Visão 3D de uma dupla hélice de DNA",
    },
  },
  draw(s, view, c) {
    const a = s.component({ selector: { auth_asym_id: "A" } });
    const b = s.component({ selector: { auth_asym_id: "B" } });
    if (view === "helix") {
      a.representation({ type: "cartoon" }).color({ color: c.navy });
      b.representation({ type: "cartoon" }).color({ color: c.soft });
    } else if (view === "bases") {
      s.component({ selector: [{ label_comp_id: "DG" }, { label_comp_id: "DC" }] }).representation({ type: "ball_and_stick" }).color({ color: c.brick });
      s.component({ selector: [{ label_comp_id: "DA" }, { label_comp_id: "DT" }] }).representation({ type: "ball_and_stick" }).color({ color: c.navy });
    } else {
      a.representation({ type: "surface" }).color({ color: c.navy });
      b.representation({ type: "surface" }).color({ color: c.soft });
    }
    // The helix axis of 1BNA runs along z: look from the side with z up.
    s.component({ selector: "nucleic" }).focus({ direction: [1, 0, 0], up: [0, 0, 1] });
  },
};
