"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./ModuleBay.module.css";

const ASSET_WAIT_MS = 3000;
const MOTION_MS = 1000;
export const insertionFolders = {
  "big-game": "big-game",
  "tuesday-type": "tuesday-type",
  "dream-life": "your-number",
  help: "hecs-debt-calculator",
  "growth-lab": "growth-lab",
};

export function CartridgeInsertion({ moduleId, name, dialog, art, status, startSound, cancelSound, onLayout }) {
  const canvas = useRef(null);
  const still = useRef(null);
  const [view, setView] = useState("preparing");
  const root = `/assets/motion/${insertionFolders[moduleId]}/approved-2026-10-23/`;
  const seatY = moduleId === "help" ? 90.34 : 93;

  useEffect(() => {
    const surface = canvas.current;
    const consoleImage = still.current;
    const stage = art.current;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const listeners = new AbortController();
    let disposed = false, terminal = false, frame = 0, deadline;
    const mark = (phase) => {
      if (disposed) return;
      stage.dataset.motionState = phase;
      onLayout();
      if (status.current) status.current.textContent = phase === "preparing"
        ? `Preparing ${name} console preview.`
        : phase === "inserting" ? `Loading ${name} into the console.` : `${name} console preview ready.`;
    };
    const fallback = (reason) => {
      if (disposed || terminal) return;
      terminal = true;
      cancelAnimationFrame(frame);
      clearTimeout(deadline);
      cancelSound();
      setView("still");
      mark(reason);
    };
    mark("preparing");
    const cleanup = () => {
      disposed = true;
      listeners.abort();
      clearTimeout(deadline);
      cancelAnimationFrame(frame);
      cancelSound();
    };
    if (reduced.matches) { fallback("reduced-motion"); return cleanup; }
    if (document.hidden) { fallback("hidden-fallback"); return cleanup; }
    const context = surface.getContext("2d");
    if (!context || typeof Path2D === "undefined") { fallback("asset-fallback"); return cleanup; }
    const cartridge = new Image();
    cartridge.src = `${root}cartridge.png`;
    const cut = new Path2D("M590 122 L905 143 Q925 148 925 184 L918 315 L590 283 Z");
    const empty = new Path2D(); empty.rect(0, 0, 1536, 1152); empty.addPath(cut);
    const screen = new Path2D("M431 381 L1015 447 Q1033 450 1028 474 L1001 800 Q998 818 981 813 L420 729 Q405 726 409 704 L425 401 Q427 383 431 381 Z");
    const base = () => { context.save(); context.clip(empty, "evenodd"); context.drawImage(consoleImage, 0, 0); context.restore(); };
    const draw = (ms) => {
      const t = Math.max(0, Math.min(1, ms / 840));
      const eased = 1 - Math.pow(1 - t, 3);
      context.clearRect(0, 0, 1280, 1152);
      context.save(); context.translate(76 - 119 * 1140 / 1297, 192 + 888 - 1016 * 1140 / 1297); context.scale(1140 / 1297, 1140 / 1297);
      base();
      context.save(); context.translate(565, seatY - 300 * (1 - eased)); context.scale(.38, .38); context.drawImage(cartridge, 0, 0); context.restore();
      context.save(); context.beginPath(); context.moveTo(0, 220); context.lineTo(555, 278); context.lineTo(960, 323); context.lineTo(1536, 360); context.lineTo(1536, 1152); context.lineTo(0, 1152); context.closePath(); context.clip(); base(); context.restore();
      const wake = Math.max(0, Math.min(1, (ms - 720) / 280));
      if (wake < 1) { context.save(); context.clip(screen); context.fillStyle = `rgba(0,9,9,${1 - wake})`; context.fillRect(380, 360, 680, 490); context.restore(); }
      context.restore();
    };
    deadline = setTimeout(() => fallback("asset-fallback"), ASSET_WAIT_MS);
    Promise.all([consoleImage.decode(), cartridge.decode()]).then(() => {
      if (disposed || terminal || !dialog.current?.open) return;
      if (reduced.matches || document.hidden) return fallback(reduced.matches ? "reduced-motion" : "hidden-fallback");
      // Draw frame zero before revealing the canvas. Never show the final still
      // while decoding, and never let media seek or skip the visual timeline.
      draw(0);
      clearTimeout(deadline);
      setView("canvas");
      mark("inserting");
      frame = requestAnimationFrame((startedAt) => {
        if (disposed || terminal || !dialog.current?.open) return;
        startSound();
        const tick = (now) => {
          if (disposed || terminal || !dialog.current?.open) return;
          const elapsed = Math.min(now - startedAt, MOTION_MS);
          draw(elapsed);
          if (elapsed < MOTION_MS) frame = requestAnimationFrame(tick);
          else { terminal = true; mark("loaded"); }
        };
        frame = requestAnimationFrame(tick);
      });
    }).catch(() => fallback("asset-fallback"));
    reduced.addEventListener("change", () => { if (reduced.matches) fallback("reduced-motion"); }, { signal: listeners.signal });
    document.addEventListener("visibilitychange", () => { if (document.hidden) fallback("hidden-fallback"); }, { signal: listeners.signal });
    return cleanup;
  }, [art, cancelSound, dialog, name, onLayout, root, seatY, startSound, status]);

  return <>
    {view === "preparing" && <span className={styles.insertionPreparation} aria-hidden="true">Preparing console…</span>}
    {/* Original still is a terminal fallback, never a preview of motion that hasn't started. */}
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img ref={still} src={`${root}console.png`} alt={`${name} cartridge loaded into the ATN-01 Life Console`} style={{ position: "absolute", left: `${(76 - 119 * 1140 / 1297) / 1280 * 100}%`, top: "calc((-5.02699 - var(--stage-crop, 0)) * var(--stage-unit, 0px))", width: `${1536 * 1140 / 1297 / 1280 * 100}%`, display: view === "still" ? "block" : "none" }} />
    <canvas ref={canvas} width={1280} height={1152} className={styles.loadingCanvas} role="img" aria-label={`${name} in the ATN-01 Life Console`} style={{ position: "absolute", left: 0, top: "calc((-192 - var(--stage-crop, 0)) * var(--stage-unit, 0px))", display: view === "canvas" ? "block" : "none", width: "100%", height: "auto" }} />
  </>;
}
