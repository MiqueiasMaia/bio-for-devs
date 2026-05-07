import React from "react";
import { findGlossaryMatches } from "@/lib/glossary";
import GlossaryTerm from "./GlossaryTerm";

export function renderGlossaryText(
  children: React.ReactNode,
  locale: string
): React.ReactNode {
  return React.Children.map(children, (child) => {
    if (typeof child === "string") {
      return renderStringWithGlossary(child, locale);
    }

    if (!React.isValidElement(child)) return child;

    if (shouldSkipElement(child.type)) return child;

    const props = child.props as { children?: React.ReactNode };
    if (!props.children) return child;

    return React.cloneElement(
      child,
      undefined,
      renderGlossaryText(props.children, locale)
    );
  });
}

function renderStringWithGlossary(text: string, locale: string): React.ReactNode {
  const matches = findGlossaryMatches(text, locale);
  if (matches.length === 0) return text;

  const nodes: React.ReactNode[] = [];
  let cursor = 0;

  for (const match of matches) {
    if (match.start > cursor) {
      nodes.push(text.slice(cursor, match.start));
    }

    nodes.push(
      <GlossaryTerm
        key={`${match.entry.id}-${match.start}-${match.text}`}
        entry={match.entry}
      >
        {match.text}
      </GlossaryTerm>
    );
    cursor = match.end;
  }

  if (cursor < text.length) {
    nodes.push(text.slice(cursor));
  }

  return nodes;
}

function shouldSkipElement(type: unknown): boolean {
  return (
    type === "a" ||
    type === "code" ||
    type === "pre" ||
    type === GlossaryTerm
  );
}
