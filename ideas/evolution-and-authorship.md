# Bio for Devs — Evolução e Posicionamento Autoral

Documento consultivo. Mapeia o estado atual do projeto, propõe evoluções que mantêm a essência ("tradutor biologia ↔ software") e descreve como posicionar o autor como referência na web.

---

## 1. Funcionalidades atuais (mapa real)

Cruzamento entre o `README.md` e o que já existe em `components/`, `lib/`, `app/` e `ideas/section-visualizations.md`:

| Eixo | O que existe hoje |
|---|---|
| **Conteúdo** | Currículo MDX em 9 partes (0–8), bilíngue PT/EN em `content/{en,pt}` |
| **i18n** | `next-intl` com rotas `/en` e `/pt`, mensagens em `messages/{en,pt}.json` |
| **Componentes MDX didáticos** | `Callout`, `Analogy`, `InPractice`, `Decoder`, `Depth`, `Lab`, `CodeBlock` |
| **Interatividade** | `Lab` com Python no navegador via Pyodide (`lib/pyodide.ts`) |
| **Leitura** | `ReadingProgress`, `TableOfContents`, `ChapterNav` (anterior/próximo) |
| **Glossário** | `GlossaryProvider/Panel/Term` + `renderGlossaryText` (contextual) |
| **Visualizações** | `CentralDogmaViz` + 7 vizs por parte (`CellMachine`, `GeneExpression`, `SignalingCascade`, `VirusImmunity`, `Mutation`, `NeuronNetwork`, `Pipeline`) |
| **SEO técnico básico** | `app/sitemap.ts`, `app/robots.ts`, metadados localizados, deploy preparado para `biofor.dev` |
| **Stack** | Next.js 16 (App Router) + React 19 + Tailwind 4 + MDX + Pyodide |

**Essência a preservar em qualquer evolução:** tradução conceitual biologia → vocabulário de sistemas + prática computacional executável + leveza didática.

---

## 2. Evoluções sugeridas (sem trair a essência)

### A. Aprofundar a camada interativa (o diferencial real)

1. **REPL persistente por capítulo** — manter um único `pyodide` por capítulo com células encadeadas (estilo notebook). O leitor importa Biopython uma vez e reusa `seq` ao longo do capítulo.
2. **Datasets pré-carregados** — `lib/labDatasets.ts` que serve FASTA/VCF/EEG pequenos diretamente do `/public`, com helpers `loadFasta("brca1")`. Transforma o exemplo em científico real.
3. **Mini-ferramentas autônomas** (rotas `/tools/*`) — ativos compartilháveis e backlinkáveis:
   - `/tools/codon-translator` (DNA → mRNA → proteína, com analogia de transpilação)
   - `/tools/fasta-explorer` (parser + estatísticas)
   - `/tools/restriction-map`
   - `/tools/blast-lite` (k-mer matching simples)
   - `/tools/vcf-peek` (lê VCF e mostra como diff de código)
   Cada uma com URL própria, OG image próprio, schema `SoftwareApplication`.
4. **Quiz/checagem por capítulo** — 3–5 perguntas no fim, com modo "explica por que está errado". Múltipla escolha técnica, não decoreba.

### B. Estrutura de conteúdo que devs valorizam

5. **Trilhas por persona** (`/paths/*`):
   - "Backend dev → genômica em 6h"
   - "ML eng → biologia computacional"
   - "Healthtech / dev clínico"
   - "Neuro-dev (BCI / EEG)"
   Mesmo conteúdo, sequência e tempo estimado diferentes. SEO de cauda longa.
6. **Cheatsheets densos por parte** (`/cheatsheets/[part]`) — uma página de referência só com comandos/snippets/conceitos. Tipo de página que dev favorita e referencia.
7. **Glossário como página própria + JSON exportável** — promover a `/glossary` indexável + `glossary.json` versionado. Recurso citável fora do site.
8. **"Sources & papers"** por capítulo — bibliografia visível e linkada (DOIs, PubMed). Mostrar a base científica eleva a autoridade.

### C. Versionamento e ciclo de vida do conteúdo (sinal de seriedade acadêmica)

9. **`publishedAt` / `reviewedAt`** no frontmatter de cada MDX, exibido no header do capítulo.
10. **Changelog público** (`/changelog`) gerado de commits ou de um MDX manual. Sinal de frescor para Google.
11. **Versão semântica do currículo** — tag git + página `/v/0.x` se houver reescrita grande.
12. **Releases no GitHub com DOI via Zenodo** — grátis, dá um DOI citável por release. Inclui no rodapé: "Cite v0.4: doi:10.5281/...".

### D. Distribuição e retenção

