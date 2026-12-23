"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { terminalGrid } from "@/lib/terminal/grid";

/**
 * "zsh — 100×54", like macOS Terminal: the columns and rows of text that fit in the window, measured
 * from its real font and updated while it is resized. Must render inside ChatInterface's title bar.
 */
export default function TerminalTitle({ className, style, suffix = "" }: { className?: string; style?: CSSProperties; suffix?: string }) {
  const titleRef = useRef<HTMLSpanElement>(null);
  const [size, setSize] = useState("");

  useEffect(() => {
    const content = titleRef.current?.closest("[data-terminal-theme]")?.querySelector<HTMLElement>("[data-terminal-content]");
    const output = content?.querySelector<HTMLElement>("[data-terminal-output]");
    const context = document.createElement("canvas").getContext("2d");
    if (!content || !output || !context) return;
    // Client sizes ignore the window's opening zoom, so the count never flickers while it plays.
    const observer = new ResizeObserver(() => {
      const text = getComputedStyle(content);
      const margins = getComputedStyle(output);
      context.font = `${text.fontWeight} ${text.fontSize} ${text.fontFamily}`;
      const grid = terminalGrid({
        width: content.clientWidth - parseFloat(margins.paddingLeft) - parseFloat(margins.paddingRight),
        height: content.clientHeight,
        cellWidth: context.measureText("0").width,
        cellHeight: parseFloat(text.lineHeight),
      });
      // A minimized window has no size; it keeps the last one.
      if (grid) setSize(`${grid.columns}×${grid.rows}`);
    });
    observer.observe(content);
    return () => observer.disconnect();
  }, []);

  return <span ref={titleRef} className={className} style={style}>zsh{size && ` — ${size}`}{suffix}</span>;
}
