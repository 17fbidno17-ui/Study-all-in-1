import React from 'react';

interface MathTextProps {
  text: string;
  className?: string;
}

const SYMBOL_MAP: Record<string, string> = {
  times: '×',
  div: '÷',
  cdot: '·',
  neq: '≠',
  ne: '≠',
  leq: '≤',
  le: '≤',
  geq: '≥',
  ge: '≥',
  Rightarrow: '⇒',
  implies: '⇒',
  Leftrightarrow: '⇔',
  leftrightarrow: '↔',
  rightarrow: '→',
  to: '→',
  therefore: '∴',
  because: '∵',
  pm: '±',
  circ: '°',
  infty: '∞',
  approx: '≈',
  equiv: '≡',
  dots: '…',
  ldots: '…',
  cdots: '⋯',
  quad: '  ',
  qquad: '    ',
};

function readBraced(src: string, pos: number): { content: string; nextPos: number } {
  if (src[pos] !== '{') {
    return { content: src[pos] ?? '', nextPos: pos + 1 };
  }
  let depth = 0;
  let i = pos;
  while (i < src.length) {
    if (src[i] === '{') depth++;
    else if (src[i] === '}') {
      depth--;
      if (depth === 0) {
        return { content: src.slice(pos + 1, i), nextPos: i + 1 };
      }
    }
    i++;
  }
  return { content: src.slice(pos + 1), nextPos: src.length };
}

function readBracketed(src: string, pos: number): { content: string; nextPos: number } | null {
  if (src[pos] !== '[') return null;
  let depth = 0;
  let i = pos;
  while (i < src.length) {
    if (src[i] === '[') depth++;
    else if (src[i] === ']') {
      depth--;
      if (depth === 0) {
        return { content: src.slice(pos + 1, i), nextPos: i + 1 };
      }
    }
    i++;
  }
  return null;
}

function renderLatexNodes(expr: string, keyPrefix: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  let i = 0;
  let buf = '';
  let k = 0;

  const flushBuf = () => {
    if (buf) {
      nodes.push(<React.Fragment key={`${keyPrefix}-t-${k++}`}>{buf}</React.Fragment>);
      buf = '';
    }
  };

  while (i < expr.length) {
    const ch = expr[i];

    if (ch === '\\') {
      let j = i + 1;
      while (j < expr.length && /[a-zA-Z]/.test(expr[j])) j++;
      const cmd = expr.slice(i + 1, j);

      if (cmd === 'frac') {
        flushBuf();
        while (j < expr.length && expr[j] === ' ') j++;
        const num = readBraced(expr, j);
        let j2 = num.nextPos;
        while (j2 < expr.length && expr[j2] === ' ') j2++;
        const den = readBraced(expr, j2);
        nodes.push(
          <span
            key={`${keyPrefix}-f-${k++}`}
            className="mx-0.5 inline-flex flex-col items-center align-middle leading-[1.15] text-[0.9em]"
          >
            <span className="border-b border-current px-1 pb-[1px]">
              {renderLatexNodes(num.content, `${keyPrefix}-fn-${k}`)}
            </span>
            <span className="px-1 pt-[1px]">
              {renderLatexNodes(den.content, `${keyPrefix}-fd-${k}`)}
            </span>
          </span>
        );
        i = den.nextPos;
        continue;
      }

      if (cmd === 'sqrt') {
        flushBuf();
        while (j < expr.length && expr[j] === ' ') j++;
        const optIdx = readBracketed(expr, j);
        const bodyPos = optIdx ? optIdx.nextPos : j;
        const body = readBraced(expr, bodyPos);
        nodes.push(
          <span
            key={`${keyPrefix}-sq-${k++}`}
            className="inline-flex items-baseline align-baseline"
          >
            {optIdx && (
              <sup className="-mr-0.5 text-[0.65em] font-semibold leading-none">
                {renderLatexNodes(optIdx.content, `${keyPrefix}-sqi-${k}`)}
              </sup>
            )}
            <span className="select-none">√</span>
            <span className="border-t border-current px-0.5 pt-[1px]">
              {renderLatexNodes(body.content, `${keyPrefix}-sqb-${k}`)}
            </span>
          </span>
        );
        i = body.nextPos;
        continue;
      }

      if (cmd === 'underbrace') {
        flushBuf();
        while (j < expr.length && expr[j] === ' ') j++;
        const body = readBraced(expr, j);
        let j2 = body.nextPos;
        while (j2 < expr.length && expr[j2] === ' ') j2++;
        let note: { content: string; nextPos: number } | null = null;
        if (expr[j2] === '_') {
          note = readBraced(expr, j2 + 1);
          j2 = note.nextPos;
        }
        nodes.push(
          <span key={`${keyPrefix}-ub-${k++}`} className="inline-flex items-baseline gap-1">
            <span>{renderLatexNodes(body.content, `${keyPrefix}-ubc-${k}`)}</span>
            {note && (
              <span className="text-[0.8em] opacity-80">
                ({renderLatexNodes(note.content, `${keyPrefix}-ubn-${k}`)})
              </span>
            )}
          </span>
        );
        i = j2;
        continue;
      }

      if (cmd === 'text' || cmd === 'mathrm') {
        flushBuf();
        while (j < expr.length && expr[j] === ' ') j++;
        const body = readBraced(expr, j);
        nodes.push(
          <span key={`${keyPrefix}-txt-${k++}`} className="font-sans font-normal">
            {body.content}
          </span>
        );
        i = body.nextPos;
        continue;
      }

      if (cmd === 'pmod') {
        flushBuf();
        while (j < expr.length && expr[j] === ' ') j++;
        const body = readBraced(expr, j);
        nodes.push(
          <span key={`${keyPrefix}-mod-${k++}`} className="ml-1 font-normal">
            (mod {renderLatexNodes(body.content, `${keyPrefix}-modc-${k}`)})
          </span>
        );
        i = body.nextPos;
        continue;
      }

      if (cmd === 'left' || cmd === 'right') {
        i = j;
        continue;
      }

      if (SYMBOL_MAP[cmd]) {
        buf += SYMBOL_MAP[cmd];
        i = j;
        if (expr[i] === ' ') i++;
        continue;
      }

      buf += cmd;
      i = j;
      continue;
    }

    if (ch === '^') {
      flushBuf();
      const sup = readBraced(expr, i + 1);
      nodes.push(
        <sup
          key={`${keyPrefix}-sup-${k++}`}
          className="ml-[0.5px] text-[0.74em] leading-none font-medium"
        >
          {renderLatexNodes(sup.content, `${keyPrefix}-supc-${k}`)}
        </sup>
      );
      i = sup.nextPos;
      continue;
    }

    if (ch === '_') {
      flushBuf();
      const sub = readBraced(expr, i + 1);
      nodes.push(
        <sub
          key={`${keyPrefix}-sub-${k++}`}
          className="ml-[0.5px] text-[0.74em] leading-none font-medium"
        >
          {renderLatexNodes(sub.content, `${keyPrefix}-subc-${k}`)}
        </sub>
      );
      i = sub.nextPos;
      continue;
    }

    if (ch === '{') {
      flushBuf();
      const grp = readBraced(expr, i);
      nodes.push(
        <React.Fragment key={`${keyPrefix}-g-${k++}`}>
          {renderLatexNodes(grp.content, `${keyPrefix}-gc-${k}`)}
        </React.Fragment>
      );
      i = grp.nextPos;
      continue;
    }

    buf += ch;
    i++;
  }

  flushBuf();
  return nodes;
}

