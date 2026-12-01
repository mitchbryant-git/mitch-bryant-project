"use client";

import Image from "next/image";
import { BigGameInsertion } from "./BigGameInsertion";
import { TuesdayTypeInsertion } from "./TuesdayTypeInsertion";
import { YourNumberInsertion } from "./YourNumberInsertion";
import { HecsInsertion } from "./HecsInsertion";
import { GrowthLabInsertion } from "./GrowthLabInsertion";
import { useCallback, useEffect, useRef, useState } from "react";
import { modules } from "@/config/modules";
import { moduleMotion } from "@/config/module-motion";
import { moduleFraming } from "@/config/module-framing";
import { useModuleInsertion } from "./useModuleInsertion";
import { useCartridgeSound } from "./useCartridgeSound";
import { BigGamePlaybookSection } from "./BigGamePlaybookSection";
import { AnimatedCartridge } from "./AnimatedCartridge";
import { ArrowLeft } from "lucide-react";
import { PrecisionKey } from "@/components/PrecisionPublicHeader";
import { RecessedMarks } from "./HomeV3Details";
import styles from "./ModuleBay.module.css";

const presentation = [
  { id: "tuesday-type", colour: "blue", question: ["What kind of life", "feels like me?"], description: ["Picture your ideal days. Discover your natural edge", "and find a direction to test."], action: "Find my direction", open: "Open Tuesday Type", width: 1208, height: 1302 },
  { id: "dream-life", colour: "purple", question: ["What could", "my life cost?"], description: ["Build the life you want. See what it could cost", "and the income that could support it."], action: "Work out my number", open: "Open Your Number", width: 1208, height: 1302 },
  { id: "help", colour: "mint", question: ["When could", "my debt be gone?"], description: ["See how income and life changes could shift", "your HECS repayment date."], action: "Explore my repayments", open: "Open HECS Debt Calculator", width: 1187, height: 1280 },
  { id: "growth-lab", colour: "orange", question: ["How do I turn a plan", "into progress?"], description: ["Choose one useful move today.", "Build evidence that you’re moving forward."], action: "Invited? Open your lab", open: "Sign in to Growth Lab", width: 1208, height: 1302 },
  { id: "big-game", colour: "yellow", question: ["The life you want.", "A plan to build it."], description: ["Your life. Your choices. Your next move.", "Connect your whole life with a practical plan."], action: "Explore the Playbook", open: "Open Big Game Playbook", width: 1200, height: 900 },
].map((item) => ({ ...modules.find((module) => module.id === item.id), ...item }));

const accessLabel = { "tuesday-type": "Free beta", "dream-life": "Live now", help: "Live now", "growth-lab": "Private beta", "big-game": "Private preview" };

