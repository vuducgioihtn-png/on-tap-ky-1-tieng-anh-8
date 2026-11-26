import React from 'react';

interface RichTextProps {
  text: string;
  className?: string;
}

/**
 * Safely renders inline [u]...[/u] underlined segments (for pronunciation/error questions)
 * and **...** bold spans without raw HTML injection.
 */
export const RichText: React.FC<RichTextProps> = ({ text, className }) => {
  const tokens = text.split(/(\[u\].*?\[\/u\]|\*\*.*?\*\*)/g);

  return (
    <span className={className}>
      {tokens.map((token, idx) => {
        if (token.startsWith('[u]') && token.endsWith('[/u]')) {
          const inner = token.slice(3, -4);
          return (
            <span
              key={idx}
              className="underline decoration-2 decoration-blue-600 underline-offset-4 font-semibold text-slate-950"
            >
              {inner}
            </span>
          );
        }
        if (token.startsWith('**') && token.endsWith('**')) {
          const inner = token.slice(2, -2);
          return (
            <strong key={idx} className="font-semibold text-slate-950">
              {inner}
            </strong>
          );
        }
        return <React.Fragment key={idx}>{token}</React.Fragment>;
      })}
    </span>
  );
};
