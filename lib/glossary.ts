export type GlossaryLocale = "en" | "pt";

export interface GlossaryCopy {
  label: string;
  aliases: string[];
  definition: string;
  analogy: string;
  pitfall: string;
}

export interface GlossaryEntry {
  id: string;
  category: "cell" | "genetics" | "omics" | "statistics" | "immunology" | "neuroscience";
  terms: Record<GlossaryLocale, GlossaryCopy>;
}

export interface LocalizedGlossaryEntry {
  id: string;
  category: GlossaryEntry["category"];
  label: string;
  aliases: string[];
  definition: string;
  analogy: string;
  pitfall: string;
}

interface GlossaryMatch {
  entry: LocalizedGlossaryEntry;
  start: number;
  end: number;
  text: string;
}

const WORD_CHAR_CLASS = "A-Za-zÀ-ÖØ-öø-ÿ0-9_";

export const GLOSSARY: GlossaryEntry[] = [
  {
    id: "cell",
    category: "cell",
    terms: {
      en: {
        label: "Cell",
        aliases: ["cell", "cells"],
        definition: "The smallest living unit that can maintain itself, process signals, use energy, and reproduce.",
        analogy: "A cell is closer to a tiny distributed system than to a simple container.",
        pitfall: "Cells are not static boxes; they constantly sense, rebuild, move molecules, and change state.",
      },
      pt: {
        label: "Célula",
        aliases: ["célula", "células", "celula", "celulas"],
        definition: "A menor unidade viva capaz de se manter, processar sinais, usar energia e se reproduzir.",
        analogy: "Uma célula parece mais um pequeno sistema distribuído do que um recipiente simples.",
        pitfall: "Células não são caixas estáticas; elas sentem o ambiente, se reorganizam e mudam de estado o tempo todo.",
      },
    },
  },
  {
    id: "membrane",
    category: "cell",
    terms: {
      en: {
        label: "Membrane",
        aliases: ["membrane", "cell membrane", "plasma membrane"],
        definition: "A lipid boundary that separates inside from outside while controlling what enters, leaves, or signals across it.",
        analogy: "It behaves like a firewall plus an API gateway for the cell.",
        pitfall: "The membrane is active infrastructure, not plastic wrap around the cell.",
      },
      pt: {
        label: "Membrana",
        aliases: ["membrana", "membrana celular", "membrana plasmática", "membrana plasmatica"],
        definition: "Uma fronteira lipídica que separa dentro e fora enquanto controla entrada, saída e sinais.",
        analogy: "Ela funciona como firewall e API gateway da célula.",
        pitfall: "A membrana é infraestrutura ativa, não um plástico envolvendo a célula.",
      },
    },
  },
  {
    id: "dna",
    category: "genetics",
    terms: {
      en: {
        label: "DNA",
        aliases: ["DNA", "deoxyribonucleic acid"],
        definition: "The long-term molecule that stores genetic information using four bases: A, C, G, and T.",
        analogy: "DNA is the durable source repository for the organism's biological instructions.",
        pitfall: "DNA is not a literal program file; much of its meaning depends on cellular context and regulation.",
      },
      pt: {
        label: "DNA",
        aliases: ["DNA", "ácido desoxirribonucleico", "acido desoxirribonucleico"],
        definition: "A molécula de armazenamento de longo prazo da informação genética, usando quatro bases: A, C, G e T.",
        analogy: "DNA é o repositório de código-fonte durável das instruções biológicas.",
        pitfall: "DNA não é um arquivo de programa literal; seu significado depende muito do contexto celular e da regulação.",
      },
    },
  },
  {
    id: "rna",
    category: "genetics",
    terms: {
      en: {
        label: "RNA",
        aliases: ["RNA", "ribonucleic acid", "mRNA", "messenger RNA"],
        definition: "A more temporary nucleic acid used to carry, regulate, or execute genetic information.",
        analogy: "RNA often behaves like bytecode, messages, or runtime configuration derived from DNA.",
        pitfall: "RNA is not only a messenger; many RNAs regulate, edit, scaffold, or silence biological processes.",
      },
      pt: {
        label: "RNA",
        aliases: ["RNA", "ácido ribonucleico", "acido ribonucleico", "mRNA", "RNA mensageiro"],
        definition: "Um ácido nucleico mais temporário usado para carregar, regular ou executar informação genética.",
        analogy: "RNA muitas vezes se comporta como bytecode, mensagem ou configuração em runtime derivada do DNA.",
        pitfall: "RNA não é só mensageiro; muitos RNAs regulam, editam, estruturam ou silenciam processos biológicos.",
      },
    },
  },
  {
    id: "gene",
    category: "genetics",
    terms: {
      en: {
        label: "Gene",
        aliases: ["gene", "genes"],
        definition: "A genomic region that produces a functional product, usually a protein or a functional RNA.",
        analogy: "A gene is like a callable module with regulatory metadata around it.",
        pitfall: "A gene is not always a clean contiguous function; it may include introns, regulatory regions, and alternative outputs.",
      },
      pt: {
        label: "Gene",
        aliases: ["gene", "genes"],
        definition: "Uma região do genoma que produz um produto funcional, geralmente uma proteína ou um RNA funcional.",
        analogy: "Um gene é como um módulo chamável com metadados regulatórios ao redor.",
        pitfall: "Um gene nem sempre é uma função contínua e limpa; pode ter íntrons, regiões regulatórias e saídas alternativas.",
      },
    },
  },
  {
    id: "genome",
    category: "genetics",
    terms: {
      en: {
        label: "Genome",
        aliases: ["genome", "genomes"],
        definition: "The complete genetic material of an organism or cell.",
        analogy: "The genome is the whole repository, including code, configuration, comments, and legacy regions.",
        pitfall: "Having a genome does not mean every region is active in every cell.",
      },
      pt: {
        label: "Genoma",
        aliases: ["genoma", "genomas"],
        definition: "O material genético completo de um organismo ou célula.",
        analogy: "O genoma é o repositório inteiro, incluindo código, configuração, comentários e regiões legadas.",
        pitfall: "Ter um genoma não significa que toda região esteja ativa em toda célula.",
      },
    },
  },
  {
    id: "chromosome",
    category: "genetics",
    terms: {
      en: {
        label: "Chromosome",
        aliases: ["chromosome", "chromosomes"],
        definition: "A packaged DNA molecule with associated proteins, carrying many genes and regulatory regions.",
        analogy: "A chromosome is like a large versioned volume of the genome repository.",
        pitfall: "Chromosomes are physical structures in the nucleus, not abstract folders.",
      },
      pt: {
        label: "Cromossomo",
        aliases: ["cromossomo", "cromossomos"],
        definition: "Uma molécula de DNA empacotada com proteínas, contendo muitos genes e regiões regulatórias.",
        analogy: "Um cromossomo é como um grande volume versionado do repositório genômico.",
        pitfall: "Cromossomos são estruturas físicas no núcleo, não pastas abstratas.",
      },
    },
  },
  {
    id: "nucleotide",
    category: "genetics",
    terms: {
      en: {
        label: "Nucleotide",
        aliases: ["nucleotide", "nucleotides", "base", "bases"],
        definition: "A basic DNA or RNA unit. In sequence data, bases are usually represented as A, C, G, T, or U.",
        analogy: "Nucleotides are the characters in biological sequence strings.",
        pitfall: "A base is a symbol in a sequence, but chemistry and genomic position also matter.",
      },
      pt: {
        label: "Nucleotídeo",
        aliases: ["nucleotídeo", "nucleotídeos", "nucleotideo", "nucleotideos", "base", "bases"],
        definition: "Uma unidade básica de DNA ou RNA. Em dados de sequência, bases costumam aparecer como A, C, G, T ou U.",
        analogy: "Nucleotídeos são os caracteres das strings biológicas.",
        pitfall: "Uma base é um símbolo na sequência, mas química e posição genômica também importam.",
      },
    },
  },
  {
    id: "protein",
    category: "cell",
    terms: {
      en: {
        label: "Protein",
        aliases: ["protein", "proteins"],
        definition: "A molecule made from amino acids that performs much of the work inside and around cells.",
        analogy: "Proteins are runtime executables: they do structure, signaling, transport, catalysis, and control.",
        pitfall: "A protein's function depends on folding, location, modifications, and interaction partners.",
      },
      pt: {
        label: "Proteína",
        aliases: ["proteína", "proteínas", "proteina", "proteinas"],
        definition: "Uma molécula feita de aminoácidos que executa grande parte do trabalho dentro e ao redor das células.",
        analogy: "Proteínas são executáveis em runtime: fazem estrutura, sinalização, transporte, catálise e controle.",
        pitfall: "A função de uma proteína depende de dobramento, localização, modificações e parceiros de interação.",
      },
    },
  },
  {
    id: "amino-acid",
    category: "cell",
    terms: {
      en: {
        label: "Amino acid",
        aliases: ["amino acid", "amino acids"],
        definition: "A building block of proteins. Different amino acids have different chemical properties.",
        analogy: "Amino acids are like typed instructions whose order determines the executable's behavior.",
        pitfall: "The sequence matters, but the three-dimensional fold matters just as much.",
      },
      pt: {
        label: "Aminoácido",
        aliases: ["aminoácido", "aminoácidos", "aminoacido", "aminoacidos"],
        definition: "Um bloco de construção das proteínas. Aminoácidos diferentes têm propriedades químicas diferentes.",
        analogy: "Aminoácidos são como instruções tipadas cuja ordem determina o comportamento do executável.",
        pitfall: "A sequência importa, mas o dobramento tridimensional importa tanto quanto.",
      },
    },
  },
  {
    id: "enzyme",
    category: "cell",
    terms: {
      en: {
        label: "Enzyme",
        aliases: ["enzyme", "enzymes"],
        definition: "A molecule, usually a protein, that speeds up a chemical reaction without being consumed.",
        analogy: "An enzyme is a specialized worker function that lowers the cost of an operation.",
        pitfall: "Enzymes are regulated; presence alone does not mean the reaction is running at full speed.",
      },
      pt: {
        label: "Enzima",
        aliases: ["enzima", "enzimas"],
        definition: "Uma molécula, geralmente proteína, que acelera uma reação química sem ser consumida.",
        analogy: "Uma enzima é uma função trabalhadora especializada que reduz o custo de uma operação.",
        pitfall: "Enzimas são reguladas; presença sozinha não significa reação em velocidade máxima.",
      },
    },
  },
  {
    id: "transcription",
    category: "genetics",
    terms: {
      en: {
        label: "Transcription",
        aliases: ["transcription", "transcribe", "transcribed"],
        definition: "The process of copying information from DNA into RNA.",
        analogy: "Transcription is like compiling or emitting an intermediate artifact from source code.",
        pitfall: "Transcription level is not the same thing as final protein abundance.",
      },
      pt: {
        label: "Transcrição",
        aliases: ["transcrição", "transcricao", "transcrever", "transcrito", "transcritos"],
        definition: "O processo de copiar informação do DNA para RNA.",
        analogy: "Transcrição é como compilar ou emitir um artefato intermediário a partir do código-fonte.",
        pitfall: "Nível de transcrição não é a mesma coisa que abundância final de proteína.",
      },
    },
  },
  {
    id: "translation",
    category: "genetics",
    terms: {
      en: {
        label: "Translation",
        aliases: ["translation", "translate", "translated"],
        definition: "The process in which ribosomes read RNA and build a protein.",
        analogy: "Translation is the runtime building the executable from bytecode-like instructions.",
        pitfall: "Biological translation is molecular assembly, not language translation.",
      },
      pt: {
        label: "Tradução",
        aliases: ["tradução", "traducao", "traduzir", "traduzido", "traduzidos"],
        definition: "O processo em que ribossomos leem RNA e constroem uma proteína.",
        analogy: "Tradução é o runtime construindo o executável a partir de instruções parecidas com bytecode.",
        pitfall: "Tradução biológica é montagem molecular, não tradução entre idiomas.",
      },
    },
  },
  {
    id: "central-dogma",
    category: "genetics",
    terms: {
      en: {
        label: "Central dogma",
        aliases: ["central dogma"],
        definition: "The usual flow of biological information: DNA to RNA to protein.",
        analogy: "It is the default build pipeline from durable source to intermediate message to executable molecule.",
        pitfall: "It is a rule of thumb for information flow, not a complete model of all biology.",
      },
      pt: {
        label: "Dogma central",
        aliases: ["dogma central"],
        definition: "O fluxo usual da informação biológica: DNA para RNA para proteína.",
        analogy: "É o pipeline padrão de build: fonte durável, mensagem intermediária e molécula executável.",
        pitfall: "É uma regra geral de fluxo de informação, não um modelo completo de toda a biologia.",
      },
    },
  },
  {
    id: "gene-expression",
    category: "omics",
    terms: {
      en: {
        label: "Gene expression",
        aliases: ["gene expression", "expression level", "expression levels"],
        definition: "How much a gene's product is being made in a cell, tissue, condition, or time point.",
        analogy: "Gene expression is runtime configuration: which modules are active and how strongly.",
        pitfall: "Expression data is context-specific and does not automatically prove causation.",
      },
      pt: {
        label: "Expressão gênica",
        aliases: ["expressão gênica", "expressao genica", "nível de expressão", "niveis de expressao", "níveis de expressão"],
        definition: "Quanto do produto de um gene está sendo produzido em uma célula, tecido, condição ou momento.",
        analogy: "Expressão gênica é configuração em runtime: quais módulos estão ativos e com qual intensidade.",
        pitfall: "Dados de expressão são contextuais e não provam causalidade automaticamente.",
      },
    },
  },
  {
    id: "promoter",
    category: "genetics",
    terms: {
      en: {
        label: "Promoter",
        aliases: ["promoter", "promoters"],
        definition: "A DNA region near a gene where transcription machinery assembles to start RNA production.",
        analogy: "A promoter is like the entrypoint and launch configuration for a gene.",
        pitfall: "Promoters matter, but distant regulatory regions can be just as important.",
      },
      pt: {
        label: "Promotor",
        aliases: ["promotor", "promotores"],
        definition: "Uma região de DNA próxima a um gene onde a maquinaria de transcrição se monta para iniciar produção de RNA.",
        analogy: "Um promotor é como o entrypoint e a configuração de inicialização de um gene.",
        pitfall: "Promotores importam, mas regiões regulatórias distantes podem ser igualmente importantes.",
      },
    },
  },
  {
    id: "enhancer",
    category: "genetics",
    terms: {
      en: {
        label: "Enhancer",
        aliases: ["enhancer", "enhancers"],
        definition: "A DNA regulatory region that can increase gene transcription, often from far away.",
        analogy: "An enhancer behaves like an environment-specific feature flag or remote config.",
        pitfall: "Enhancers can act across long genomic distances, so nearest gene is not always the target.",
      },
      pt: {
        label: "Enhancer",
        aliases: ["enhancer", "enhancers", "acentuador", "acentuadores"],
        definition: "Uma região regulatória do DNA que pode aumentar a transcrição de um gene, muitas vezes à distância.",
        analogy: "Um enhancer se comporta como feature flag ou configuração remota específica de ambiente.",
        pitfall: "Enhancers podem agir a longas distâncias genômicas; o gene mais próximo nem sempre é o alvo.",
      },
    },
  },
  {
    id: "transcription-factor",
    category: "genetics",
    terms: {
      en: {
        label: "Transcription factor",
        aliases: ["transcription factor", "transcription factors"],
        definition: "A protein that binds DNA and helps control when genes are transcribed.",
        analogy: "A transcription factor is a conditional build controller for gene modules.",
        pitfall: "Binding DNA does not always mean a gene is activated; it can repress or depend on partners.",
      },
      pt: {
        label: "Fator de transcrição",
        aliases: ["fator de transcrição", "fatores de transcrição", "fator de transcricao", "fatores de transcricao"],
        definition: "Uma proteína que se liga ao DNA e ajuda a controlar quando genes são transcritos.",
        analogy: "Um fator de transcrição é um controlador condicional de build para módulos gênicos.",
        pitfall: "Ligar-se ao DNA não significa sempre ativar um gene; pode reprimir ou depender de parceiros.",
      },
    },
  },
  {
    id: "splicing",
    category: "genetics",
    terms: {
      en: {
        label: "Splicing",
        aliases: ["splicing", "alternative splicing"],
        definition: "The RNA editing step that removes introns and joins exons before many RNAs are used.",
        analogy: "Splicing is like assembling a final build from selected source sections.",
        pitfall: "Alternative splicing can make different products from the same gene.",
      },
      pt: {
        label: "Splicing",
        aliases: ["splicing", "splicing alternativo"],
        definition: "A etapa de edição de RNA que remove íntrons e une éxons antes de muitos RNAs serem usados.",
        analogy: "Splicing é como montar um build final a partir de trechos selecionados do código-fonte.",
        pitfall: "Splicing alternativo pode gerar produtos diferentes a partir do mesmo gene.",
      },
    },
  },
  {
    id: "exon",
    category: "genetics",
    terms: {
      en: {
        label: "Exon",
        aliases: ["exon", "exons"],
        definition: "A sequence segment retained in mature RNA after splicing.",
        analogy: "Exons are source sections included in the final build artifact.",
        pitfall: "Not every exon codes for protein; some exons are untranslated.",
      },
      pt: {
        label: "Éxon",
        aliases: ["éxon", "éxons", "exon", "exons"],
        definition: "Um segmento de sequência mantido no RNA maduro após o splicing.",
        analogy: "Éxons são trechos de código-fonte incluídos no artefato final.",
        pitfall: "Nem todo éxon codifica proteína; alguns éxons não são traduzidos.",
      },
    },
  },
  {
    id: "intron",
    category: "genetics",
    terms: {
      en: {
        label: "Intron",
        aliases: ["intron", "introns"],
        definition: "A sequence segment removed from RNA during splicing.",
        analogy: "Introns look like skipped source sections, but they can carry regulatory information.",
        pitfall: "Introns are not useless junk; many affect regulation and splicing.",
      },
      pt: {
        label: "Íntron",
        aliases: ["íntron", "íntrons", "intron", "introns"],
        definition: "Um segmento de sequência removido do RNA durante o splicing.",
        analogy: "Íntrons parecem trechos pulados do código-fonte, mas podem carregar informação regulatória.",
        pitfall: "Íntrons não são lixo inútil; muitos afetam regulação e splicing.",
      },
    },
  },
  {
    id: "mutation",
    category: "genetics",
    terms: {
      en: {
        label: "Mutation",
        aliases: ["mutation", "mutations"],
        definition: "A change in genetic sequence relative to an earlier or expected sequence.",
        analogy: "A mutation is a diff in the biological source repository.",
        pitfall: "Mutation does not automatically mean disease; many changes are neutral or context-dependent.",
      },
      pt: {
        label: "Mutação",
        aliases: ["mutação", "mutações", "mutacao", "mutacoes"],
        definition: "Uma mudança na sequência genética em relação a uma sequência anterior ou esperada.",
        analogy: "Uma mutação é um diff no repositório biológico.",
        pitfall: "Mutação não significa doença automaticamente; muitas mudanças são neutras ou dependem do contexto.",
      },
    },
  },
  {
    id: "variant",
    category: "genetics",
    terms: {
      en: {
        label: "Variant",
        aliases: ["variant", "variants"],
        definition: "A position or sequence that differs from a reference genome or from another individual.",
        analogy: "A variant is a recorded diff against a reference branch.",
        pitfall: "Variant is a neutral term; pathogenicity requires evidence.",
      },
      pt: {
        label: "Variante",
        aliases: ["variante", "variantes"],
        definition: "Uma posição ou sequência que difere de um genoma de referência ou de outro indivíduo.",
        analogy: "Uma variante é um diff registrado contra uma branch de referência.",
        pitfall: "Variante é termo neutro; patogenicidade exige evidência.",
      },
    },
  },
  {
    id: "allele",
    category: "genetics",
    terms: {
      en: {
        label: "Allele",
        aliases: ["allele", "alleles", "allelic"],
        definition: "One version of a genetic locus inherited from a parent.",
        analogy: "An allele is one version of a config value at a genomic address.",
        pitfall: "Alleles are tied to inherited variation; not every observed change should be called an allele.",
      },
      pt: {
        label: "Alelo",
        aliases: ["alelo", "alelos", "alélica", "alélico", "alelica", "alelico"],
        definition: "Uma versão de um locus genético herdada de um dos pais.",
        analogy: "Um alelo é uma versão de um valor de configuração em um endereço genômico.",
        pitfall: "Alelos estão ligados à variação herdada; nem toda mudança observada deve ser chamada de alelo.",
      },
    },
  },
  {
    id: "genotype",
    category: "genetics",
    terms: {
      en: {
        label: "Genotype",
        aliases: ["genotype", "genotypes"],
        definition: "The genetic variant combination an organism carries at one or more loci.",
        analogy: "A genotype is the installed configuration at selected genomic addresses.",
        pitfall: "Genotype is not destiny; environment and regulation shape the final phenotype.",
      },
      pt: {
        label: "Genótipo",
        aliases: ["genótipo", "genótipos", "genotipo", "genotipos"],
        definition: "A combinação de variantes genéticas que um organismo carrega em um ou mais loci.",
        analogy: "Um genótipo é a configuração instalada em endereços genômicos selecionados.",
        pitfall: "Genótipo não é destino; ambiente e regulação moldam o fenótipo final.",
      },
    },
  },
  {
    id: "phenotype",
    category: "genetics",
    terms: {
      en: {
        label: "Phenotype",
        aliases: ["phenotype", "phenotypes", "phenotypic"],
        definition: "An observable trait or state produced by genes, environment, and their interactions.",
        analogy: "Phenotype is runtime behavior, not just source code.",
        pitfall: "The same genotype can produce different phenotypes depending on context.",
      },
      pt: {
        label: "Fenótipo",
        aliases: ["fenótipo", "fenótipos", "fenotipo", "fenotipos", "fenotípico", "fenotipico"],
        definition: "Uma característica ou estado observável produzido por genes, ambiente e suas interações.",
        analogy: "Fenótipo é comportamento em runtime, não apenas código-fonte.",
        pitfall: "O mesmo genótipo pode produzir fenótipos diferentes dependendo do contexto.",
      },
    },
  },
  {
    id: "sequencing",
    category: "omics",
    terms: {
      en: {
        label: "Sequencing",
        aliases: ["sequencing", "sequence data"],
        definition: "Laboratory methods that read DNA or RNA molecules and produce digital sequence data.",
        analogy: "Sequencing converts molecular storage into text files your tools can process.",
        pitfall: "Sequencing data contains errors, biases, and coverage gaps.",
      },
      pt: {
        label: "Sequenciamento",
        aliases: ["sequenciamento", "dados de sequência", "dados de sequencia"],
        definition: "Métodos laboratoriais que leem moléculas de DNA ou RNA e produzem dados digitais de sequência.",
        analogy: "Sequenciamento converte armazenamento molecular em arquivos de texto que suas ferramentas processam.",
        pitfall: "Dados de sequenciamento têm erros, vieses e lacunas de cobertura.",
      },
    },
  },
  {
    id: "read",
    category: "omics",
    terms: {
      en: {
        label: "Read",
        aliases: ["read", "reads", "sequencing read", "sequencing reads"],
        definition: "A short sequence fragment output by a sequencing instrument.",
        analogy: "Reads are log lines sampled from the biological source material.",
        pitfall: "Reads are fragments, not complete molecules; they need QC, alignment, or assembly.",
      },
      pt: {
        label: "Read",
        aliases: ["read", "reads", "leitura", "leituras"],
        definition: "Um fragmento curto de sequência gerado por um equipamento de sequenciamento.",
        analogy: "Reads são linhas de log amostradas do material biológico.",
        pitfall: "Reads são fragmentos, não moléculas completas; precisam de QC, alinhamento ou montagem.",
      },
    },
  },
  {
    id: "alignment",
    category: "omics",
    terms: {
      en: {
        label: "Alignment",
        aliases: ["alignment", "alignments", "align", "aligned"],
        definition: "The process of placing sequences against a reference or against each other to identify correspondence.",
        analogy: "Alignment is like diffing or mapping strings onto a canonical version.",
        pitfall: "Good alignment depends on reference quality, scoring choices, repeats, and errors.",
      },
      pt: {
        label: "Alinhamento",
        aliases: ["alinhamento", "alinhamentos", "alinhar", "alinhado", "alinhados"],
        definition: "O processo de posicionar sequências contra uma referência ou entre si para identificar correspondência.",
        analogy: "Alinhamento é como fazer diff ou mapear strings contra uma versão canônica.",
        pitfall: "Bom alinhamento depende da referência, da pontuação, de regiões repetitivas e de erros.",
      },
    },
  },
  {
    id: "fasta",
    category: "omics",
    terms: {
      en: {
        label: "FASTA",
        aliases: ["FASTA"],
        definition: "A simple text format for biological sequences, with a header line followed by sequence letters.",
        analogy: "FASTA is like a minimal plain-text file for sequence records.",
        pitfall: "FASTA stores sequence, but not per-base quality scores.",
      },
      pt: {
        label: "FASTA",
        aliases: ["FASTA"],
        definition: "Um formato de texto simples para sequências biológicas, com cabeçalho seguido pelas letras da sequência.",
        analogy: "FASTA é como um arquivo texto mínimo para registros de sequência.",
        pitfall: "FASTA guarda a sequência, mas não guarda qualidade por base.",
      },
    },
  },
  {
    id: "fastq",
    category: "omics",
    terms: {
      en: {
        label: "FASTQ",
        aliases: ["FASTQ"],
        definition: "A sequence file format that stores reads plus per-base quality scores.",
        analogy: "FASTQ is FASTA with confidence metadata for each character.",
        pitfall: "Quality scores are essential for filtering and error-aware analysis.",
      },
      pt: {
        label: "FASTQ",
        aliases: ["FASTQ"],
        definition: "Um formato de arquivo que armazena reads e pontuações de qualidade por base.",
        analogy: "FASTQ é FASTA com metadados de confiança para cada caractere.",
        pitfall: "Pontuações de qualidade são essenciais para filtragem e análises sensíveis a erro.",
      },
    },
  },
  {
    id: "blast",
    category: "omics",
    terms: {
      en: {
        label: "BLAST",
        aliases: ["BLAST", "blastn", "blastp"],
        definition: "A family of tools for finding local sequence similarity against databases.",
        analogy: "BLAST is fuzzy search for biological sequences.",
        pitfall: "Similarity is evidence, not proof of function or evolutionary relationship by itself.",
      },
      pt: {
        label: "BLAST",
        aliases: ["BLAST", "blastn", "blastp"],
        definition: "Uma família de ferramentas para encontrar similaridade local entre sequências e bancos de dados.",
        analogy: "BLAST é uma busca aproximada para sequências biológicas.",
        pitfall: "Similaridade é evidência, não prova isolada de função ou relação evolutiva.",
      },
    },
  },
  {
    id: "rna-seq",
    category: "omics",
    terms: {
      en: {
        label: "RNA-seq",
        aliases: ["RNA-seq", "RNA seq", "RNA sequencing"],
        definition: "A sequencing approach used to measure RNA abundance across genes or transcripts.",
        analogy: "RNA-seq is telemetry for which gene modules are active and how strongly.",
        pitfall: "RNA-seq measures RNA abundance, not directly protein activity or causality.",
      },
      pt: {
        label: "RNA-seq",
        aliases: ["RNA-seq", "RNA seq", "sequenciamento de RNA"],
        definition: "Uma abordagem de sequenciamento usada para medir abundância de RNA em genes ou transcritos.",
        analogy: "RNA-seq é telemetria de quais módulos gênicos estão ativos e com qual intensidade.",
        pitfall: "RNA-seq mede abundância de RNA, não atividade proteica ou causalidade diretamente.",
      },
    },
  },
  {
    id: "differential-expression",
    category: "omics",
    terms: {
      en: {
        label: "Differential expression",
        aliases: ["differential expression", "differentially expressed", "DE genes"],
        definition: "A statistical comparison of gene expression between conditions.",
        analogy: "It is a diff of runtime activity between biological states.",
        pitfall: "Differential expression needs normalization, design awareness, and multiple-testing correction.",
      },
      pt: {
        label: "Expressão diferencial",
        aliases: ["expressão diferencial", "expressao diferencial", "diferencialmente expressos", "genes DE"],
        definition: "Uma comparação estatística da expressão gênica entre condições.",
        analogy: "É um diff de atividade em runtime entre estados biológicos.",
        pitfall: "Expressão diferencial exige normalização, desenho experimental e correção para múltiplos testes.",
      },
    },
  },
  {
    id: "fold-change",
    category: "statistics",
    terms: {
      en: {
        label: "Fold change",
        aliases: ["fold change", "fold-change", "log2 fold change", "log2FC"],
        definition: "A ratio describing how much a measurement changes between two conditions.",
        analogy: "Fold change is the magnitude of a diff, often shown on a log2 scale.",
        pitfall: "Large fold change with noisy or tiny counts may not be reliable.",
      },
      pt: {
        label: "Fold change",
        aliases: ["fold change", "fold-change", "log2 fold change", "log2FC"],
        definition: "Uma razão que descreve quanto uma medida muda entre duas condições.",
        analogy: "Fold change é a magnitude de um diff, frequentemente em escala log2.",
        pitfall: "Fold change alto com contagens pequenas ou ruidosas pode não ser confiável.",
      },
    },
  },
  {
    id: "p-value",
    category: "statistics",
    terms: {
      en: {
        label: "p-value",
        aliases: ["p-value", "p-values", "p value", "p values"],
        definition: "A measure of how surprising the data would be if the null hypothesis were true.",
        analogy: "A p-value is an alarm score, not a probability that your hypothesis is true.",
        pitfall: "With thousands of tests, small p-values happen by chance unless corrected.",
      },
      pt: {
        label: "p-valor",
        aliases: ["p-valor", "p-valores", "valor p", "valores p", "p-value", "p-values"],
        definition: "Uma medida de quão surpreendentes os dados seriam se a hipótese nula fosse verdadeira.",
        analogy: "Um p-valor é uma pontuação de alarme, não a probabilidade de sua hipótese ser verdadeira.",
        pitfall: "Com milhares de testes, p-valores pequenos aparecem por acaso se não houver correção.",
      },
    },
  },
  {
    id: "fdr",
    category: "statistics",
    terms: {
      en: {
        label: "FDR",
        aliases: ["FDR", "false discovery rate", "adjusted p-value", "adjusted p-values", "padj"],
        definition: "False discovery rate control estimates the expected proportion of false positives among declared discoveries.",
        analogy: "FDR is a production alert policy for high-volume hypothesis tests.",
        pitfall: "FDR controls a set of discoveries, not the truth of a single result.",
      },
      pt: {
        label: "FDR",
        aliases: ["FDR", "taxa de falsas descobertas", "p-valor ajustado", "p-valores ajustados", "padj"],
        definition: "Controle da taxa de falsas descobertas estima a proporção esperada de falsos positivos entre os achados declarados.",
        analogy: "FDR é uma política de alerta em produção para testes de hipótese em alto volume.",
        pitfall: "FDR controla um conjunto de descobertas, não a verdade de um resultado individual.",
      },
    },
  },
  {
    id: "pathway",
    category: "cell",
    terms: {
      en: {
        label: "Pathway",
        aliases: ["pathway", "pathways", "signaling pathway", "signaling pathways"],
        definition: "A connected set of molecular interactions that carries out or regulates a biological process.",
        analogy: "A pathway is like an event-driven workflow or service graph inside the cell.",
        pitfall: "Pathway diagrams are simplifications; real biology has crosstalk and feedback.",
      },
      pt: {
        label: "Via",
        aliases: ["via", "vias", "via de sinalização", "vias de sinalização", "via de sinalizacao", "vias de sinalizacao"],
        definition: "Um conjunto conectado de interações moleculares que executa ou regula um processo biológico.",
        analogy: "Uma via é como um workflow orientado a eventos ou grafo de serviços dentro da célula.",
        pitfall: "Diagramas de vias são simplificações; a biologia real tem crosstalk e feedback.",
      },
    },
  },
  {
    id: "receptor",
    category: "cell",
    terms: {
      en: {
        label: "Receptor",
        aliases: ["receptor", "receptors"],
        definition: "A molecule that detects a signal, often by binding a ligand, and triggers a response.",
        analogy: "A receptor is an input endpoint with authentication and side effects.",
        pitfall: "Binding does not always mean activation; receptors can be blocked, biased, or desensitized.",
      },
      pt: {
        label: "Receptor",
        aliases: ["receptor", "receptores"],
        definition: "Uma molécula que detecta um sinal, geralmente ligando-se a um ligante, e dispara uma resposta.",
        analogy: "Um receptor é um endpoint de entrada com autenticação e efeitos colaterais.",
        pitfall: "Ligação não significa sempre ativação; receptores podem ser bloqueados, enviesados ou dessensibilizados.",
      },
    },
  },
  {
    id: "ligand",
    category: "cell",
    terms: {
      en: {
        label: "Ligand",
        aliases: ["ligand", "ligands"],
        definition: "A molecule that binds a receptor or other target molecule.",
        analogy: "A ligand is like a credential or payload that matches a biological endpoint.",
        pitfall: "Affinity, concentration, and context determine what binding actually does.",
      },
      pt: {
        label: "Ligante",
        aliases: ["ligante", "ligantes"],
        definition: "Uma molécula que se liga a um receptor ou outro alvo molecular.",
        analogy: "Um ligante é como uma credencial ou payload compatível com um endpoint biológico.",
        pitfall: "Afinidade, concentração e contexto determinam o que a ligação realmente faz.",
      },
    },
  },
  {
    id: "virus",
    category: "immunology",
    terms: {
      en: {
        label: "Virus",
        aliases: ["virus", "viruses", "viral"],
        definition: "A genetic entity that relies on host cells to replicate.",
        analogy: "A virus is executable genetic payload without its own full runtime.",
        pitfall: "Viruses vary enormously; RNA viruses, DNA viruses, and retroviruses behave differently.",
      },
      pt: {
        label: "Vírus",
        aliases: ["vírus", "virus", "viral", "virais"],
        definition: "Uma entidade genética que depende de células hospedeiras para se replicar.",
        analogy: "Um vírus é um payload genético executável sem runtime completo próprio.",
        pitfall: "Vírus variam muito; vírus de RNA, DNA e retrovírus se comportam de formas diferentes.",
      },
    },
  },
  {
    id: "antigen",
    category: "immunology",
    terms: {
      en: {
        label: "Antigen",
        aliases: ["antigen", "antigens"],
        definition: "A molecular feature that can be recognized by the immune system.",
        analogy: "An antigen is an identifier exposed for immune inspection.",
        pitfall: "Recognition depends on presentation, context, and immune history.",
      },
      pt: {
        label: "Antígeno",
        aliases: ["antígeno", "antígenos", "antigeno", "antigenos"],
        definition: "Uma característica molecular que pode ser reconhecida pelo sistema imune.",
        analogy: "Um antígeno é um identificador exposto para inspeção imune.",
        pitfall: "Reconhecimento depende de apresentação, contexto e histórico imune.",
      },
    },
  },
  {
    id: "antibody",
    category: "immunology",
    terms: {
      en: {
        label: "Antibody",
        aliases: ["antibody", "antibodies"],
        definition: "A protein produced by B cells that binds specific antigens.",
        analogy: "An antibody is a highly specific biological matcher.",
        pitfall: "Antibody binding can neutralize, tag, or do very little depending on context.",
      },
      pt: {
        label: "Anticorpo",
        aliases: ["anticorpo", "anticorpos"],
        definition: "Uma proteína produzida por células B que se liga a antígenos específicos.",
        analogy: "Um anticorpo é um matcher biológico altamente específico.",
        pitfall: "A ligação do anticorpo pode neutralizar, marcar ou fazer pouco, dependendo do contexto.",
      },
    },
  },
  {
    id: "neuron",
    category: "neuroscience",
    terms: {
      en: {
        label: "Neuron",
        aliases: ["neuron", "neurons", "neuronal"],
        definition: "A specialized cell that processes and transmits electrical and chemical signals.",
        analogy: "A neuron is a noisy analog-digital processing unit with many inputs and outputs.",
        pitfall: "Neurons are not simple binary switches; timing, chemistry, and networks matter.",
      },
      pt: {
        label: "Neurônio",
        aliases: ["neurônio", "neurônios", "neuronio", "neuronios", "neuronal", "neuronais"],
        definition: "Uma célula especializada que processa e transmite sinais elétricos e químicos.",
        analogy: "Um neurônio é uma unidade de processamento analógico-digital ruidosa com muitas entradas e saídas.",
        pitfall: "Neurônios não são chaves binárias simples; tempo, química e redes importam.",
      },
    },
  },
  {
    id: "synapse",
    category: "neuroscience",
    terms: {
      en: {
        label: "Synapse",
        aliases: ["synapse", "synapses", "synaptic"],
        definition: "A connection point where one neuron influences another cell.",
        analogy: "A synapse is a weighted, adaptive communication channel.",
        pitfall: "Synapses are dynamic; their strength changes with activity and context.",
      },
      pt: {
        label: "Sinapse",
        aliases: ["sinapse", "sinapses", "sináptico", "sináptica", "sinaptico", "sinaptica"],
        definition: "Um ponto de conexão onde um neurônio influencia outra célula.",
        analogy: "Uma sinapse é um canal de comunicação ponderado e adaptativo.",
        pitfall: "Sinapses são dinâmicas; sua força muda com atividade e contexto.",
      },
    },
  },
  {
    id: "pca",
    category: "statistics",
    terms: {
      en: {
        label: "PCA",
        aliases: ["PCA", "principal component analysis"],
        definition: "A dimensionality reduction method that finds directions of maximum variance in data.",
        analogy: "PCA rotates a dataset to show the biggest axes of variation first.",
        pitfall: "PCA reveals variance, not necessarily biological meaning.",
      },
      pt: {
        label: "PCA",
        aliases: ["PCA", "análise de componentes principais", "analise de componentes principais"],
        definition: "Um método de redução de dimensionalidade que encontra direções de maior variância nos dados.",
        analogy: "PCA rotaciona um conjunto de dados para mostrar primeiro os maiores eixos de variação.",
        pitfall: "PCA revela variância, não necessariamente significado biológico.",
      },
    },
  },
  {
    id: "clustering",
    category: "statistics",
    terms: {
      en: {
        label: "Clustering",
        aliases: ["clustering", "cluster", "clusters"],
        definition: "Grouping samples or features based on similarity.",
        analogy: "Clustering is unsupervised grouping by distance in feature space.",
        pitfall: "Clusters are algorithmic outputs; they need biological validation.",
      },
      pt: {
        label: "Clustering",
        aliases: ["clustering", "cluster", "clusters", "agrupamento", "agrupamentos"],
        definition: "Agrupar amostras ou features com base em similaridade.",
        analogy: "Clustering é agrupamento não supervisionado por distância no espaço de features.",
        pitfall: "Clusters são saídas algorítmicas; precisam de validação biológica.",
      },
    },
  },
];

