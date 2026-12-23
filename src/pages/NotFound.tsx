import { Link } from 'react-router-dom';
import { PageTitle, Reveal } from '../components/ui';

export function NotFound() {
  return (
    <section className="mx-auto flex min-h-[68vh] max-w-[760px] flex-col items-center justify-center px-6 py-24 text-center">
      <PageTitle title="Nothing floats here - Velora" />
      <Reveal>
        <img src="/assets/velora-logo.svg" alt="" width="64" height="64" className="mx-auto rounded-2xl shadow-float" />
        <p className="eyebrow mt-10">404</p>
        <h1 className="display text-[clamp(40px,6.5vw,68px)] leading-[1.04]">
          Nothing floats<br /><em>here.</em>
        </h1>
        <p className="mx-auto mt-6 max-w-[480px] text-ink-2">
          The canvas is real, but this particular card isn't - the page you're after may have moved,
          or it may be one of those things Velora honestly labels <em>coming</em>.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3.5">
          <Link className="btn btn-primary btn-large" to="/">Back to the studio</Link>
          <Link className="btn btn-ghost btn-large" to="/guide">Read the guide</Link>
        </div>
      </Reveal>
    </section>
  );
}
