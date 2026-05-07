export interface Chapter {
  slug: string;
  number: string;
  titleEn: string;
  titlePt: string;
  estimatedMinutes: number;
  hasCode: boolean;
  hasLab?: boolean;
}

export interface Part {
  number: number;
  chapters: Chapter[];
}

export const CURRICULUM: Part[] = [
  {
    number: 0,
    chapters: [
      { slug: "the-gap", number: "0.1", titleEn: "The Gap", titlePt: "O Gap", estimatedMinutes: 8, hasCode: false },
      { slug: "how-to-read-this-site", number: "0.2", titleEn: "How to Read This Site", titlePt: "Como ler este site", estimatedMinutes: 5, hasCode: false },
      { slug: "map-of-the-territory", number: "0.3", titleEn: "Map of the Territory", titlePt: "Mapa do Território", estimatedMinutes: 10, hasCode: false },
    ],
  },
  {
    number: 1,
    chapters: [
      { slug: "the-cell-is-a-machine", number: "1.1", titleEn: "The Cell is a Machine", titlePt: "A Célula é uma Máquina", estimatedMinutes: 15, hasCode: false },
      { slug: "the-molecules-of-life", number: "1.2", titleEn: "The Molecules of Life", titlePt: "As Moléculas da Vida", estimatedMinutes: 12, hasCode: false },
      { slug: "the-cell-membrane", number: "1.3", titleEn: "The Cell Membrane", titlePt: "A Membrana Celular", estimatedMinutes: 10, hasCode: false },
      { slug: "ncbi-and-biological-databases", number: "1.4", titleEn: "In Practice: NCBI and Biological Databases", titlePt: "Na Prática: NCBI e bancos de dados biológicos", estimatedMinutes: 20, hasCode: true },
    ],
  },
  {
    number: 2,
    chapters: [
      { slug: "dna-the-source-code", number: "2.1", titleEn: "DNA: The Source Code", titlePt: "DNA: o código-fonte", estimatedMinutes: 18, hasCode: false, hasLab: true },
      { slug: "genes-functions-in-the-source-code", number: "2.2", titleEn: "Genes: Functions in the Source Code", titlePt: "Genes: funções no código-fonte", estimatedMinutes: 14, hasCode: false, hasLab: true },
      { slug: "replication-the-git-clone-of-life", number: "2.3", titleEn: "Replication: The git clone of Life", titlePt: "Replicação: o git clone da vida", estimatedMinutes: 12, hasCode: false, hasLab: true },
      { slug: "rna-the-bytecode", number: "2.4", titleEn: "RNA: The Bytecode", titlePt: "RNA: o bytecode", estimatedMinutes: 10, hasCode: false, hasLab: true },
      { slug: "proteins-the-runtime-executable", number: "2.5", titleEn: "Proteins: The Runtime Executable", titlePt: "Proteínas: o executável em runtime", estimatedMinutes: 16, hasCode: false, hasLab: true },
      { slug: "the-central-dogma", number: "2.6", titleEn: "The Central Dogma", titlePt: "O Dogma Central", estimatedMinutes: 8, hasCode: false, hasLab: true },
      { slug: "biopython-basics", number: "2.7", titleEn: "In Practice: Biopython Basics", titlePt: "Na Prática: Biopython básico", estimatedMinutes: 25, hasCode: true },
    ],
  },
  {
    number: 3,
    chapters: [
      { slug: "gene-expression", number: "3.1", titleEn: "Gene Expression", titlePt: "Expressão Gênica", estimatedMinutes: 14, hasCode: false },
      { slug: "epigenetics", number: "3.2", titleEn: "Epigenetics", titlePt: "Epigenética", estimatedMinutes: 12, hasCode: false },
      { slug: "alternative-splicing", number: "3.3", titleEn: "Alternative Splicing", titlePt: "Splicing Alternativo", estimatedMinutes: 10, hasCode: false },
      { slug: "gene-regulatory-networks", number: "3.4", titleEn: "Gene Regulatory Networks", titlePt: "Redes de Regulação Gênica", estimatedMinutes: 16, hasCode: false },
      { slug: "networkx-and-string-database", number: "3.5", titleEn: "In Practice: NetworkX + STRING Database", titlePt: "Na Prática: NetworkX + banco STRING", estimatedMinutes: 30, hasCode: true },
    ],
  },
  {
    number: 4,
    chapters: [
      { slug: "receptors-and-ligands", number: "4.1", titleEn: "Receptors and Ligands", titlePt: "Receptores e Ligantes", estimatedMinutes: 12, hasCode: false },
      { slug: "signaling-cascades", number: "4.2", titleEn: "Signaling Cascades", titlePt: "Cascatas de Sinalização", estimatedMinutes: 14, hasCode: false },
      { slug: "cell-cycle-and-apoptosis", number: "4.3", titleEn: "Cell Cycle and Apoptosis", titlePt: "Ciclo Celular e Apoptose", estimatedMinutes: 15, hasCode: false },
      { slug: "modeling-signaling-pathways", number: "4.4", titleEn: "In Practice: Modeling Signaling Pathways", titlePt: "Na Prática: modelando vias de sinalização", estimatedMinutes: 28, hasCode: true },
    ],
  },
  {
    number: 5,
    chapters: [
      { slug: "what-is-a-virus", number: "5.1", titleEn: "What is a Virus", titlePt: "O que é um Vírus", estimatedMinutes: 10, hasCode: false },
      { slug: "infection-mechanisms", number: "5.2", titleEn: "Infection Mechanisms", titlePt: "Mecanismos de Infecção", estimatedMinutes: 12, hasCode: false },
      { slug: "the-innate-immune-system", number: "5.3", titleEn: "The Innate Immune System", titlePt: "O Sistema Imune Inato", estimatedMinutes: 14, hasCode: false },
      { slug: "the-adaptive-immune-system", number: "5.4", titleEn: "The Adaptive Immune System", titlePt: "O Sistema Imune Adaptativo", estimatedMinutes: 16, hasCode: false },
      { slug: "vaccines-and-therapies", number: "5.5", titleEn: "Vaccines and Therapies", titlePt: "Vacinas e Terapias", estimatedMinutes: 12, hasCode: false },
      { slug: "blast-with-viral-sequences", number: "5.6", titleEn: "In Practice: BLAST with Viral Sequences", titlePt: "Na Prática: BLAST com sequências virais", estimatedMinutes: 25, hasCode: true },
    ],
  },
  {
    number: 6,
    chapters: [
      { slug: "mutations-and-variants", number: "6.1", titleEn: "Mutations and Variants", titlePt: "Mutações e Variantes", estimatedMinutes: 12, hasCode: false, hasLab: true },
      { slug: "cancer-when-control-fails", number: "6.2", titleEn: "Cancer: When Control Fails", titlePt: "Câncer: quando o controle falha", estimatedMinutes: 15, hasCode: false },
      { slug: "evolution-as-optimization", number: "6.3", titleEn: "Evolution as Optimization", titlePt: "Evolução como Otimização", estimatedMinutes: 14, hasCode: false, hasLab: true },
      { slug: "genetic-diseases-and-pathogenic-variants", number: "6.4", titleEn: "Genetic Diseases and Pathogenic Variants", titlePt: "Doenças Genéticas e Variantes Patogênicas", estimatedMinutes: 16, hasCode: false },
      { slug: "vcf-files-with-python", number: "6.5", titleEn: "In Practice: VCF Files with Python", titlePt: "Na Prática: arquivos VCF com Python", estimatedMinutes: 30, hasCode: true },
    ],
  },
  {
    number: 7,
    chapters: [
      { slug: "the-neuron-as-a-computational-unit", number: "7.1", titleEn: "The Neuron as a Computational Unit", titlePt: "O Neurônio como Unidade Computacional", estimatedMinutes: 14, hasCode: false },
      { slug: "biological-neural-networks", number: "7.2", titleEn: "Biological Neural Networks", titlePt: "Redes Neurais Biológicas", estimatedMinutes: 12, hasCode: false },
      { slug: "plasticity-and-learning", number: "7.3", titleEn: "Plasticity and Learning", titlePt: "Plasticidade e Aprendizagem", estimatedMinutes: 14, hasCode: false },
      { slug: "brain-signals-as-data", number: "7.4", titleEn: "Brain Signals as Data", titlePt: "Sinais Cerebrais como Dados", estimatedMinutes: 12, hasCode: false },
      { slug: "brain-computer-interfaces", number: "7.5", titleEn: "Brain-Computer Interfaces (BCI)", titlePt: "Interfaces Cérebro-Computador (BCI)", estimatedMinutes: 16, hasCode: false },
      { slug: "neurological-diseases-and-computational-models", number: "7.6", titleEn: "Neurological Diseases and Computational Models", titlePt: "Doenças Neurológicas e Modelos Computacionais", estimatedMinutes: 14, hasCode: false },
      { slug: "eeg-analysis-with-mne-python", number: "7.7", titleEn: "In Practice: EEG Analysis with MNE-Python", titlePt: "Na Prática: análise de EEG com MNE-Python", estimatedMinutes: 35, hasCode: true },
    ],
  },
  {
    number: 8,
    chapters: [
      { slug: "why-biostatistics-is-different", number: "8.1", titleEn: "Why Biostatistics is Different", titlePt: "Por que Bioestatística é Diferente", estimatedMinutes: 10, hasCode: false },
      { slug: "essential-statistical-tests-for-bioinformatics", number: "8.2", titleEn: "Essential Statistical Tests for Bioinformatics", titlePt: "Testes Estatísticos Essenciais para Bioinformática", estimatedMinutes: 14, hasCode: false },
      { slug: "differential-expression-analysis", number: "8.3", titleEn: "Differential Expression Analysis", titlePt: "Análise de Expressão Diferencial", estimatedMinutes: 16, hasCode: false },
      { slug: "clustering-and-dimensionality-reduction", number: "8.4", titleEn: "Clustering and Dimensionality Reduction", titlePt: "Clustering e Redução de Dimensionalidade", estimatedMinutes: 18, hasCode: false },
      { slug: "supervised-ml-in-biology", number: "8.5", titleEn: "Supervised ML in Biology", titlePt: "ML Supervisionado em Biologia", estimatedMinutes: 16, hasCode: false },
      { slug: "deep-learning-in-biology", number: "8.6", titleEn: "Deep Learning in Biology", titlePt: "Deep Learning em Biologia", estimatedMinutes: 18, hasCode: false },
      { slug: "reproducibility-and-best-practices", number: "8.7", titleEn: "Reproducibility and Best Practices", titlePt: "Reprodutibilidade e Boas Práticas", estimatedMinutes: 12, hasCode: false },
      { slug: "full-rnaseq-pipeline-in-python", number: "8.8", titleEn: "In Practice: Full RNA-seq Pipeline in Python", titlePt: "Na Prática: pipeline completo de RNA-seq em Python", estimatedMinutes: 45, hasCode: true },
    ],
  },
];

