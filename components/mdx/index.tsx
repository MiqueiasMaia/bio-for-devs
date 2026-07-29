import CodeBlock, { InlineCode } from "./CodeBlock";
import Analogy from "./Analogy";
import Decoder from "./Decoder";
import Depth from "./Depth";
import InPractice from "./InPractice";
import Callout from "./Callout";
import Lab from "./Lab";
import React from "react";
import { renderGlossaryText } from "@/components/glossary/renderGlossaryText";

export function getMdxComponents(locale: string) {
  return {
  // Named MDX components
  Analogy,
  Decoder,
  Depth,
  InPractice,
  Callout,
  CodeBlock,
  Lab,
  // Override HTML elements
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
  // Styled prose elements
  h2: ({ children, id, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h2
      id={id}
      className="font-brand text-xl font-bold mt-12 mb-4 pb-3 border-b"
      style={{
        color: "var(--color-text-primary)",
        borderColor: "var(--color-border)",
        scrollMarginTop: "5rem",
      }}
      {...props}
    >
      {children}
    </h2>
  ),
  h3: ({ children, id, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h3
      id={id}
      className="font-brand text-base font-bold mt-8 mb-3"
      style={{ color: "var(--color-accent-green)", scrollMarginTop: "5rem" }}
      {...props}
    >
      {children}
    </h3>
  ),
  h4: ({ children, id, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h4
      id={id}
      className="font-brand text-sm font-bold mt-6 mb-2 uppercase tracking-wider"
      style={{ color: "var(--color-text-muted)", scrollMarginTop: "5rem" }}
      {...props}
    >
      {children}
    </h4>
  ),
  p: ({ children, ...props }: React.HTMLAttributes<HTMLParagraphElement>) => (
    <p
      className="mb-5 leading-[1.8] text-base"
      style={{ color: "var(--color-text-secondary)" }}
      {...props}
    >
      {renderGlossaryText(children, locale)}
    </p>
  ),
  ul: ({ children, ...props }: React.HTMLAttributes<HTMLUListElement>) => (
    <ul
      className="mb-5 pl-5 space-y-1.5 list-disc marker:text-accent-green"
      style={{ color: "var(--color-text-secondary)" }}
      {...props}
    >
      {children}
    </ul>
  ),
  ol: ({ children, ...props }: React.HTMLAttributes<HTMLOListElement>) => (
    <ol
      className="mb-5 pl-5 space-y-1.5 list-decimal"
      style={{ color: "var(--color-text-secondary)" }}
      {...props}
    >
      {children}
    </ol>
  ),
  li: ({ children, ...props }: React.HTMLAttributes<HTMLLIElement>) => (
    <li className="leading-[1.7]" {...props}>
      {renderGlossaryText(children, locale)}
    </li>
  ),
  blockquote: ({ children, ...props }: React.HTMLAttributes<HTMLQuoteElement>) => (
    <blockquote
      className="my-6 border-l-2 pl-5 italic"
      style={{
        borderColor: "var(--color-accent-green)",
        color: "var(--color-text-muted)",
      }}
      {...props}
    >
      {renderGlossaryText(children, locale)}
    </blockquote>
  ),
  strong: ({ children, ...props }: React.HTMLAttributes<HTMLElement>) => (
    <strong
      className="font-semibold"
      style={{ color: "var(--color-text-primary)" }}
      {...props}
    >
      {renderGlossaryText(children, locale)}
    </strong>
  ),
  a: ({ children, href, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a
      href={href}
      className="underline underline-offset-2 transition-opacity hover:opacity-80"
      style={{
        color: "var(--color-accent-green)",
        textDecorationColor: "rgba(0,255,157,0.4)",
      }}
      {...props}
    >
      {children}
    </a>
  ),
  hr: () => (
    <hr
      className="my-10 border-0 border-t"
      style={{ borderColor: "var(--color-border)" }}
    />
  ),
  table: ({ children, ...props }: React.HTMLAttributes<HTMLTableElement>) => (
    <div className="my-6 w-full overflow-x-auto">
      <table
        className="w-full border-collapse text-sm"
        style={{ borderColor: "var(--color-border)" }}
        {...props}
      >
        {children}
      </table>
    </div>
  ),
  thead: ({ children, ...props }: React.HTMLAttributes<HTMLTableSectionElement>) => (
    <thead
      style={{ backgroundColor: "var(--color-surface)", borderBottom: "2px solid var(--color-accent-green)" }}
      {...props}
    >
      {children}
    </thead>
  ),
  tbody: ({ children, ...props }: React.HTMLAttributes<HTMLTableSectionElement>) => (
    <tbody {...props}>{children}</tbody>
  ),
  tr: ({ children, ...props }: React.HTMLAttributes<HTMLTableRowElement>) => (
    <tr
      className="border-b transition-colors even:bg-[rgba(0,255,157,0.03)] hover:bg-[rgba(0,255,157,0.06)]"
      style={{ borderColor: "var(--color-border)" }}
      {...props}
    >
      {children}
    </tr>
  ),
  th: ({ children, ...props }: React.HTMLAttributes<HTMLTableCellElement>) => (
    <th
      className="px-4 py-2.5 text-left font-brand text-xs uppercase tracking-wider"
      style={{ color: "var(--color-accent-green)" }}
      {...props}
    >
      {children}
    </th>
  ),
  td: ({ children, ...props }: React.HTMLAttributes<HTMLTableCellElement>) => (
    <td
      className="px-4 py-2.5 leading-relaxed"
      style={{
        color: "var(--color-text-secondary)",
        borderLeft: "1px solid var(--color-border)",
      }}
      {...props}
    >
      {children}
    </td>
  ),
  };
}
