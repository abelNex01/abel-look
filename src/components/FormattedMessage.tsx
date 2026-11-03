import React from "react";

interface FormattedTextProps {
  content: string;
}

export function FormattedMessage({ content }: FormattedTextProps) {
  // Normalize escaped newlines and split into blocks
  const normalized = content.replace(/\\n/g, "\n");
  const blocks = normalized.split(/\n\s*\n/).filter((b) => b.trim().length > 0);

  return (
    <div className="space-y-2 text-xs leading-relaxed text-ink/90">
      {blocks.map((block, bIdx) => {
        const trimmed = block.trim();

        // Check for headers (e.g., #, ##, ### or lines ending in colon that act as titles)
        if (trimmed.startsWith("#")) {
          const title = trimmed.replace(/^#+\s*/, "");
          return (
            <h4
              key={bIdx}
              className="font-sans font-semibold text-xs tracking-tight text-ink uppercase pb-0.5 border-b border-ink/10"
            >
              {title}
            </h4>
          );
        }

        // Check if block contains list items
        const lines = trimmed.split("\n");
        const hasListItems = lines.some((l) => /^\s*([*•-]\s|\d+\.\s)/.test(l));

        if (hasListItems) {
          return (
            <ul key={bIdx} className="space-y-1.5 my-1">
              {lines.map((line, lIdx) => {
                const isBullet = /^\s*([*•-]\s|\d+\.\s)/.test(line);
                const cleanedLine = line.replace(/^\s*([*•-]\s|\d+\.\s)/, "").trim();

                if (!cleanedLine) return null;

                return (
                  <li key={lIdx} className={isBullet ? "flex items-start gap-1.5" : "pl-3 text-ink/80"}>
                    {isBullet && (
                      <span className="inline-block h-1.5 w-1.5 rounded-full bg-ink/70 mt-1.5 shrink-0" />
                    )}
                    <span className="flex-1">{renderInline(cleanedLine)}</span>
                  </li>
                );
              })}
            </ul>
          );
        }

        // Standard paragraph
        return (
          <p key={bIdx} className="leading-relaxed">
            {renderInline(trimmed)}
          </p>
        );
      })}
    </div>
  );
}

// Inline parser for **bold** text and clean formatting
function renderInline(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      const boldText = part.slice(2, -2);
      return (
        <strong key={idx} className="font-semibold text-ink">
          {boldText}
        </strong>
      );
    }
    return part;
  });
}

