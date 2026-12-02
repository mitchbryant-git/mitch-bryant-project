import Image from "next/image";
import Link from "next/link";
import { PrecisionPublicHeader } from "./PrecisionPublicHeader";
import "./PhaseFivePage.css";

const origin = "https://allthatsnext.com";
const shareImage = `${origin}/assets/console/atn-empty-three-quarter-social-atn-lettering-v3.png`;
const logo = "/assets/brand/atn-phase1-approved-lockup.png";
const footer = [
  ["Tools", "/#modules"], ["About", "/about"], ["Life after school", "/life-after-school"],
  ["TikTok", "https://www.tiktok.com/@itsmitchbryant"], ["Instagram", "https://www.instagram.com/itsmitchbryant/"],
  ["Email", "mailto:hello@mitchbryant.com"],
];

export function publicPageMetadata(slug, title, description) {
  return {
    title, description, alternates: { canonical: `/${slug}` },
    openGraph: {
      title, description, url: `/${slug}`, siteName: "All That's Next", locale: "en_AU", type: "website",
      images: [{ url: shareImage, width: 1280, height: 653, alt: "The All That's Next ATN-01 Life Console" }],
    },
    twitter: { title, description, card: "summary_large_image", images: [shareImage] },
  };
}

export function PhaseFivePage({ slug, design, metadata, children }) {
  const url = `${origin}/${slug}`;
  const schema = {
    "@context": "https://schema.org", "@type": slug === "about" ? "AboutPage" : "WebPage",
    "@id": `${url}#webpage`, url, name: metadata.title, description: metadata.description,
    isPartOf: { "@id": `${origin}/#website` }, publisher: { "@id": `${origin}/#organization` },
  };
  return (
    <div className={`phase-five phase-five--${design}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="phase-five-masthead">
        <PrecisionPublicHeader variant="article" currentPage={slug} />
      </div>
      {children}
      <footer className="phase-five-footer">
        <div className="phase-five-footer-inner">
          <Link href="/" aria-label="All That's Next homepage">
            <Image src={logo} width={650} height={113} alt="All That's Next" loading="eager" unoptimized />
          </Link>
          <nav aria-label="Footer navigation">
            {footer.map(([label, href]) => (
              <a key={href} href={href === `/${slug}` ? "#main" : href} aria-current={href === `/${slug}` ? "page" : undefined}>{label}</a>
            ))}
          </nav>
          <small>All That&apos;s Next</small>
        </div>
      </footer>
    </div>
  );
}
