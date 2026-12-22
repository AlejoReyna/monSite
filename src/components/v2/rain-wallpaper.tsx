"use client";

import { useEffect, useRef } from "react";

type Drop = { x: number; y: number; v: number; l: number };

/** Night-indigo wallpaper with lavender rain. Draws one still frame when motion is reduced, and pauses while the tab is hidden. */
export default function RainWallpaper({ still = false }: { still?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let drops: Drop[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;

    const size = () => {
      const rect = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      drops = Array.from({ length: Math.round(width * height / 9000) }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        v: 1.5 + Math.random() * 2.5,
        l: 8 + Math.random() * 18,
      }));
    };

    const calm = () => still || media.matches || document.documentElement.classList.contains("mac-reduced-motion");

    const draw = () => {
      const sky = ctx.createLinearGradient(0, 0, 0, height);
      sky.addColorStop(0, "#0f0c24");
      sky.addColorStop(1, "#1a1238");
      ctx.globalAlpha = 1;
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, width, height);
      ctx.strokeStyle = "#b9a7ff";
      ctx.lineWidth = 1;
      const moving = !calm();
      for (const drop of drops) {
        ctx.globalAlpha = .18 + drop.v * .05;
        ctx.beginPath();
        ctx.moveTo(drop.x, drop.y);
        ctx.lineTo(drop.x, drop.y + drop.l);
        ctx.stroke();
        if (moving) {
          drop.y += drop.v;
          if (drop.y > height) { drop.y = -drop.l; drop.x = Math.random() * width; }
        }
      }
      ctx.globalAlpha = 1;
    };

    const loop = () => {
      draw();
      frame = !calm() && !document.hidden ? requestAnimationFrame(loop) : 0;
    };
    const restart = () => { cancelAnimationFrame(frame); frame = 0; loop(); };
    const resize = () => { size(); restart(); };

    size();
    loop();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    media.addEventListener("change", restart);
    document.addEventListener("visibilitychange", restart);
    const classes = new MutationObserver(restart);
    classes.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      classes.disconnect();
      media.removeEventListener("change", restart);
      document.removeEventListener("visibilitychange", restart);
    };
  }, [still]);

  return <canvas ref={canvasRef} className="absolute inset-0 block h-full w-full" aria-hidden="true" />;
}