export function ModuleBay() {
  const [selectedId, setSelectedId] = useState(null);
  const dialog = useRef(null);
  const backButton = useRef(null);
  const originButton = useRef(null);
  const opening = useRef(false);
  const pointerOpening = useRef(false);
  const openedAt = useRef(0);
  const art = useRef(null);
  const status = useRef(null);
  const sound = useCartridgeSound();
  const armSound = sound.arm;
  const { start: startInsertion, stop: stopInsertion, fit: fitInsertion } = useModuleInsertion(dialog, art, status, sound.sync, sound.cancel);
  const selected = presentation.find((module) => module.id === selectedId) ?? presentation[0];
  const frame = moduleFraming.modules[selected.id];

  useEffect(() => {
    if (!selectedId) return;
    const panel = dialog.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panel.dataset.inputModality = pointerOpening.current ? "pointer" : "keyboard";
    if (!panel.open) panel.showModal();
    panel.scrollTop = 0;
    backButton.current?.focus({ preventScroll: true });
    status.current.textContent = `${presentation.find((module) => module.id === selectedId).name} console preview selected.`;
    if (!["big-game", "tuesday-type", "dream-life", "help", "growth-lab"].includes(selectedId)) startInsertion(selectedId, presentation.find((module) => module.id === selectedId).name);
    return () => {
      stopInsertion("closed");
      document.body.style.overflow = previousOverflow;
      if (panel.open) panel.close();
    };
  }, [selectedId, startInsertion, stopInsertion]);

  const selectModule = useCallback((module, event, opener = event.currentTarget) => {
    if (opening.current || dialog.current.open) return;
    opening.current = true;
    openedAt.current = performance.now();
    pointerOpening.current = event.detail > 0;
    originButton.current = opener;
    armSound(event.nativeEvent ?? event);
    setSelectedId(module.id);
  }, [armSound]);

  useEffect(() => {
    const method = document.getElementById("method");
    function previewMethod(event) {
      const link = event.target.closest("[data-home-preview]");
      if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
      const selectedModule = presentation.find((item) => item.id === link.dataset.homePreview);
      if (!selectedModule) return;
      event.preventDefault();
      selectModule(selectedModule, event, link);
    }
    method?.addEventListener("click", previewMethod);
    return () => method?.removeEventListener("click", previewMethod);
  }, [selectModule]);

  function returnToCartridges() {
    // Ignore a queued close event from a previous run after an immediate reopen.
    if (dialog.current?.open) return;
    stopInsertion("closed");
    opening.current = false;
    setSelectedId(null);
    originButton.current?.focus({ preventScroll: true });
    status.current.textContent = "Cartridges ready. Choose your next move.";
  }

  function closePreview() {
    dialog.current?.close();
    returnToCartridges();
  }

  function keepFocusInside(event) {
    if (["Tab", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) {
      dialog.current.dataset.inputModality = "keyboard";
    }
    if (event.key !== "Tab") return;
    const controls = [...dialog.current.querySelectorAll("button:not([disabled]),a[href]")];
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  return (
    <section className="home-v3-module-bay wrap" id="modules" aria-labelledby="module-heading">
      <header className="home-v3-section-intro"><div><p className="kicker"><i aria-hidden="true" /> The Life Console</p><h2 id="module-heading">Choose your next move.</h2></div><p>You don&apos;t need to have it all figured out. Start with the question that matters to you right now.</p></header>
      <BigGamePlaybookSection onOpen={(event) => selectModule(presentation.find((item) => item.id === "big-game"), event)} />
      <svg width="0" height="0" className={styles.clipDefinitions} aria-hidden="true" focusable="false">
        <defs>{Object.entries(moduleMotion).filter(([,config])=>config.enabled!==false).map(([id, config]) => (
          <clipPath key={id} id={`module-internal-${id}`} clipPathUnits="objectBoundingBox">
            <path d={config.occlusion.corridor} transform={`scale(${1 / config.canvas.width} ${1 / config.canvas.height})`} />
            <path d={config.occlusion.screen} transform={`scale(${1 / config.canvas.width} ${1 / config.canvas.height})`} />
          </clipPath>
        ))}</defs>
      </svg>
      <div className="bay-subhead"><div><p className="kicker"><i aria-hidden="true" /> Explore the tools</p><h2>Find the right starting point.</h2></div><p>Choose a cartridge to see what it does.</p></div>
      <div className="module-grid">
        {presentation.filter((module) => module.id !== "big-game").map((module) => {
          const dark = module.colour === "blue" || module.colour === "purple";
          const open = (event) => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
            event.preventDefault();
            selectModule(module, event);
          };
          return (
            <article className="module housing" style={{ "--accent": "var(--" + module.colour + ")" }} key={module.id} data-product={module.id === "tuesday-type" ? "tt" : module.id === "dream-life" ? "yn" : module.id} data-scroll-card>
              <div className="shell-face" aria-hidden="true" />
              <header className="module-cap"><span className="module-name">{module.name}</span><RecessedMarks /></header>
              <div className="module-insert">
                <a className={styles.artStage + " product-art original-stage"} data-module={module.id} style={{ "--stage-photo": `url(${module.cartridgeImage})`, "--stage-photo-ratio": module.width / module.height }} href={module.href} aria-label={"Preview " + module.name} aria-haspopup="dialog" aria-controls="loaded-module" onClick={open}>
                  <AnimatedCartridge className={styles.cartridgeArt + " original-cartridge"} src={module.cartridgeImage} motion={module.cartridgeMotion} alt={"Original " + module.name + " cartridge"} width={module.width} height={module.height} />
                  <span className="product-state">{accessLabel[module.id]}</span>
                </a>
                <div className="module-copy">
                  <h3>{module.question.join(" ")}</h3>
                  <p>{module.description.join(" ")}</p>
                  <PrecisionKey hero label={module.action} icon="right" href={module.href} className={"product-key" + (dark ? " light-key" : "")} data-module={module.id} aria-haspopup="dialog" aria-controls="loaded-module" onClick={open} />
                </div>
              </div>
            </article>
          );
        })}
      </div>
      <span ref={status} className={styles.status} role="status" aria-live="polite" />
      <dialog
        ref={dialog}
        id="loaded-module"
        data-accent={["blue", "purple"].includes(selected.colour) ? "dark" : undefined}
        className={styles.dialog + " module-viewer"}
        style={{ "--accent": `var(--${selected.colour})` }}
        aria-labelledby="loaded-question"
        aria-describedby={["growth-lab","big-game"].includes(selected.id) ? "loaded-description access-note" : "loaded-description"}
        onClose={returnToCartridges}
        onCancel={(event) => { event.preventDefault(); closePreview(); }}
        onKeyDown={keepFocusInside}
        onPointerDown={() => { dialog.current.dataset.inputModality = "pointer"; }}
        onClick={(event) => {
          if (event.target !== event.currentTarget) return;
          // A rapid second activation can land on the newly opened backdrop.
          // Keep that same opening gesture from immediately dismissing BGP.
          if (selected.id === "big-game" && performance.now() - openedAt.current < 350) return;
          const bounds = event.currentTarget.getBoundingClientRect();
          if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) closePreview();
        }}
      >
        <div className="viewer housing">
        <div className="shell-face" aria-hidden="true" />
        <div className="viewer-head" data-viewer-controls>
          <span>{selected.name}</span><RecessedMarks />
          <PrecisionKey label="Close loaded console preview" className="viewer-close" icon="close" iconOnly onClick={closePreview} />
        </div>
        <div className={styles.viewerBody + " viewer-insert"}>
          <div ref={art} className={styles.loadedArt + " viewer-stage original-viewer-stage"} data-module-stage data-preview-module={selected.id}>
            {selectedId === "big-game" ? <BigGameInsertion dialog={dialog} art={art} status={status} syncSound={sound.sync} cancelSound={sound.cancel} onLayout={fitInsertion} /> : selectedId === "tuesday-type" ? <TuesdayTypeInsertion dialog={dialog} art={art} status={status} syncSound={sound.sync} cancelSound={sound.cancel} onLayout={fitInsertion} /> : selectedId === "dream-life" ? <YourNumberInsertion dialog={dialog} art={art} status={status} syncSound={sound.sync} cancelSound={sound.cancel} onLayout={fitInsertion} /> : selectedId === "help" ? <HecsInsertion dialog={dialog} art={art} status={status} syncSound={sound.sync} cancelSound={sound.cancel} onLayout={fitInsertion} /> : selectedId === "growth-lab" ? <GrowthLabInsertion dialog={dialog} art={art} status={status} syncSound={sound.sync} cancelSound={sound.cancel} onLayout={fitInsertion} /> : <>
            <Image id="loaded-image" className={styles.loadedStill} src={moduleMotion[selected.id].fallback} alt={`${selected.name} cartridge loaded into the ATN-01 Life Console`} width={1280} height={960} unoptimized />
            <div className={styles.sourcePlane} data-source-plane style={{
              width: `${frame.scale * 100}%`,
              aspectRatio: `${frame.sourceCanvas.width} / ${frame.sourceCanvas.height}`,
              left: `${frame.translateX / moduleFraming.stage.width * 100}%`,
              top: `calc((${frame.translateY} - var(--stage-crop, 0)) * var(--stage-unit, 0px))`,
              "--internal-clip": `url(#module-internal-${selected.id})`,
            }}>
              {Object.entries(moduleMotion).filter(([,config])=>config.enabled!==false).map(([moduleId, config]) => <div key={moduleId} className={styles.consoleMotion} data-module-motion={moduleId} aria-hidden="true">
                {Object.entries(config.layers).map(([layer, source]) => {
                  const generated = ["base", "foreground", "foregroundBack"].includes(layer);
                  const transform = config.generatedBaseTransform;
                  const image = <Image key={layer} src={source} data-console-layer={layer} alt="" width={generated ? 1448 : config.canvas.width} height={generated ? 1086 : config.canvas.height} unoptimized draggable={false} loading="eager" style={generated ? {
                    inset: "auto",
                    left: `${transform.x / config.canvas.width * 100}%`,
                    top: `${transform.y / config.canvas.height * 100}%`,
                    width: `${transform.scale * 100}%`,
                    height: `${transform.height / config.canvas.height * transform.scale * 100}%`,
                  } : undefined} />;
                  return layer === "foreground" || layer === "foregroundBack" ? <div key={layer} className={styles.internalOcclusion}>{image}</div> : image;
                })}
              </div>)}
            </div>
            </>}
          </div>
          <div className="viewer-copy">
            <p className="kicker"><i aria-hidden="true" />{accessLabel[selected.id]}</p>
            <h3 id="loaded-question">{selected.question.join(" ")}</h3>
            <p id="loaded-description">{selected.description.join(" ")}</p>
            {selected.id === "growth-lab" ? <p id="access-note" className="viewer-note">Private beta. Access is for invited accounts.</p> : selected.id === "big-game" ? <p id="access-note" className="viewer-note">Private preview. Access is for invited ATN accounts.</p> : null}
            <PrecisionKey hero id="open-module" className={"product-key" + (selected.colour === "blue" || selected.colour === "purple" ? " light-key" : "")} label={selected.open} icon="diagonal" href={selected.href} target="_blank" rel="noopener noreferrer" onClick={sound.cancel} />
            <button ref={backButton} className={styles.backButton + " back-key"} type="button" onClick={closePreview}><ArrowLeft size={16} aria-hidden="true" /> Back to modules</button>
          </div>
        </div>
        </div>
      </dialog>
    </section>
  );
}
