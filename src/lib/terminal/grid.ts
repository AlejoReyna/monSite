export type TerminalGrid = { columns: number; rows: number };

/** Whole characters and lines that fit in an area, or null while it has no size (hidden, or not laid out yet). */
export function terminalGrid({ width, height, cellWidth, cellHeight }: { width: number; height: number; cellWidth: number; cellHeight: number }): TerminalGrid | null {
  if (!(width > 0 && height > 0 && cellWidth > 0 && cellHeight > 0)) return null;
  // Subpixel rounding must not cost a column that fits exactly.
  const fit = (size: number, cell: number) => Math.max(1, Math.floor(size / cell + 0.01));
  return { columns: fit(width, cellWidth), rows: fit(height, cellHeight) };
}
