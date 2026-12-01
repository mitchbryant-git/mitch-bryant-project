import { ModuleBay } from "@/components/homepage/ModuleBay";
import { WhyATN } from "@/components/homepage/WhyATN";
import { ClosingCTA, SiteFooter } from "@/components/homepage/SiteEnding";
import { PrecisionKey, PrecisionPublicHeader, PrecisionQuietLink } from "@/components/PrecisionPublicHeader";
import { HeroConsole } from "@/components/homepage/HeroConsole";
import { HomepageScrollMotion } from "@/components/homepage/HomepageScrollMotion";
import "./HomepageV3.css";

const homepageTitle = "All That’s Next | Life Design for Ages 16–19";
const homepageDescription =
  "School ends. Then what? Your future is more than a job title. Explore who you want to become, decide your ideal life, and start building it.";
const homepageShareTitle = "School ends. Then what?";
const homepageShareImage = "/assets/console/homepage-front-console-four-steps-v2.png";

export const metadata = {
  title: homepageTitle,
  description: homepageDescription,
  verification: {
    other: { "msvalidate.01": "A93A08FECAE7AD48131CA518090D0CF9" },
  },
  openGraph: {
    title: homepageShareTitle,
    description: homepageDescription,
    url: "/",
    siteName: "All That's Next",
    locale: "en_AU",
    type: "website",
    images: [
      {
        url: homepageShareImage,
        width: 1200,
        height: 630,
        alt: "The ATN-01 Life Console with four steps: Pick a focus, Load a module, Make a move, Learn. Go again.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: homepageShareTitle,
    description: homepageDescription,
    images: [homepageShareImage],
  },
};

export default function Home() {
  return (
    <div className="life-console-site">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <PrecisionPublicHeader />

      <div className="atn-home-v3">
      <main id="main-content">
        <section className="front" id="top" aria-labelledby="hero-title">
          <div className="hero-inner wrap">
            <div className="front-copy">
              <p className="kicker hero-kicker">Your life. Your next move.</p>
              <h1 id="hero-title">School ends.<br /><span>Then what?</span></h1>
              <p className="hero-lead">Everyone asks what you want to be.<br className="wide-break" />{" "}Nobody asks how you want to live.</p>
              <p className="hero-support">Start there.<br />Find your direction.<br />Make a move.</p>
              <div className="hero-actions">
                <PrecisionKey hero label="Choose your next move" icon="down" tone="mint" href="#modules" />
                <PrecisionQuietLink href="#why">Why All That&apos;s Next</PrecisionQuietLink>
              </div>
            </div>
            <div className="front-device">
              <HeroConsole className="hero-console" />
              <div className="device-caption"><span className="device-line" aria-hidden="true" /><span>One life. More possibilities.</span><span className="device-line" aria-hidden="true" /></div>
            </div>
          </div>
          <div className="process wrap" aria-label="How the Life Console works">
            {[
              ["blue", "Pick a focus", "Start with a question."],
              ["mint", "Load a module", "Explore the right tool."],
              ["pink", "Make a move", "Put it into practice."],
              ["yellow", "Learn. Go again.", "Keep building your life."],
            ].map(([colour, label, detail]) => (
              <div className="process-step" key={colour} style={{ "--accent": `var(--${colour})` }}>
                <span className="process-mark" aria-hidden="true" /><b>{label}</b><span>{detail}</span>
              </div>
            ))}
          </div>
        </section>

        <ModuleBay />

        <WhyATN />

        <ClosingCTA />
      </main>

      <SiteFooter />
      </div>
      <HomepageScrollMotion />
    </div>
  );
}
