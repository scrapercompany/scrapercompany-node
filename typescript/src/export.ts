/** Zero-dependency CSV and JSONL export helpers for API result rows. */

export interface ToCsvOptions {
  /** Explicit column order. When omitted, inferred as the union of keys across all rows. */
  columns?: string[];
}

function stringifyCell(value: unknown): string {
  if (value === null || value === undefined) return '';
  if (typeof value === 'boolean') return value ? 'true' : 'false';
  if (typeof value === 'object') return JSON.stringify(value);
  return String(value);
}

function escapeCsvCell(text: string): string {
  if (text.includes('"') || text.includes(',') || text.includes('\n') || text.includes('\r')) {
    return `"${text.replace(/"/g, '""')}"`;
  }
  return text;
}

/**
 * Serialize an array/iterable of plain objects to RFC 4180 CSV text (zero extra dependencies).
 *
 * Nested objects and arrays are JSON-encoded; `null` and `undefined` become empty cells.
 */
export function toCsv(rows: Iterable<Record<string, unknown>>, options: ToCsvOptions = {}): string {
  const list = Array.isArray(rows) ? rows : Array.from(rows);
  if (list.length === 0 && !options.columns?.length) return '';

  let columns: string[];
  if (options.columns) {
    columns = [...options.columns];
  } else {
    const seen = new Set<string>();
    for (const row of list) {
      if (row && typeof row === 'object') {
        for (const key of Object.keys(row)) seen.add(key);
      }
    }
    columns = [...seen];
  }
  if (columns.length === 0) return '';

  const lines: string[] = [columns.map(escapeCsvCell).join(',')];
  for (const row of list) {
    const record = row ?? {};
    lines.push(columns.map((col) => escapeCsvCell(stringifyCell(record[col]))).join(','));
  }
  return `${lines.join('\n')}\n`;
}

/** Serialize an array/iterable of records to newline-delimited JSON (JSONL). */
export function toJsonl(rows: Iterable<unknown>): string {
  const lines: string[] = [];
  for (const row of rows) {
    lines.push(JSON.stringify(row));
  }
  return lines.length > 0 ? `${lines.join('\n')}\n` : '';
}

export { toCsv as to_csv, toJsonl as to_jsonl };
