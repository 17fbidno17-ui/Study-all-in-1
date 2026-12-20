import React from 'react';
import type { SolutionBlock } from '../data/mcqBank';
import { BookDiagram } from './BookDiagram';
import { MathText } from './MathText';

interface BookSolutionRendererProps {
  blocks: SolutionBlock[];
}

function renderInlineFormatting(text: string, keyPrefix: string): React.ReactNode[] {
  const tokenRegex = /(\*\*[^*]+\*\*|~~[^~]+~~|<u>[^<]+<\/u>|\*[^*]+\*)/g;
  const parts = text.split(tokenRegex);
  return parts.map((part, idx) => {
    const k = `${keyPrefix}-${idx}`;
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={k} className="font-bold text-slate-900 dark:text-slate-100">
          <MathText text={part.slice(2, -2)} />
        </strong>
      );
    }
    if (part.startsWith('~~') && part.endsWith('~~')) {
      return (
        <del key={k} className="decoration-2 opacity-75">
          {part.slice(2, -2)}
        </del>
      );
    }
    if (part.startsWith('<u>') && part.endsWith('</u>')) {
      return (
        <span key={k} className="underline decoration-2 underline-offset-4">
          {part.slice(3, -4)}
        </span>
      );
    }
    if (part.startsWith('*') && part.endsWith('*')) {
      return (
        <em key={k} className="italic">
          <MathText text={part.slice(1, -1)} />
        </em>
      );
    }
    return <MathText key={k} text={part} />;
  });
}

export const BookSolutionRenderer: React.FC<BookSolutionRendererProps> = ({ blocks }) => {
  return (
    <div className="space-y-2.5 text-[13px] leading-[1.7] text-slate-700 sm:text-sm dark:text-slate-200">
      {blocks.map((block, idx) => {
        if (block.type === 'heading') {
          return (
            <div
              key={idx}
              className="font-bold text-slate-900 dark:text-slate-100"
            >
              {block.text}
            </div>
          );
        }

        if (block.type === 'text') {
          return (
            <div key={idx} className="whitespace-pre-line">
              {renderInlineFormatting(block.text, `t-${idx}`)}
            </div>
          );
        }

        if (block.type === 'bullets') {
          return (
            <ul key={idx} className="space-y-1.5 pl-1">
              {block.items.map((item, bIdx) => (
                <li key={bIdx} className="flex items-start gap-2">
                  <span className="shrink-0 text-slate-500 dark:text-slate-400">☞</span>
                  <span className="whitespace-pre-line">
                    {renderInlineFormatting(item, `b-${idx}-${bIdx}`)}
                  </span>
                </li>
              ))}
            </ul>
          );
        }

        if (block.type === 'table') {
          return (
            <div key={idx} className="overflow-x-auto py-0.5">
              <table className="mx-auto border-collapse border border-slate-400/80 text-center text-xs sm:text-[13px] dark:border-slate-500/80">
                <tbody>
                  {block.rows.map((row, rIdx) => (
                    <tr key={rIdx}>
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          colSpan={cell.colSpan}
                          rowSpan={cell.rowSpan}
                          className={`border border-slate-400/80 px-2.5 py-1.5 dark:border-slate-500/80 ${
                            cell.align === 'left'
                              ? 'text-left'
                              : cell.align === 'right'
                                ? 'text-right'
                                : 'text-center'
                          } ${
                            cell.bold
                              ? 'font-bold text-slate-900 dark:text-slate-100'
                              : 'text-slate-700 dark:text-slate-200'
                          } ${
                            cell.muted
                              ? 'bg-slate-200/70 dark:bg-slate-700/45'
                              : 'bg-white/75 dark:bg-[#1b1e24]'
                          }`}
                        >
                          {renderInlineFormatting(cell.text, `c-${idx}-${rIdx}-${cIdx}`)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }

        if (block.type === 'note') {
          return (
            <div
              key={idx}
              className="rounded-lg border border-slate-400/80 bg-white/80 px-3 py-2 text-xs leading-relaxed text-slate-700 sm:text-[13px] dark:border-slate-500/70 dark:bg-[#1b1e24] dark:text-slate-200"
            >
              {block.title && (
                <span className="mr-1.5 font-bold text-slate-900 dark:text-slate-100">
                  {block.title}
                </span>
              )}
              <span className="whitespace-pre-line">
                {renderInlineFormatting(block.text, `n-${idx}`)}
              </span>
            </div>
          );
        }

        if (block.type === 'pre') {
          return (
            <div
              key={idx}
              className="overflow-x-auto rounded-lg border border-slate-300/70 bg-white/75 px-3 py-2 font-mono text-xs leading-relaxed text-slate-800 whitespace-pre sm:text-[13px] dark:border-slate-600/60 dark:bg-[#1b1e24] dark:text-slate-100"
            >
              {renderInlineFormatting(block.text, `p-${idx}`)}
            </div>
          );
        }

        if (block.type === 'diagram') {
          return <BookDiagram key={idx} id={block.id} />;
        }

        return null;
      })}
    </div>
  );
};