function renderUnderlineText(segment: string, keyPrefix: string): React.ReactNode {
  if (!segment.includes('<u>') && !segment.includes('`') && !segment.includes('**')) {
    return segment;
  }
  const tokens = segment.split(/(<u>[^<]+<\/u>|\*\*[^*]+\*\*|`[^`]+`)/g);
  return tokens.map((tok, idx) => {
    if (tok.startsWith('<u>') && tok.endsWith('</u>')) {
      return (
        <span key={`${keyPrefix}-u-${idx}`} className="underline decoration-2 underline-offset-4">
          {tok.slice(3, -4)}
        </span>
      );
    }
    if (tok.startsWith('**') && tok.endsWith('**') && tok.length > 4) {
      return (
        <strong key={`${keyPrefix}-b-${idx}`} className="font-bold text-slate-900 dark:text-slate-100">
          {renderUnderlineText(tok.slice(2, -2), `${keyPrefix}-bi-${idx}`)}
        </strong>
      );
    }
    if (tok.startsWith('`') && tok.endsWith('`') && tok.length > 2) {
      return (
        <span
          key={`${keyPrefix}-c-${idx}`}
          className="font-semibold text-[#0077CC] dark:text-[#38BDF8]"
        >
          {renderUnderlineText(tok.slice(1, -1), `${keyPrefix}-ci-${idx}`)}
        </span>
      );
    }
    return <React.Fragment key={`${keyPrefix}-s-${idx}`}>{tok}</React.Fragment>;
  });
}

export const MathText: React.FC<MathTextProps> = ({ text, className }) => {
  if (!text.includes('$')) {
    const rendered = renderUnderlineText(text, 'plain');
    return className ? <span className={className}>{rendered}</span> : <>{rendered}</>;
  }

  const parts: React.ReactNode[] = [];
  let i = 0;
  let seg = 0;

  while (i < text.length) {
    const start = text.indexOf('$', i);
    if (start === -1) {
      parts.push(
        <React.Fragment key={`p-${seg++}`}>
          {renderUnderlineText(text.slice(i), `pu-${seg}`)}
        </React.Fragment>
      );
      break;
    }
    if (start > i) {
      parts.push(
        <React.Fragment key={`p-${seg++}`}>
          {renderUnderlineText(text.slice(i, start), `pu-${seg}`)}
        </React.Fragment>
      );
    }
    const end = text.indexOf('$', start + 1);
    if (end === -1) {
      parts.push(
        <React.Fragment key={`p-${seg++}`}>
          {renderUnderlineText(text.slice(start), `pu-${seg}`)}
        </React.Fragment>
      );
      break;
    }
    const mathBody = text.slice(start + 1, end);
    parts.push(
      <span
        key={`m-${seg++}`}
        className="inline font-medium tracking-[0.01em]"
      >
        {renderLatexNodes(mathBody, `m-${seg}`)}
      </span>
    );
    i = end + 1;
  }

  return className ? <span className={className}>{parts}</span> : <>{parts}</>;
};
