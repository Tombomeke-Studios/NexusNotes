import { motion } from "framer-motion";
import { ACCENTS, type AccentId } from "../../lib/appearance";
import { spring } from "../../lib/motion-tokens";

/** A row of colour swatches (#618); a ring glides to the chosen one. */
export function AccentPicker({ value, onChange }: { value: AccentId; onChange: (accent: AccentId) => void }) {
  const move = (e: React.KeyboardEvent, index: number) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (index + step + ACCENTS.length) % ACCENTS.length;
    onChange(ACCENTS[next].id);
    (e.currentTarget.parentElement?.children[next] as HTMLElement | undefined)?.focus();
  };
  return (
    <div className="accent-picker" role="radiogroup" aria-label="Accent colour">
      {ACCENTS.map((a, i) => {
        const on = a.id === value;
        return (
          <button
            key={a.id}
            role="radio"
            aria-checked={on}
            aria-label={a.label}
            title={a.label}
            tabIndex={on ? 0 : -1}
            className="accent-swatch"
            style={{ "--swatch": a.color } as React.CSSProperties}
            onClick={() => onChange(a.id)}
            onKeyDown={(e) => move(e, i)}
          >
            {on && <motion.span layoutId="accent-ring" className="accent-swatch-ring" transition={spring.snappy} />}
            <span className="accent-swatch-dot">
              {on && (
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none" className="accent-swatch-check">
                  <path d="M2 5.3l2.1 2.1L8 3.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}
