import type { Article } from "@/payload-types";

type Body = Article["body"];
type Node = NonNullable<Body["root"]>["children"][number];

type TextNode = { type: "text"; text?: string };
type ParagraphNode = { type: "paragraph"; children?: readonly Node[] };

function isTextNode(node: Node): node is Node & TextNode {
  return node.type === "text";
}

function isParagraphNode(node: Node): node is Node & ParagraphNode {
  return node.type === "paragraph";
}

function textOf(node: Node): string {
  return isTextNode(node) && typeof node.text === "string" ? node.text : "";
}

/**
 * Flattens a Lexical tree to plain paragraph strings, matching the `string[]`
 * body shape the site renders. Nested lists and quotes contribute their text so
 * nothing an editor writes is silently dropped.
 */
export function lexicalToParagraphs(body: Body | null | undefined): string[] {
  const children = body?.root?.children;
  if (!Array.isArray(children)) return [];

  const out: string[] = [];
  const walk = (nodes: readonly Node[]): void => {
    for (const node of nodes) {
      if (isParagraphNode(node)) {
        const text = (node.children ?? []).map(textOf).join("");
        if (text.trim()) out.push(text);
        continue;
      }
      if (isTextNode(node)) {
        out.push(textOf(node));
        continue;
      }
      const nested = (node as { children?: unknown }).children;
      if (Array.isArray(nested)) walk(nested as Node[]);
    }
  };
  walk(children);
  return out;
}
