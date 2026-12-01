"use client";

import { AnimatedCartridge } from "./AnimatedCartridge";
import { Trophy } from "lucide-react";
import { PrecisionKey } from "@/components/PrecisionPublicHeader";
import { RecessedMarks } from "./HomeV3Details";

const CARTRIDGE = {
  src: "/assets/cartridges/big-game-playbook-cartridge-atn-cutout-v1.webp",
  motion: "/assets/cartridges/motion/big-game-playbook-label-motion-v1.json",
  width: 772,
  height: 1121,
};

export function BigGamePlaybookSection({ onOpen }) {
  const open = (event) => {
    if (!onOpen || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    onOpen(event);
  };
  return (
    <article className="flagship housing" style={{ "--accent": "var(--yellow)" }} aria-labelledby="bgp-product-title" data-bgp-review-section>
      <div className="shell-face" aria-hidden="true" />
      <header className="flagship-cap">
        <span className="housing-icon"><Trophy aria-hidden="true" /></span><span>Big Game Playbook</span>
        <span className="flagship-status"><i aria-hidden="true" /> Private preview</span><RecessedMarks />
      </header>
      <div className="flagship-body">
        <div className="flagship-copy">
          <h2 id="bgp-product-title"><span className="bgp-question-line">No idea what you want</span>{" "}<span className="bgp-question-line">to do with your life?</span><br /><span>This is for you.</span></h2>
          <h3 className="flagship-descriptor">The life you want.<br />A plan to build it.</h3>
          <p>Pick the life you&rsquo;d love. Work out what it could cost. Find work you&rsquo;d enjoy that could pay for it, and build your plan to get there.</p>
          <div className="flagship-action">
            <PrecisionKey hero className="product-key" href="/big-game-playbook" label="See how it works" icon="right" aria-haspopup="dialog" aria-controls="loaded-module" onClick={open} />
            <small>Access is for invited ATN accounts.</small>
          </div>
        </div>
        <a className="bgp-art" href="/big-game-playbook" aria-label="Preview Big Game Playbook" aria-haspopup="dialog" aria-controls="loaded-module" onClick={open}>
          <AnimatedCartridge className="flagship-cartridge" src={CARTRIDGE.src} motion={CARTRIDGE.motion} width={CARTRIDGE.width} height={CARTRIDGE.height} alt="The Big Game Playbook cartridge" />
        </a>
      </div>
    </article>
  );
}
