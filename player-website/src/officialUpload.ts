// A player's own copy of the official OSE character sheet (a free download from Necrotic Gnome),
// picked from their computer. The files are read in the browser and kept in this browser's
// storage (IndexedDB) so they needn't be picked again; nothing is sent anywhere.
import type { OfficialVariant } from './officialFiles';

const DB = 'charted-world', STORE = 'official-sheet';

function open(): Promise<IDBDatabase> {
  return new Promise((ok, fail) => {
    const r = indexedDB.open(DB, 1);
    r.onupgradeneeded = () => r.result.createObjectStore(STORE);
    r.onsuccess = () => ok(r.result);
    r.onerror = () => fail(r.error);
  });
}
async function tx<T>(mode: IDBTransactionMode, run: (s: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const db = await open();
  return new Promise((ok, fail) => {
    const req = run(db.transaction(STORE, mode).objectStore(STORE));
    req.onsuccess = () => ok(req.result);
    req.onerror = () => fail(req.error);
  });
}

/** The copies this browser has kept (none if storage is unavailable). */
export async function storedSheets(): Promise<Partial<Record<OfficialVariant, Uint8Array>>> {
  const out: Partial<Record<OfficialVariant, Uint8Array>> = {};
  try {
    for (const v of ['standard', 'item-encumbrance'] as const) {
      const b = await tx<ArrayBuffer | undefined>('readonly', (s) => s.get(v));
      if (b) out[v] = new Uint8Array(b);
    }
  } catch { /* private window or storage blocked: the copies last for this visit only */ }
  return out;
}
export async function keepSheet(v: OfficialVariant, bytes: Uint8Array) {
  try { await tx('readwrite', (s) => s.put(bytes.slice().buffer, v)); } catch { /* see storedSheets */ }
}
export async function forgetSheets() {
  try { await tx('readwrite', (s) => s.clear()); } catch { /* see storedSheets */ }
}

/** Read picked files (the PDFs, or the zip they come in) and recognise each sheet by its form fields. */
export async function readPicked(files: File[]): Promise<{ found: Partial<Record<OfficialVariant, Uint8Array>>; rejected: string[] }> {
  const { officialVariantOf } = await import('./officialSheet');
  const found: Partial<Record<OfficialVariant, Uint8Array>> = {};
  const rejected: string[] = [];
  const consider = async (name: string, bytes: Uint8Array) => {
    const v = await officialVariantOf(bytes);
    if (v) found[v] = bytes; else rejected.push(name);
  };
  for (const f of files) {
    const bytes = new Uint8Array(await f.arrayBuffer());
    if (/\.zip$/i.test(f.name) || (bytes[0] === 0x50 && bytes[1] === 0x4b)) {
      const { unzipSync } = await import('fflate');
      let entries: Record<string, Uint8Array> = {};
      try { entries = unzipSync(bytes, { filter: (e) => /\.pdf$/i.test(e.name) && !e.name.startsWith('__MACOSX') }); }
      catch { rejected.push(f.name); continue; }
      if (!Object.keys(entries).length) rejected.push(f.name);
      for (const [n, b] of Object.entries(entries)) await consider(n.split('/').pop()!, b);
    } else await consider(f.name, bytes);
  }
  return { found, rejected };
}