export function normalizeLocale(locale: string): GlossaryLocale {
  return locale === "pt" ? "pt" : "en";
}

export function getLocalizedGlossaryEntries(locale: string): LocalizedGlossaryEntry[] {
  const normalizedLocale = normalizeLocale(locale);
  return GLOSSARY.map((entry) => ({
    id: entry.id,
    category: entry.category,
    ...entry.terms[normalizedLocale],
  }));
}

export function getLocalizedGlossaryEntry(
  id: string,
  locale: string
): LocalizedGlossaryEntry | null {
  return getLocalizedGlossaryEntries(locale).find((entry) => entry.id === id) ?? null;
}

export function findGlossaryEntriesInContent(
  content: string,
  locale: string
): LocalizedGlossaryEntry[] {
  const cleaned = stripNonReadingText(content);
  const found = getLocalizedGlossaryEntries(locale)
    .map((entry) => {
      const firstIndex = findFirstAliasIndex(cleaned, entry.aliases);
      return { entry, firstIndex };
    })
    .filter((item) => item.firstIndex >= 0)
    .sort((a, b) => a.firstIndex - b.firstIndex);

  return found.map((item) => item.entry);
}

export function findGlossaryMatches(text: string, locale: string): GlossaryMatch[] {
  if (!text.trim()) return [];

  const entries = getLocalizedGlossaryEntries(locale);
  const aliasEntries = entries
    .flatMap((entry) =>
      entry.aliases.map((alias) => ({
        alias,
        entry,
      }))
    )
    .sort((a, b) => b.alias.length - a.alias.length);

  const matches: GlossaryMatch[] = [];
  let cursor = 0;

  while (cursor < text.length) {
    let bestMatch: GlossaryMatch | null = null;

    for (const { alias, entry } of aliasEntries) {
      const match = matchAliasAt(text, cursor, alias);
      if (!match) continue;
      bestMatch = {
        entry,
        start: match.start,
        end: match.end,
        text: text.slice(match.start, match.end),
      };
      break;
    }

    if (bestMatch) {
      matches.push(bestMatch);
      cursor = bestMatch.end;
    } else {
      cursor += 1;
    }
  }

  return matches;
}

