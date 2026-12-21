import React, { useMemo } from 'react';
import type { WritingErrorItem } from '../types/writing';

interface WritingMarkedScriptProps {
  text: string;
  errors: WritingErrorItem[];
  showCorrections: boolean;
}

type ScriptSegment =
  | { kind: 'text'; value: string }
  | { kind: 'error'; value: string; error: WritingErrorItem };

export const WritingMarkedScript: React.FC<WritingMarkedScriptProps> = ({
  text,
  errors,
  showCorrections,
}) => {
  const segments = useMemo<ScriptSegment[]>(() => {
    const located = errors
      .filter((e) => e.start >= 0 && e.end > e.start && e.end <= text.length)
      .sort((a, b) => a.start - b.start);

    const out: ScriptSegment[] = [];
    let pos = 0;

    for (const err of located) {
      if (err.start < pos) continue;
      if (err.start > pos) {
        out.push({ kind: 'text', value: text.slice(pos, err.start) });
      }
      out.push({
        kind: 'error',
        value: text.slice(err.start, err.end),
        error: err,
      });
      pos = err.end;
    }

    if (pos < text.length) {
      out.push({ kind: 'text', value: text.slice(pos) });
    }

    return out;
  }, [text, errors]);

  return (
    <div
      className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5 sm:p-6 font-serif-passage text-[16.5px] leading-[1.95] text-slate-900 dark:text-slate-100 whitespace-pre-wrap break-words shadow-xs"
      data-testid="writing-marked-script"
    >
      {segments.map((seg, idx) => {
        if (seg.kind === 'text') {
          return <React.Fragment key={idx}>{seg.value}</React.Fragment>;
        }
        return (
          <React.Fragment key={idx}>
            <span
              title={seg.error.note || undefined}
              className={
                showCorrections
                  ? 'rounded px-0.5 bg-red-100/80 dark:bg-red-900/45 text-slate-900 dark:text-red-50 underline decoration-wavy decoration-red-600 dark:decoration-red-400 decoration-[1.5px] underline-offset-[5px] [text-decoration-skip-ink:none]'
                  : undefined
              }
            >
              {seg.value}
            </span>
            {showCorrections && seg.error.correction && (
              <span className="inline-block align-baseline mx-1 px-2 py-0.5 rounded-md bg-blue-100 dark:bg-blue-900/60 text-blue-800 dark:text-blue-200 font-sans text-[13px] font-semibold leading-tight whitespace-normal">
                {seg.error.correction}
              </span>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};
