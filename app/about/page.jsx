import Image from "next/image";
import { PrecisionKey } from "@/components/PrecisionPublicHeader";
import { PhaseFivePage, publicPageMetadata } from "@/components/PhaseFivePage";
import "./phase-five.css";

export const metadata = publicPageMetadata(
  "about",
  "About All That's Next | Meet Mitch Bryant",
  "Meet Mitch and see how All That's Next helps you design your life, understand the costs and take your next step.",
);

export default function Page() {
  return (
    <PhaseFivePage slug="about" design="about" metadata={metadata}>
  <main id="main" tabIndex={-1}>
    <section className="phase5-hero">
      <div className="wrap">
        <div className="hero-grid">
          <div><p className="eyebrow"><span className="mark"></span>About All That&apos;s Next</p><h1>Choosing accounting wasn&apos;t the mistake.<span>Choosing blind was.</span></h1><p className="lead">I spent years working towards a career without finding out what a normal Tuesday in it would feel like. That&apos;s why I&apos;m building the tools I wish I&apos;d had at 17.</p>
            <div className="hero-actions"><PrecisionKey hero label="Read my story" href="#my-story" tone="mint" icon="right" className="phase5-cta" />
            </div>
          </div>
          <article className="housing intro-housing">
            <span className="shell-face" aria-hidden="true" />
            <div className="cap"><span className="recess"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="7" r="4" /><path d="M4 21v-2a8 8 0 0 1 16 0v2" /></svg></span>Meet the founder<span className="stripes" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
            </div>
            <div className="insert">
              <Image className="founder-portrait" src="/assets/brand/atn-founder-portrait.webp" alt="AI-assisted editorial portrait of Mitch Bryant, founder of All That’s Next" width={1100} height={1375} unoptimized priority />
              <div className="founder-copy"><h2>Hi, I&apos;m Mitch.</h2><p>At 17, everyone kept asking me what I wanted to do. I had no idea.</p><p>I&apos;m building All That&apos;s Next to help you make choices about your future with a clearer picture of the life you actually want.</p><p className="role">Mitch Bryant · Founder, All That&apos;s Next</p>
              </div>
            </div>
          </article>
        </div>
        <div className="hero-meta"><span>Your future is more than a job title.</span><span className="brandbars" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
        </div>
      </div>
    </section>
    <section className="wrap section" id="my-story" tabIndex={-1}>
      <div className="heading">
        <div><p className="eyebrow"><span className="mark" style={{"background": "var(--blue)"}}></span>My story</p><h2>How I got here.</h2>
        </div><p>It took a few years, a wrong turn and a fresh start to realise I was asking the wrong question.</p>
      </div>
      <div className="story-grid">
        <article className="housing" style={{"--face": "var(--blue)"}}>
          <span className="shell-face" aria-hidden="true" />
          <div className="cap whitecap"><span className="recess"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 4h7v16H4zM13 4h7v16h-7z" /></svg></span>The first choice<span className="stripes" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
          </div>
          <div className="insert">
            <div className="stage-num">17
            </div><h3>Stable sounded sensible.</h3><p>I was good at maths. People said accounting was stable. So I studied Commerce, took on the debt and landed a job as a tax accountant.</p>
          </div>
        </article>
        <article className="housing" style={{"--face": "var(--pink)"}}>
          <span className="shell-face" aria-hidden="true" />
          <div className="cap"><span className="recess"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="7" width="18" height="14" rx="2" /><path d="M8 7V3h8v4M3 13h18" /></svg></span>The reality<span className="stripes" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
          </div>
          <div className="insert">
            <div className="stage-num">3 years
            </div><h3>I hated it.</h3><p>I dreaded every Monday. I watched the clock all day. I felt stuck in a life I&apos;d never actually chosen.</p>
          </div>
        </article>
        <article className="housing" style={{"--face": "var(--mint)"}}>
          <span className="shell-face" aria-hidden="true" />
          <div className="cap"><span className="recess"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 4v16M5 9c9 0 13-3 13-6M5 15c9 0 13 3 13 6" /></svg></span>A different direction<span className="stripes" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
          </div>
          <div className="insert">
            <div className="stage-num">A fresh start
            </div><h3>Back to the bottom.</h3><p>I quit accounting and started again in sales. Today I sell software to some of the biggest companies in the world, and I love it.</p>
          </div>
        </article>
      </div>
      <article className="housing comparison">
        <span className="shell-face" aria-hidden="true" />
        <div className="cap"><span className="recess"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 4v16M5 9c9 0 13-3 13-6M5 15c9 0 13 3 13 6" /></svg></span>Same guy. Different Tuesday.<span className="stripes" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
        </div>
        <div className="insert">
          <div className="compare-grid">
            <div className="compare-col"><p className="eyebrow"><span className="mark" style={{"background": "var(--pink)"}}></span>Then · Accounting</p><h3>Watching the clock.</h3><p>Working towards a life I hadn&apos;t actually chosen.</p>
            </div>
            <div className="compare-col"><p className="eyebrow"><span className="mark"></span>Now · Sales</p><h3>Work I love.</h3><p>A different direction. A better fit for me.</p>
            </div>
          </div>
          <div className="reflection"><strong>Here&apos;s what gets me.</strong>I spent years working towards that first job and not one minute finding out what a normal Tuesday in it would feel like. If I had, I&apos;d have known it wasn&apos;t for me.
          </div>
        </div>
      </article>
    </section>
    <section className="wrap section insight"><h2>You don&apos;t need certainty.<span>You need evidence.</span></h2>
      <div><p>Being unsure at 17 isn&apos;t the problem. Committing to something without exploring what it really involves can be.</p><p>Picture the days you want. Put real numbers behind them. Test-drive a direction before you sign up for it. Use what you learn to make your next choice.</p>
      </div>
    </section>
    <section className="wrap section" id="vision">
      <article className="housing vision">
        <span className="shell-face" aria-hidden="true" />
        <div className="cap"><span className="recess"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12h16m-7-7 7 7-7 7" /></svg></span>What we&apos;re building<span className="stripes" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
        </div>
        <div className="insert">
          <div><p className="eyebrow"><span className="mark"></span>All That&apos;s Next</p><h2>More possibilities.<br />Better decisions.<br /><span>Real opportunities.</span></h2><p>We&apos;re building a place to help you deliberately create the life you want, starting with the choices you face after school and evolving with you as life changes.</p>
          </div>
          <div className="vision-right">
            <div className="vision-point" style={{"--accent": "var(--blue)"}}><span className="mark"></span>
              <div><strong>Tools that connect</strong><p>Explore your direction, understand the costs and make a move.</p>
              </div>
            </div>
            <div className="vision-point" style={{"--accent": "var(--mint)"}}><span className="mark"></span>
              <div><strong>More doors to open</strong><p>Our longer-term ambition is to help you discover opportunities and prepare for them.</p>
              </div>
            </div>
            <div className="vision-point" style={{"--accent": "var(--yellow)"}}><span className="mark"></span>
              <div><strong>Experiences that move you forward</strong><p>We&apos;re working towards meaningful access to development opportunities, not just more advice.</p>
              </div>
            </div><small>Our tools are the starting point. New opportunity and membership capabilities are part of our longer-term vision, not available today.</small>
          </div>
        </div>
      </article>
    </section>
    <section className="wrap section" id="commitments">
      <article className="housing promise">
        <span className="shell-face" aria-hidden="true" />
        <div className="cap whitecap"><span className="recess"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21 4 13C-1 7 6 1 12 7c6-6 13 0 8 6Z" /></svg></span>What you can expect from us<span className="stripes" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
        </div>
        <div className="insert">
          <div className="heading"><h2>Your interests come first.</h2><p>We&apos;re here to help you make your own decisions, not make them for you.</p>
          </div>
          <div className="principles">
            <div className="principle" style={{"--accent": "var(--mint)"}}><span className="recess"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m4 12 5 5L20 6" /></svg></span>
              <div><h3>No paid influence.</h3><p>Commercial partners cannot buy preferential ranking or influence personalised recommendations. Any paid partnerships should be clear.</p>
              </div>
            </div>
            <div className="principle" style={{"--accent": "var(--yellow)"}}><span className="recess"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m4 12 5 5L20 6" /></svg></span>
              <div><h3>Evidence over certainty.</h3><p>Our tools help you explore possibilities, not predict your exact future. We aim to make the assumptions and sources clear.</p>
              </div>
            </div>
            <div className="principle" style={{"--accent": "var(--pink)"}}><span className="recess"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m4 12 5 5L20 6" /></svg></span>
              <div><h3>Progress in real life.</h3><p>Success isn&apos;t how long you spend here. It&apos;s how much better equipped you are to live the life you want outside it.</p>
              </div>
            </div>
            <div className="principle" style={{"--accent": "#e8d8d0"}}><span className="recess"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m4 12 5 5L20 6" /></svg></span>
              <div><h3>You own the decision.</h3><p>Your direction can change. We want you to explore, compare and choose what fits you, not follow someone else&apos;s plan.</p>
              </div>
            </div>
          </div><p className="note">Something unclear or incorrect? <a href="mailto:hello@mitchbryant.com">Email Mitch.</a></p>
        </div>
      </article>
    </section>
    <section className="closing">
      <div className="wrap closing-inner">
        <div><h2>You don&apos;t need your whole life figured out.<br /><span>Just somewhere to start.</span></h2><p>Find one useful thing to try today.</p>
        </div>
        <div className="hero-actions"><PrecisionKey hero label="Explore the tools" href="/#modules" tone="mint" icon="right" className="phase5-cta" /><a className="quiet" href="/life-after-school">Not sure where to start? <span className="arrow">↗</span></a>
        </div>
      </div>
    </section>
  </main>
    </PhaseFivePage>
  );
}
