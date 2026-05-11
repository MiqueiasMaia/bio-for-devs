# Bio for Devs

Bio for Devs é um guia de biologia molecular e celular para pessoas desenvolvedoras de software. A proposta do projeto é traduzir conceitos biológicos para um vocabulário familiar a quem pensa em sistemas: DNA como código-fonte, RNA como bytecode, proteínas como executáveis, membranas como firewalls, evolução como otimização e redes biológicas como grafos.

O site combina explicações conceituais, analogias computacionais e exemplos práticos de bioinformática em Python para apoiar quem está entrando em biotecnologia, genômica, healthtech, biologia computacional, neurociência computacional ou ML aplicado à biologia.

## Funcionalidades do Site

- Internacionalização com `next-intl`, com conteúdo e interface em inglês (`/en`) e português (`/pt`).
- Currículo estruturado em MDX, organizado em partes e capítulos em `content/en` e `content/pt`.
- Componentes MDX customizados para enriquecer o conteúdo: `Callout`, `Analogy`, `InPractice`, `Decoder`, `Depth`, `Lab` e blocos de código estilizados.
- Exemplos realistas com ferramentas do ecossistema de bioinformática e ciência de dados, incluindo Biopython, pandas, NetworkX e MNE-Python.
- Capítulos "In Practice" ao final de várias partes, com código aplicado a bases biológicas, sequências, redes, sinais cerebrais, variantes e pipelines de RNA-seq.
- Code Labs interativos com Python no navegador via Pyodide, sem instalação local para o leitor.
- Páginas de capítulos com progresso de leitura, sumário lateral, navegação anterior/próximo capítulo, glossário contextual e visualizações por tema.
- Metadados, sitemap, robots e URLs localizadas preparados para publicação em `biofor.dev`.

## Resumo do Conteúdo

- **Parte 0 — Por que isso importa**: apresenta o gap entre desenvolvimento de software e biologia, explica como ler o site e mostra o mapa geral do currículo.
- **Parte 1 — A Infraestrutura da Vida**: introduz a célula como máquina, as moléculas da vida, a membrana celular e bancos de dados biológicos como NCBI.
- **Parte 2 — O Código Genético**: cobre DNA, genes, replicação, RNA, proteínas e o Dogma Central, culminando em fundamentos práticos de Biopython.
- **Parte 3 — Controle e Regulação**: explora expressão gênica, epigenética, splicing alternativo e redes de regulação gênica, com prática usando NetworkX e STRING.
- **Parte 4 — Comunicação e Sinalização**: aborda receptores, ligantes, cascatas de sinalização, ciclo celular, apoptose e modelagem de vias.
- **Parte 5 — Virologia e Imunologia**: apresenta vírus, mecanismos de infecção, imunidade inata e adaptativa, vacinas, terapias e BLAST com sequências virais.
- **Parte 6 — Variação, Evolução e Doenças**: trata mutações, variantes, câncer, evolução como otimização, doenças genéticas e análise de arquivos VCF.
- **Parte 7 — Neurociência Computacional**: discute neurônios como unidades computacionais, redes neurais biológicas, plasticidade, sinais cerebrais, BCI e análise de EEG com MNE-Python.
- **Parte 8 — Bioestatística e ML Aplicado à Biologia**: cobre testes estatísticos, expressão diferencial, clustering, redução de dimensionalidade, aprendizado supervisionado, deep learning, reprodutibilidade e um pipeline completo de RNA-seq em Python.

## Instruções Técnicas

### Requisitos

- Node.js `>= 20.9`, requisito mínimo indicado pela documentação local do Next.js 16.
- npm, usado pelo `package-lock.json` deste repositório.

### Instalação

```bash
npm install
```

### Desenvolvimento

```bash
npm run dev
```

O script executa `next dev`. No Next.js 16, o Turbopack é o bundler padrão para desenvolvimento.

Depois de iniciar o servidor, acesse:

```text
http://localhost:3000
```

### Build de Produção

```bash
npm run build
```

Para servir o build localmente:

```bash
npm run start
```

### Lint

```bash
npm run lint
```

## Stack Tecnológica

- Next.js `16.2.4` com App Router.
- React `19.2.4`.
- TypeScript 5.
- Tailwind CSS 4 via `@tailwindcss/postcss`.
- MDX com `next-mdx-remote`, `@next/mdx`, `remark-gfm` e `rehype-slug`.
- `next-intl` para internacionalização.
- Pyodide para execução de labs Python no navegador.
- `gray-matter` para frontmatter dos capítulos.

## Estrutura Principal

```text
app/                 Rotas, layouts, metadados, sitemap e robots
components/          Componentes de layout, seções, capítulos, MDX, glossário e visualizações
content/en/          Capítulos em inglês
content/pt/          Capítulos em português
i18n/                Configuração de rotas e navegação internacionalizada
lib/                 Currículo, carregamento de MDX, glossário, tema e Pyodide
messages/            Textos da interface em inglês e português
public/              Assets públicos
```

## Diretrizes para Agentes

Este repositório inclui um `AGENTS.md` com um aviso importante para qualquer agente de código que trabalhe no projeto:

> # This is NOT the Next.js you know
>
> This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.

Antes de alterar código Next.js neste projeto, leia a documentação local relevante em `node_modules/next/dist/docs/` e confira as convenções atuais do repositório.
