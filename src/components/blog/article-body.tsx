import Link from "next/link";
import type { ReactNode } from "react";
import type { Block } from "@/lib/articles";
import { slugify } from "@/lib/slug";

function renderInline(text: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const pattern = /(\[([^\]]+)\]\(([^)]+)\))|(\*\*([^*]+)\*\*)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    if (match[1]) {
      const label = match[2];
      const href = match[3];
      const external = /^https?:\/\//.test(href);
      if (external) {
        nodes.push(
          <a
            key={`link-${key++}`}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {label}
          </a>,
        );
      } else {
        nodes.push(
          <Link key={`link-${key++}`} href={href}>
            {label}
          </Link>,
        );
      }
    } else if (match[4]) {
      nodes.push(<strong key={`bold-${key++}`}>{match[5]}</strong>);
    }

    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes;
}

export function ArticleBody({ blocks }: { blocks: Block[] }) {
  return (
    <div className="prose-article">
      {blocks.map((block, index) => {
        switch (block.type) {
          case "h2":
            return (
              <h2 key={index} id={slugify(block.text)}>
                {block.text}
              </h2>
            );
          case "h3":
            return (
              <h3 key={index} id={slugify(block.text)}>
                {block.text}
              </h3>
            );
          case "p":
            return <p key={index}>{renderInline(block.text)}</p>;
          case "ul":
            return (
              <ul key={index}>
                {block.items.map((item, itemIndex) => (
                  <li key={itemIndex}>{renderInline(item)}</li>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol key={index}>
                {block.items.map((item, itemIndex) => (
                  <li key={itemIndex}>{renderInline(item)}</li>
                ))}
              </ol>
            );
          case "note":
            return (
              <aside
                key={index}
                className="my-8 rounded-2xl border border-brand-teal/35 bg-brand-teal-soft/70 p-5 sm:p-6"
              >
                {block.title ? (
                  <div className="mb-2 flex items-center gap-2 font-display text-base font-semibold text-brand-blue">
                    <span className="inline-flex h-2 w-2 rounded-full bg-brand-teal" />
                    {block.title}
                  </div>
                ) : null}
                <p className="text-[0.95rem] leading-relaxed text-brand-grey">
                  {renderInline(block.text)}
                </p>
              </aside>
            );
          case "quote":
            return (
              <blockquote
                key={index}
                className="my-8 border-l-4 border-brand-teal pl-5 text-lg font-medium italic text-brand-ink"
              >
                {renderInline(block.text)}
              </blockquote>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}

export function getTableOfContents(blocks: Block[]) {
  return blocks
    .filter((block): block is Extract<Block, { type: "h2" }> => block.type === "h2")
    .map((block) => ({ id: slugify(block.text), label: block.text }));
}
