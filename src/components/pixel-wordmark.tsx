import { useId } from "react";

// 5×7 block letters, drawn like the Gemini CLI wordmark.
const GLYPHS: Record<string, string[]> = {
  A: ["01110", "10001", "10001", "11111", "10001", "10001", "10001"],
  L: ["10000", "10000", "10000", "10000", "10000", "10000", "11111"],
  E: ["11111", "10000", "10000", "11110", "10000", "10000", "11111"],
  X: ["10001", "10001", "01010", "00100", "01010", "10001", "10001"],
  I: ["11111", "00100", "00100", "00100", "00100", "00100", "11111"],
  S: ["01111", "10000", "10000", "01110", "00001", "00001", "11110"],
  ">": ["10000", "01000", "00100", "00010", "00100", "01000", "10000"],
  " ": ["000", "000", "000", "000", "000", "000", "000"],
};

const STOPS = ["#5b8def", "#8b7cf0", "#c873b8", "#ff8a7a"];
const SHADOW = "#2a2550";

type Props = { text?: string; cell?: number; className?: string; "data-revealed"?: boolean };

/** The terminal's name in block pixels with a left-to-right gradient and a stacked shadow. */
export default function PixelWordmark({ text = "> ALEXIS", cell = 15, className, ...rest }: Props) {
  const id = `wordmark-${useId().replace(/:/g, "")}`;
  const cells: [number, number][] = [];
  let width = 0;
  for (const char of text) {
    const glyph = GLYPHS[char] ?? GLYPHS[" "];
    glyph.forEach((row, y) => [...row].forEach((value, x) => { if (value === "1") cells.push([width + x, y]); }));
    width += glyph[0].length + 1;
  }
  width -= 1;
  const pad = 1;
  const viewWidth = (width + pad) * cell;
  const viewHeight = (7 + pad) * cell;
  return (
    <svg className={className} data-revealed={rest["data-revealed"]} viewBox={`0 0 ${viewWidth} ${viewHeight}`} style={{ width: `min(100%, ${viewWidth}px)`, height: "auto", display: "block" }} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1={0} x2={width * cell}>
          {STOPS.map((color, index) => <stop key={color} offset={index / (STOPS.length - 1)} stopColor={color} />)}
        </linearGradient>
      </defs>
      {cells.map(([x, y]) => <rect key={`s${x}-${y}`} x={(x + .5) * cell} y={(y + 1) * cell} width={cell} height={cell} fill={SHADOW} />)}
      {cells.map(([x, y]) => <rect key={`f${x}-${y}`} x={x * cell} y={y * cell} width={cell} height={cell} fill={`url(#${id})`} />)}
    </svg>
  );
}
