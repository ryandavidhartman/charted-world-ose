// Where the official OSE character sheet lives on the site, and whether it is installed.
// Kept apart from officialSheet.ts so this check doesn't load the PDF libraries.
export type OfficialVariant = 'standard' | 'item-encumbrance';
export const OFFICIAL_FILES: Record<OfficialVariant, string> = {
  standard: 'osr-sheet/standard.pdf',
  'item-encumbrance': 'osr-sheet/item-encumbrance.pdf',
};
export const base = (globalThis as { __FONT_BASE__?: string }).__FONT_BASE__ ?? import.meta.env?.BASE_URL ?? '/';

/** Is the official sheet available on this site? */
export async function officialAvailable(v: OfficialVariant): Promise<boolean> {
  try {
    const r = await fetch(`${base}${OFFICIAL_FILES[v]}`, { method: 'HEAD' });
    return r.ok && (r.headers.get('content-type') ?? '').includes('pdf');
  } catch { return false; }
}

