import CodeBlock, { InlineCode } from "./CodeBlock";
import Analogy from "./Analogy";
import Decoder from "./Decoder";
import Depth from "./Depth";
import InPractice from "./InPractice";
import Callout from "./Callout";
import Lab from "./Lab";
import CentralDogmaScroll from "./CentralDogmaScroll";
import ProteinViewer from "./ProteinViewer";
import MapScroll from "./MapScroll";
import EvolutionPlayground from "./EvolutionPlayground";
import MutationPlayground from "./MutationPlayground";
import DnaViewer from "./DnaViewer";
import AntibodyViewer from "./AntibodyViewer";
import HemoglobinViewer from "./HemoglobinViewer";
import NeuronScroll from "./NeuronScroll";
import SplicingScroll from "./SplicingScroll";
import SignalingScroll from "./SignalingScroll";
import ReplicationScroll from "./ReplicationScroll";
import React from "react";

/**
 * MDX components for chapter pages, in the Biofor design: 19px body text,
 * navy headings, side notes (Analogy, Callout) and full-width blocks (Lab,
 * Decoder, code). Glossary terms are not marked in the text; they live in
 * the chapter's Terms drawer.
 */
export function getMdxComponents(locale: string) {
  return {
    Analogy: (p: React.ComponentProps<typeof Analogy>) => <Analogy {...p} locale={locale} />,
    Decoder: (p: React.ComponentProps<typeof Decoder>) => <Decoder {...p} locale={locale} />,
    CentralDogmaScroll: () => <CentralDogmaScroll locale={locale} />,
    ProteinViewer: () => <ProteinViewer locale={locale} />,
    MapScroll: () => <MapScroll locale={locale} />,
    EvolutionPlayground: () => <EvolutionPlayground locale={locale} />,
    MutationPlayground: () => <MutationPlayground locale={locale} />,
    DnaViewer: () => <DnaViewer locale={locale} />,
    AntibodyViewer: () => <AntibodyViewer locale={locale} />,
    HemoglobinViewer: () => <HemoglobinViewer locale={locale} />,
    NeuronScroll: () => <NeuronScroll locale={locale} />,
    SplicingScroll: () => <SplicingScroll locale={locale} />,
    SignalingScroll: () => <SignalingScroll locale={locale} />,
    ReplicationScroll: () => <ReplicationScroll locale={locale} />,
    Depth: (p: React.ComponentProps<typeof Depth>) => <Depth {...p} locale={locale} />,
    InPractice: (p: React.ComponentProps<typeof InPractice>) => <InPractice {...p} locale={locale} />,
    Callout: (p: React.ComponentProps<typeof Callout>) => <Callout {...p} locale={locale} />,
    CodeBlock,
    Lab: (p: React.ComponentProps<typeof Lab>) => <Lab {...p} locale={locale} />,
    pre: ({ children, ...props }: React.HTMLAttributes<HTMLPreElement>) => {
      const child = React.Children.only(children) as React.ReactElement<{
        className?: string;
        children?: React.ReactNode;
      }>;
      const className = child?.props?.className ?? "";
      return (
        <CodeBlock className={className} {...props}>
          {child?.props?.children}
        </CodeBlock>
      );
    },
    code: InlineCode,
    h2: ({ children, id, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
      <h2
        id={id}
        className="mt-14 mb-4 text-[30px] font-bold leading-tight"
        style={{ color: "var(--color-primary)", scrollMarginTop: "6rem" }}
        {...props}
      >
        {children}
      </h2>
    ),
    h3: ({ children, id, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
      <h3
        id={id}
        className="mt-10 mb-3 text-[22px] font-bold leading-snug"
        style={{ color: "var(--color-text-primary)", scrollMarginTop: "6rem" }}
        {...props}
      >
        {children}
      </h3>
    ),
    h4: ({ children, id, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
      <h4
        id={id}
        className="mt-8 mb-2 text-lg font-bold"
        style={{ color: "var(--color-text-primary)", scrollMarginTop: "6rem" }}
        {...props}
      >
        {children}
      </h4>
    ),
    p: ({ children, ...props }: React.HTMLAttributes<HTMLParagraphElement>) => (
      <p className="mb-5 text-[19px] leading-[1.7]" {...props}>
        {children}
      </p>
    ),
    ul: ({ children, ...props }: React.HTMLAttributes<HTMLUListElement>) => (
      <ul className="mb-5 list-disc space-y-2 pl-6 text-[19px] marker:text-[var(--color-brand)]" {...props}>
        {children}
      </ul>
    ),
    ol: ({ children, ...props }: React.HTMLAttributes<HTMLOListElement>) => (
      <ol className="mb-5 list-decimal space-y-2 pl-6 text-[19px] marker:font-semibold marker:text-[var(--color-text-muted)]" {...props}>
        {children}
      </ol>
    ),
    li: ({ children, ...props }: React.HTMLAttributes<HTMLLIElement>) => (
      <li className="leading-[1.65]" {...props}>
        {children}
      </li>
    ),
    blockquote: ({ children, ...props }: React.HTMLAttributes<HTMLQuoteElement>) => (
      <blockquote
        className="my-6 rounded-2xl px-6 py-4 text-[19px] italic"
        style={{ backgroundColor: "var(--color-surface)", color: "var(--color-text-secondary)" }}
        {...props}
      >
        {children}
      </blockquote>
    ),
    strong: ({ children, ...props }: React.HTMLAttributes<HTMLElement>) => (
      <strong className="font-bold" style={{ color: "var(--color-text-primary)" }} {...props}>
        {children}
      </strong>
    ),
    a: ({ children, href, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
      <a
        href={href}
        className="font-semibold underline underline-offset-4"
        style={{
          color: "var(--color-accent-green)",
          textDecorationColor: "color-mix(in srgb, var(--color-accent-green) 40%, transparent)",
        }}
        {...props}
      >
        {children}
      </a>
    ),
    hr: () => <hr className="my-12 border-0 border-t" style={{ borderColor: "var(--color-border)", clear: "both" }} />,
    table: ({ children, ...props }: React.HTMLAttributes<HTMLTableElement>) => (
      <div className="my-8 w-full overflow-x-auto rounded-2xl" style={{ backgroundColor: "var(--color-surface)" }}>
        <table className="w-full border-collapse text-base" {...props}>
          {children}
        </table>
      </div>
    ),
    thead: ({ children, ...props }: React.HTMLAttributes<HTMLTableSectionElement>) => (
      <thead style={{ borderBottom: "1px solid var(--color-border)" }} {...props}>
        {children}
      </thead>
    ),
    tbody: ({ children, ...props }: React.HTMLAttributes<HTMLTableSectionElement>) => <tbody {...props}>{children}</tbody>,
    tr: ({ children, ...props }: React.HTMLAttributes<HTMLTableRowElement>) => (
      <tr className="border-b last:border-b-0" style={{ borderColor: "var(--color-border)" }} {...props}>
        {children}
      </tr>
    ),
    th: ({ children, ...props }: React.HTMLAttributes<HTMLTableCellElement>) => (
      <th
        className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-[0.08em]"
        style={{ color: "var(--color-text-muted)" }}
        {...props}
      >
        {children}
      </th>
    ),
    td: ({ children, ...props }: React.HTMLAttributes<HTMLTableCellElement>) => (
      <td className="px-5 py-3 align-top leading-relaxed" style={{ color: "var(--color-text-secondary)" }} {...props}>
        {children}
      </td>
    ),
  };
}
