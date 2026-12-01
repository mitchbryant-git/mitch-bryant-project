import { ATN_LOGO } from '@/config/brand';
import Image from "next/image";
import Link from "next/link";
import { BrandBars } from "./HomeV3Details";
import { PrecisionKey } from "@/components/PrecisionPublicHeader";

export function ClosingCTA() {
  return (
    <section className="closing" aria-labelledby="closing-heading">
      <div className="wrap closing-inner">
        <div><BrandBars /><h2 id="closing-heading">You don&apos;t need your<br />whole life figured out.</h2><p>Just somewhere to start.</p></div>
        <PrecisionKey hero href="#modules" label="Choose your next move" icon="up" />
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="home-v3-footer">
      <div className="wrap footer-inner">
        <div className="footer-brand"><Link href="/" aria-label="All That's Next home"><Image src={ATN_LOGO} unoptimized alt="All That's Next" width={1651} height={324} sizes="235px" /></Link><p>More possibilities. Better decisions.<br />Real opportunities.</p></div>
        <nav aria-label="Explore"><h2>Explore</h2><a href="/about">About</a><a href="/life-after-school">Life after school</a></nav>
        <nav aria-label="Tools"><h2>Tools</h2><a href="/big-game-playbook">Big Game Playbook</a><a href="/tuesday-type">Tuesday Type</a><a href="/your-number">Your Number</a><a href="/hecs-debt-calculator">HECS Debt Calculator</a><a href="/growth-lab">Growth Lab</a></nav>
        <nav aria-label="Keep in touch"><h2>Keep in touch</h2><a href="https://www.tiktok.com/@itsmitchbryant">TikTok</a><a href="https://www.instagram.com/itsmitchbryant">Instagram</a><a href="mailto:hello@mitchbryant.com">Email Mitch</a></nav>
      </div>
      <div className="wrap footer-base"><small>&copy; {new Date().getFullYear()} All That&apos;s Next</small><BrandBars /></div>
    </footer>
  );
}
