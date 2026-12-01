import { Eye, TrendingUp, Calculator, ArrowUpRight, ArrowRight } from "lucide-react";
import { RecessedMarks } from "./HomeV3Details";

const steps = [
  { colour: "blue", title: "Picture it.", detail: "What would a great ordinary Tuesday look like for you?", action: "Explore Tuesday Type", href: "/tuesday-type", module: "tuesday-type", Icon: Eye },
  { colour: "purple", title: "Price it.", detail: "What would that life cost, and what could support it?", action: "Explore Your Number", href: "/your-number", module: "dream-life", Icon: Calculator },
  { colour: "orange", title: "Test it.", detail: "Try a direction in real life. Use what you learn to choose your next move.", action: "Explore the tools", href: "#modules", Icon: TrendingUp },
];

export function WhyATN() {
  return (
    <>
      <section className="home-v3-method-section" id="method" aria-labelledby="method-heading" data-scroll-approach>
        <div className="wrap method-inner">
          <header className="home-v3-section-intro">
            <div><p className="kicker"><i aria-hidden="true" /> The method</p><h2 id="method-heading">Start with the life.<br />Work backwards.</h2></div>
            <p>Your future is more than a job title. You&apos;re choosing how you&apos;ll spend your days, what matters to you and who you want to become.</p>
          </header>
          <div className="method-track">
            {steps.map(({colour, title, detail, action, href, module, Icon}) => (
              <article className="method-unit" key={title} style={{ "--accent": "var(--" + colour + ")" }}>
                <div className="method-unit-top"><span className="housing-icon"><Icon aria-hidden="true" /></span><RecessedMarks /></div>
                <h3>{title}</h3><p>{detail}</p>
                <a href={href} data-home-preview={module} aria-haspopup={module ? "dialog" : undefined}>{action} <ArrowRight aria-hidden="true" /></a>
              </article>
            ))}
          </div>
          <p className="method-note">Different tools. One direction: the life you want to build.</p>
        </div>
      </section>
      <section className="why-section wrap" id="why" aria-labelledby="why-heading">
        <div className="why-heading">
          <p className="kicker"><i aria-hidden="true" /> Why ATN?</p>
          <h2 id="why-heading">All that&apos;s<br />next<span>.</span></h2>
          <p>&ldquo;All that&apos;s next&rdquo; means <strong>everything still ahead:</strong> the choices you&apos;ll make, the experiences you&apos;ll have, the person you&apos;ll become and the life you&apos;ll build.</p>
        </div>
        <div className="founder" id="founder">
          <span className="founder-mark" aria-hidden="true">&ldquo;</span>
          <div><p>I built this because I chose a career before asking what the life would feel like. These are the tools I wish I&apos;d had at 17.</p>
          <span className="byline">Mitch Bryant · Founder</span><a className="hero-story" href="/about">My story <ArrowUpRight aria-hidden="true" size={16} /></a></div>
        </div>
      </section>
    </>
  );
}