export function getTotalChapterCount(): number {
  return CURRICULUM.reduce((acc, part) => acc + part.chapters.length, 0);
}

export function getFirstChapterSlug(): string {
  return CURRICULUM[0].chapters[0].slug;
}

export function findChapter(slug: string): {
  part: Part;
  chapter: Chapter;
  partIndex: number;
  chapterIndex: number;
} | null {
  for (let pi = 0; pi < CURRICULUM.length; pi++) {
    const part = CURRICULUM[pi];
    for (let ci = 0; ci < part.chapters.length; ci++) {
      if (part.chapters[ci].slug === slug) {
        return { part, chapter: part.chapters[ci], partIndex: pi, chapterIndex: ci };
      }
    }
  }
  return null;
}

export function getAdjacentChapters(slug: string): {
  prev: Chapter | null;
  next: Chapter | null;
} {
  const flat = CURRICULUM.flatMap((p) => p.chapters);
  const idx = flat.findIndex((c) => c.slug === slug);
  return {
    prev: idx > 0 ? flat[idx - 1] : null,
    next: idx < flat.length - 1 ? flat[idx + 1] : null,
  };
}

export function getChapterFilePath(slug: string, locale: string): string | null {
  for (const part of CURRICULUM) {
    if (part.chapters.some((c) => c.slug === slug)) {
      return `content/${locale}/part-${part.number}/${slug}.mdx`;
    }
  }
  return null;
}
