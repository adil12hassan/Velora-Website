import { Stat, section } from '../components/topic';
import { PageTitle, Reveal, SectionHead } from '../components/ui';

export function Performance() {
  return (
    <>
      <PageTitle title="Velora performance - measured, not claimed" />
      <section className={section} aria-labelledby="performance-title">
        <SectionHead
          eyebrow="Performance"
          lede={<>These are the numbers from Velora's own 0.2.0 work, and they're the only ones on this site. The heavy panels - editor, terminal, Markdown, browser - all load lazily, so startup doesn't pay for what you never open, and the core does its reading on Tauri's async runtime so the window never freezes while a large project is read.</>}
        >
          <span id="performance-title">Measured,<br /><em>not claimed.</em></span>
        </SectionHead>
        <div className="grid grid-cols-3 gap-[18px] max-[980px]:grid-cols-1">
          <Stat value="31" unit="ms" title="To scan 12,001 files" before="473 ms before" after="31 ms" width="7%" label="Project scan improved from 473 milliseconds to 31 milliseconds">
            The Rust core walks the tree once, bounded and gitignore-aware, and says plainly when a
            project is large enough that the tree is partial.
          </Stat>
          <Stat value="295" unit="ms" title="Worst-case project search" before="799 ms before" after="295 ms" width="37%" label="Worst-case search improved from 799 milliseconds to 295 milliseconds">
            That's the deliberately unkind case. Ordinary searches show their real timing in the card,
            because Velora would rather show you than tell you.
          </Stat>
          <Stat value="−91" unit="%" title="JavaScript at startup" before="4.5 MB before" after="≈420 kB" width="9%" label="Initial JavaScript bundle dropped from 4.5 megabytes to about 420 kilobytes">
            Monaco, the terminal and the previews arrive when you first ask for them. The welcome
            screen stays light because it is.
          </Stat>
        </div>
      </section>


      <section className="mx-auto max-w-page px-6 max-[680px]:px-5 pb-[clamp(90px,11vw,150px)]" aria-labelledby="speed-how">
        <Reveal className="glass-card grid grid-cols-2 gap-x-14 gap-y-8 px-[38px] pt-9 pb-10 max-[820px]:grid-cols-1 max-[680px]:px-6">
          <div>
            <h2 id="speed-how" className="font-display text-[27px] font-[540]">Where the speed comes from</h2>
            <p className="mt-4 text-[15.5px] text-ink-2">
              The Rust core does the reading on Tauri's async runtime, so the window never freezes
              while a large project is read. Scans and searches are bounded and gitignore-aware, and
              Velora says plainly when a project is large enough that the tree is partial rather than
              pretending it saw everything.
            </p>
          </div>
          <div>
            <h2 className="font-display text-[27px] font-[540]">What we won't claim</h2>
            <p className="mt-4 text-[15.5px] text-ink-2">
              There are no startup-time or memory numbers on this page, because nobody has measured
              them properly on Windows yet. When that measurement happens, the number will appear here
              with the machine it came from. Until then, three real numbers beat a page of adjectives.
            </p>
          </div>
        </Reveal>
      </section>
    </>
  );
}
