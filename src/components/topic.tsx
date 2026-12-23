import type { ReactNode } from 'react';
import { Reveal } from './ui';

/* Pieces the topic pages share, moved here when Home stopped carrying
   the whole site in one scroll. */

export const section = 'mx-auto max-w-page px-6 max-[680px]:px-5 pt-[clamp(64px,9vw,110px)] pb-[clamp(90px,11vw,150px)]';
export const cardTitle = 'font-display text-2xl font-[540] tracking-[-0.01em]';
export const cardBody = 'text-[15.5px] text-ink-2';

export function Piece({ visual, title, children, className = '' }: { visual: ReactNode; title: string; children: ReactNode; className?: string }) {
  return (
    <Reveal as="article" className={`glass-card px-8 pt-[30px] pb-[34px] max-[680px]:px-6 max-[680px]:pt-7 max-[680px]:pb-8 ${className}`}>
      <div aria-hidden="true" className="mb-[26px]">{visual}</div>
      <h3 className={`${cardTitle} mb-2.5`}>{title}</h3>
      <p className={cardBody}>{children}</p>
    </Reveal>
  );
}

export function Feature({ tag, title, children, note }: { tag: ReactNode; title: string; children: ReactNode; note?: ReactNode }) {
  return (
    <Reveal as="article" className="glass-card px-[38px] pt-9 pb-10 max-[680px]:px-6 max-[680px]:pt-7 max-[680px]:pb-8">
      {tag}
      <h3 className="mt-3.5 mb-3 font-display text-[27px] font-[540] tracking-[-0.01em]">{title}</h3>
      <p className={cardBody}>{children}</p>
      {note ? <p className="mt-4 text-[14.5px] text-ink-3">{note}</p> : null}
    </Reveal>
  );
}

export const keys = (items: string[]) => (
  <p className="flex gap-[5px] [&_kbd]:px-2.5 [&_kbd]:pt-[3px] [&_kbd]:pb-1 [&_kbd]:text-[12.5px] [&_kbd]:text-ink">
    {items.map((k) => <kbd key={k}>{k}</kbd>)}
  </p>
);
export const tag = (text: string) => (
  <p className="text-[11px] font-[650] tracking-[0.18em] text-amber uppercase">{text}</p>
);

export const COMING: [string, string][] = [
  ['Code extensions', "declarative extensions ship today; code will run in a separate process behind Velora's own small, versioned API"],
  ['Language servers', 'real diagnostics and go-to-definition - Problems in 0.3.5 is open-file markers plus Check project, not a language server'],
  ['Proper C++ configuration', 'include paths, build tasks, a debugger'],
  ['Split editing', 'two sheets on the canvas'],
  ['File watching', 'the tree refreshes itself'],
  ['Pull requests and issues', 'inside Velora, built on GitHub sign-in'],
];

export function Stat({ value, unit, title, before, after, width, label, children }: {
  value: string; unit: string; title: string; before: string; after: string;
  width: string; label: string; children: ReactNode;
}) {
  return (
    <Reveal as="article" className="glass-card px-9 pt-[38px] pb-10 max-[980px]:max-w-[560px]">
      <p className="stat-value text-[clamp(64px,6vw,88px)]">{value}<span className="ml-1 text-[0.38em] italic">{unit}</span></p>
      <h3 className="mt-[18px] mb-[22px] text-base font-[620]">{title}</h3>
      <div className="grid gap-2" role="img" aria-label={label}>
        <span className="relative block h-[26px] w-full rounded-full bg-white/[0.09]">
          <small className="absolute inset-0 flex items-center px-3.5 font-mono text-[11.5px] whitespace-nowrap text-ink-3">{before}</small>
        </span>
        <span className="relative block h-[26px] min-w-16 rounded-full bg-gradient-to-r from-accent-deep to-[#a893ff] shadow-[0_6px_20px_-6px_rgba(124,108,240,0.7)]" style={{ width }}>
          <small className="absolute inset-0 flex items-center px-3.5 font-mono text-[11.5px] font-semibold whitespace-nowrap text-accent-ink">{after}</small>
        </span>
      </div>
      <p className="mt-[22px] text-[15px] text-ink-2">{children}</p>
    </Reveal>
  );
}