13. **RSS/Atom por locale** (`/en/feed.xml`, `/pt/feed.xml`) por capítulos novos.
14. **Newsletter low-effort** — POST endpoint para email + reuso do RSS via Buttondown/Resend. Sem virar mídia, só "avisar quando sair capítulo novo".
15. **OG images dinâmicos por capítulo** com Next `ImageResponse` (parte, número, título, autor). Render bonito no LinkedIn/X com o nome do autor.
16. **Página `/talks` e `/citations`** listando palestras dadas e onde o site/conteúdo foi citado. Prova social.

### E. Comunidade sem virar fórum

17. **"Edit this page on GitHub"** ao final de cada capítulo — convida correção de PhDs/leitores e gera contribuidores nominais (autoridade distribuída, mantenedor único).
18. **Issue templates** específicos: "Erro biológico", "Erro de código", "Sugestão de analogia". Foca onde correção tem mais valor.

---

## 3. Posicionamento autoral

Meta: quando alguém pesquisar "DNA explicado para programador", "biopython tutorial em português", "biologia para devs", **o nome do autor aparecer junto** — não só o domínio.

### 3.1. Identidade do autor no site

- **`/author` (ou `/sobre`) bilíngue** com:
  - Bio densa: PhD em curso, áreas, motivação do projeto.
  - Foto, links `sameAs` para GitHub, ORCID, Google Scholar, LinkedIn, X/Bluesky, Lattes.
  - Lista de publicações acadêmicas próprias relevantes ao tema.
  - "Available for: talks, technical reviews, consulting in bio+software".
- **Assinatura ao final de cada capítulo**: avatar + nome + "revisado em X" + link para `/author`.
- **`<meta name="author">`** + JSON-LD `Person` no layout, e `Article.author` em cada capítulo apontando para o mesmo `@id` (`https://biofor.dev/author#me`). É o que o Google usa para consolidar entidade.

### 3.2. Schema.org (faz o Google tratar como entidade real)

Adicionar JSON-LD em três níveis:

```jsonc
// Layout: Person (uma vez, com @id estável)
{ "@type": "Person", "@id": "https://biofor.dev/#author",
  "name": "Miquéias Maia", "jobTitle": "PhD candidate ...",
  "sameAs": ["https://orcid.org/...", "https://github.com/maiqueb2", "..."] }

// Cada capítulo: Article (ou TechArticle / LearningResource)
{ "@type": "LearningResource", "author": { "@id": "https://biofor.dev/#author" },
  "datePublished": "...", "dateModified": "...",
  "inLanguage": "pt", "isPartOf": { "@type": "Course", "name": "Bio for Devs" },
  "educationalLevel": "intermediate", "learningResourceType": "Tutorial" }

// Site: WebSite + Course (currículo inteiro)
```

Trabalho de algumas horas, é o que mais move o ponteiro de autoridade.

### 3.3. Citações: o vetor mais forte de autoridade

- **Botão "Cite this chapter"** em todo capítulo, gerando:
  - APA / ABNT / BibTeX (`@misc{maia_biofordevs_chN_2026, ...}`)
  - DOI quando houver release Zenodo
- **`/cite`** central com como referenciar o site inteiro.

Isso faz com que blogs, artigos e teses citem **pelo nome**, não só pela URL. Constrói "Miquéias Maia = referência em bio-for-devs" no grafo do Google.

### 3.4. SEO autoral fora do site

- Cross-post seletivo de capítulos como "extracts" no dev.to / Medium / LinkedIn Articles, **com canonical** apontando para `biofor.dev`. Captura buscas externas sem canibalizar.
- Card pinado no GitHub profile linkando o repo + site.
- Em cada palestra/talk, slug e link para um capítulo específico.

### 3.5. Sinalizar autoria *evolutiva*

A ideia "evolutiva" precisa ser visível, não só verdadeira:

- **`/roadmap` público** com o que vem por aí, marcado por trimestre. Mostra direção e prende leitor.
- **`/changelog` com nome do autor em cada entrada** ("v0.5 — Capítulo 7.4 reescrito · Miquéias Maia · 2026-04").
- **Selo "última revisão"** em cada capítulo com link para o commit do GitHub. Reforça que há um humano-autor mantendo.
- **"This chapter has been updated 3 times"** com diff resumido.

---

## 4. Priorização sugerida

**Curto prazo (alto impacto, baixo esforço):**
- JSON-LD `Person` + `Article` com autor consolidado
- `/author` bilíngue + assinatura no fim dos capítulos
- `publishedAt`/`reviewedAt` surfaçados
- OG images dinâmicos com nome do autor
- "Edit on GitHub" + "Cite this chapter"

**Médio prazo:**
- 3–4 mini-ferramentas em `/tools/*` (codon translator é o mais viral)
- Cheatsheets por parte
- RSS + newsletter mínima
- Trilhas por persona

**Longo prazo / contínuo:**
- REPL persistente por capítulo + datasets reais
- Quiz por capítulo
- Releases versionadas com DOI Zenodo
- Página `/talks` e `/citations` alimentada com prova social