function stripNonReadingText(content: string): string {
  return content
    .replace(/---[\s\S]*?---/, " ")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`[^`]+`/g, " ")
    .replace(/<[^>]+>/g, " ");
}

function findFirstAliasIndex(text: string, aliases: string[]): number {
  const lowerText = text.toLocaleLowerCase();
  let firstIndex = -1;

  for (const alias of aliases) {
    const lowerAlias = alias.toLocaleLowerCase();
    let index = lowerText.indexOf(lowerAlias);

    while (index >= 0) {
      const start = index;
      const end = index + alias.length;
      if (hasBoundary(lowerText, start, end)) {
        firstIndex = firstIndex === -1 ? start : Math.min(firstIndex, start);
        break;
      }
      index = lowerText.indexOf(lowerAlias, index + 1);
    }
  }

  return firstIndex;
}

function matchAliasAt(
  text: string,
  cursor: number,
  alias: string
): { start: number; end: number } | null {
  const candidate = text.slice(cursor, cursor + alias.length);
  if (candidate.toLocaleLowerCase() !== alias.toLocaleLowerCase()) return null;

  const start = cursor;
  const end = cursor + alias.length;
  if (!hasBoundary(text, start, end)) return null;
  return { start, end };
}

function hasBoundary(text: string, start: number, end: number): boolean {
  const before = start === 0 ? "" : text[start - 1];
  const after = end >= text.length ? "" : text[end];

  return !isWordChar(before) && !isWordChar(after);
}

function isWordChar(char: string): boolean {
  return char.length > 0 && new RegExp(`[${WORD_CHAR_CLASS}]`, "u").test(char);
}
