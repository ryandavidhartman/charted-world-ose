// The exported character sheet, in the books' house style. Loaded on demand,
// so the PDF library is only downloaded when someone exports.
import { createContext, useContext } from 'react';
import { Document, Font, Page, StyleSheet, Text, View, pdf } from '@react-pdf/renderer';
import type { SheetData } from './lib/sheet';
import { ordinal } from './data/levels';

// The smoke test (scripts/smoke.tsx) points this at the font files on disk.
const base: string = (globalThis as { __FONT_BASE__?: string }).__FONT_BASE__ ?? import.meta.env.BASE_URL;
Font.register({ family: 'Uncial', src: `${base}fonts/UncialAntiqua-Regular.ttf` });
Font.register({
  family: 'EBG',
  fonts: [
    { src: `${base}fonts/EBGaramond-Regular.ttf` },
    { src: `${base}fonts/EBGaramond-Italic.ttf`, fontStyle: 'italic' },
    { src: `${base}fonts/EBGaramond-Bold.ttf`, fontWeight: 'bold' },
    { src: `${base}fonts/EBGaramond-BoldItalic.ttf`, fontWeight: 'bold', fontStyle: 'italic' },
  ],
});
Font.register({
  family: 'Oswald',   // SIL Open Font License (public/fonts/Oswald-OFL.txt); headings in the OSE sheet's style
  fonts: [{ src: `${base}fonts/Oswald-SemiBold.woff`, fontWeight: 600 }, { src: `${base}fonts/Oswald-Bold.woff`, fontWeight: 700 }],
});
Font.registerHyphenationCallback((w) => [w]);

export type Theme = 'charted' | 'ose';
const RED = '#8b1a1a', INK = '#1c1712', PAPER = '#fbf6ea', BAND = '#f1e8d4', RULE = '#d9c9ad';

// The house style (cream, red Uncial), and the official OSE sheet's look (white, black, condensed capitals),
// for pages appended to the official sheet so the whole PDF reads as one.
const house = StyleSheet.create({
  page: { backgroundColor: PAPER, color: INK, fontFamily: 'EBG', fontSize: 9.5, padding: 34, paddingTop: 30 },
  head: { flexDirection: 'row', justifyContent: 'space-between', borderBottom: `1pt solid ${RED}`, paddingBottom: 4, marginBottom: 8 },
  series: { fontFamily: 'Uncial', color: RED, fontSize: 11 },
  sheetTitle: { fontStyle: 'italic', fontSize: 9 },
  name: { fontFamily: 'Uncial', color: RED, fontSize: 24, marginBottom: 2 },
  sub: { fontSize: 10.5, fontStyle: 'italic', marginBottom: 8 },
  row: { flexDirection: 'row', gap: 10 },
  col: { flex: 1 },
  h: { fontFamily: 'Uncial', color: RED, fontSize: 11.5, marginTop: 8, marginBottom: 3 },
  box: { border: `0.8pt solid ${RULE}`, backgroundColor: BAND, padding: 5, borderRadius: 2 },
  kv: { flexDirection: 'row', justifyContent: 'space-between', borderBottom: `0.5pt solid ${RULE}`, paddingVertical: 1.5 },
  k: { fontWeight: 'bold' },
  small: { fontSize: 8.5 },
  abil: { flexDirection: 'row', borderBottom: `0.5pt solid ${RULE}`, paddingVertical: 2, alignItems: 'center' },
  abilName: { width: 72, fontWeight: 'bold' },
  abilScore: { width: 22, fontSize: 13, fontWeight: 'bold', textAlign: 'center' },
  abilMod: { width: 22, textAlign: 'center' },
  abilNote: { flex: 1, fontSize: 8.5, fontStyle: 'italic' },
  big: { alignItems: 'center', flex: 1, border: `0.8pt solid ${RULE}`, backgroundColor: BAND, padding: 4, borderRadius: 2 },
  bigLabel: { fontSize: 8, textTransform: 'uppercase', letterSpacing: 0.5 },
  bigValue: { fontSize: 16, fontWeight: 'bold', color: RED },
  bullet: { flexDirection: 'row', marginBottom: 1.5 },
  dot: { width: 8 },
  foot: { position: 'absolute', bottom: 18, left: 34, right: 34, flexDirection: 'row', justifyContent: 'space-between', fontSize: 8, fontStyle: 'italic' },
  lines: { borderBottom: `0.5pt solid ${RULE}`, height: 14 },
  tab: { fontWeight: 'bold' },
  subLabel: { fontSize: 8.5, fontWeight: 'bold', marginTop: 3, marginBottom: 1 },
  rowLabel: { fontWeight: 'bold', width: 110 },
});
const ose = StyleSheet.create({
  ...house,
  page: { backgroundColor: '#ffffff', color: '#000000', fontFamily: 'EBG', fontSize: 9.5, padding: 30, paddingTop: 26 },
  head: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', borderBottom: '2pt solid #000000', paddingBottom: 3, marginBottom: 8 },
  series: { fontFamily: 'Oswald', fontWeight: 700, fontSize: 15, textTransform: 'uppercase', letterSpacing: 0.4 },
  sheetTitle: { fontFamily: 'Oswald', fontWeight: 600, fontSize: 9, textTransform: 'uppercase', letterSpacing: 2.2 },
  name: { fontFamily: 'Oswald', fontWeight: 700, fontSize: 22, textTransform: 'uppercase', marginBottom: 1 },
  sub: { fontSize: 10.5, fontStyle: 'italic', marginBottom: 6 },
  h: { fontFamily: 'Oswald', fontWeight: 700, fontSize: 14, textTransform: 'uppercase', marginTop: 9, marginBottom: 3 },
  box: { border: '1pt solid #000000', padding: 5 },
  kv: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderBottom: '0.6pt solid #000000', paddingVertical: 1.5 },
  k: { fontWeight: 'bold' },
  lines: { borderBottom: '0.6pt solid #000000', height: 15 },
  foot: { position: 'absolute', bottom: 16, left: 30, right: 30, flexDirection: 'row', justifyContent: 'space-between', fontSize: 7.5 },
  tab: { fontFamily: 'Oswald', fontWeight: 600, fontSize: 8.5, textTransform: 'uppercase', backgroundColor: '#000000', color: '#ffffff', paddingHorizontal: 4, paddingVertical: 1.5, letterSpacing: 0.3 },
  subLabel: { fontFamily: 'Oswald', fontWeight: 600, fontSize: 7.5, textTransform: 'uppercase', backgroundColor: '#000000', color: '#ffffff', paddingHorizontal: 3, paddingVertical: 1, alignSelf: 'flex-start', marginTop: 4, marginBottom: 2, letterSpacing: 0.3 },
  rowLabel: { fontFamily: 'Oswald', fontWeight: 600, fontSize: 8.5, textTransform: 'uppercase', backgroundColor: '#000000', color: '#ffffff', paddingHorizontal: 4, paddingVertical: 1.5, width: 104, marginRight: 6, letterSpacing: 0.3 },
});
const STYLES: Record<Theme, typeof house> = { charted: house, ose: ose as unknown as typeof house };
const Th = createContext<Theme>('charted');
const useSt = () => STYLES[useContext(Th)];
/** Oswald has Latin-1 only: names with other letters (Kāne) fall back to EB Garamond. */
const latin1 = (t: string) => /^[\u0000-\u00ff’‘“”–—′]*$/.test(t);

function KV({ k, v }: { k: string; v: string }) {
  const st = useSt();
  return <View style={st.kv}><Text style={st.tab}>{k}</Text><Text>{v || '—'}</Text></View>;
}
function Bullets({ items }: { items: string[] }) {
  const st = useSt();
  return <View>{items.map((t, i) => <View key={i} style={st.bullet}><Text style={st.dot}>•</Text><Text style={{ flex: 1 }}>{t}</Text></View>)}</View>;
}
function Foot({ what }: { what: string }) {
  const st = useSt();
  if (useContext(Th) === 'ose') return <View style={st.foot} fixed><Text>The Charted World · {what} · for use with Old-School Essentials</Text></View>;
  return <View style={st.foot} fixed><Text>Player’s Guide character sheet</Text><Text render={({ pageNumber }) => String(pageNumber)} /></View>;
}

/** The whole house-style sheet, or (extrasOnly) just the spell and background pages, to append to the official OSE sheet. */
export function SheetDocument({ d, size = 'LETTER', extrasOnly = false, theme = 'charted' }: { d: SheetData; size?: 'LETTER' | 'A4'; extrasOnly?: boolean; theme?: Theme }) {
  const st = STYLES[theme];
  const nameStyle = [st.name, theme === 'ose' && !latin1(d.name) ? { fontFamily: 'EBG', textTransform: 'none' as const } : {}];
  return (
    <Th.Provider value={theme}>
    <Document title={`${d.name}: a character of the Charted World`} author="The Charted World character generator">
      {extrasOnly ? null : (
      <Page size={size} style={st.page}>
        <View style={st.head}><Text style={st.series}>The Charted World</Text><Text style={st.sheetTitle}>Character sheet · Old-School Essentials</Text></View>
        <Text style={nameStyle}>{d.name}</Text>
        <Text style={st.sub}>{d.className}, level {d.level} · {d.homeland} · {d.alignment}{d.god !== '—' ? ` · serves ${d.god}` : ''}</Text>

        <View style={st.row}>
          <View style={[st.col, { flex: 1.25 }]}>
            <Text style={st.h}>Ability scores</Text>
            {d.abilities.map((a) => (
              <View key={a.key} style={st.abil}>
                <Text style={st.abilName}>{a.name}</Text><Text style={st.abilScore}>{a.score}</Text>
                <Text style={st.abilMod}>{a.mod}</Text><Text style={st.abilNote}>{a.note}</Text>
              </View>
            ))}
            <Text style={st.h}>Saving throws</Text>
            {d.saves.map((s) => <KV key={s.name} k={s.name} v={String(s.value)} />)}
            {d.magicSave ? <Text style={[st.small, { marginTop: 2, fontStyle: 'italic' }]}>{d.magicSave}</Text> : null}
            <Text style={st.h}>Movement and skills</Text>
            <KV k="Movement" v={d.movement} />
            {d.encumbrance ? <KV k="Encumbrance" v={d.encumbrance} /> : null}
            <KV k="Unarmoured AC" v={d.unarmouredAc} />
            {d.skills.map((x) => <KV key={x.name} k={x.name} v={x.value} />)}
          </View>
          <View style={st.col}>
            <View style={[st.row, { marginTop: 10 }]}>
              <View style={st.big}><Text style={st.bigLabel}>Hit points</Text><Text style={st.bigValue}>{d.hp}</Text><Text style={st.small}>{d.hitDie}</Text></View>
              <View style={st.big}><Text style={st.bigLabel}>Armour class</Text><Text style={st.bigValue}>{d.ac}</Text><Text style={st.small}>{d.acNote}</Text></View>
              <View style={st.big}><Text style={st.bigLabel}>THAC0</Text><Text style={st.bigValue}>{d.thac0}</Text><Text style={st.small}>Level {d.level}</Text></View>
            </View>
            <View style={{ marginTop: 4 }}>{d.attack.map((t) => <Text key={t} style={st.small}>{t}</Text>)}</View>
            <Text style={st.h}>Experience</Text>
            <KV k="Level" v={String(d.level)} /><KV k="XP" v={d.xp} /><KV k="Next level" v={d.nextLevel} /><KV k="Prime requisite bonus" v={d.xpBonus} /><KV k="Maximum level" v={String(d.maxLevel)} />
            <Text style={st.h}>Faith</Text>
            <KV k="Faith" v={d.faith} /><KV k="God" v={d.god} />{d.favored ? <KV k="Favored weapon" v={d.favored} /> : null}
            <Text style={st.h}>Languages</Text>
            <Text>{d.languages.join(' · ')}</Text>
            <Text style={[st.small, { fontStyle: 'italic' }]}>{d.literacy}</Text>
          </View>
        </View>

        <Text style={st.h}>Class abilities</Text>
        <View style={st.box}><Bullets items={[`Armour: ${d.armour}.`, ...d.abilitiesText]} /></View>
        {d.caster ? <Text style={[st.small, { marginTop: 4, fontStyle: 'italic' }]}>Spells: {d.spellsPerDay}. See the spell sheet.</Text> : null}

        <View style={st.row}>
          <View style={st.col}>
            <Text style={st.h}>Weapons</Text>
            {d.weapons.length ? d.weapons.map((w) => <KV key={w.name} k={w.name} v={`${w.damage} · ${w.qualities}`} />) : <Text>None</Text>}
          </View>
          <View style={st.col}>
            <Text style={st.h}>Equipment</Text>
            <Text>{d.gear.join(', ') || 'None'}</Text>
            <View style={{ marginTop: 4 }}><KV k="Gold" v={d.gold} /></View>
          </View>
        </View>
        <Foot what="character sheet" />
      </Page>
      )}

      {d.caster ? (
        <Page size={size} style={st.page}>
          <View style={st.head}><Text style={st.series}>The Charted World</Text><Text style={st.sheetTitle}>Spell sheet</Text></View>
          <Text style={nameStyle}>{d.name}</Text>
          <Text style={st.sub}>{d.className}, level {d.level} · {d.spellList} spell list</Text>
          <KV k="Spells per day" v={d.spellsPerDay} />
          {d.spellLevels.map((l) => (
            <View key={l.level} wrap={false} style={{ marginTop: 2 }}>
              <Text style={[st.h, { fontSize: 10.5, marginTop: 5, marginBottom: 1 }]}>{ordinal(l.level)}-level spells · {l.perDay ? `${l.perDay} a day` : 'not yet'}</Text>
              {d.arcane ? <Text style={st.subLabel}>Spell book</Text> : null}
              {d.arcane ? l.book.map((b) => (
                <View key={b.name} style={st.kv}><Text style={{ flex: 1 }}><Text style={st.k}>{b.name}</Text>{b.summary ? `: ${b.summary}` : ''}</Text><Text style={st.small}>{b.duration} · {b.range} · p{b.page}</Text></View>
              )) : null}
              {d.arcane ? Array.from({ length: Math.max(1, l.perDay + 1 - l.book.length) }, (_, k) => <View key={`b${k}`} style={st.lines} />) : null}
              <Text style={st.subLabel}>{d.arcane ? 'Memorised today' : 'Prayed for today'}</Text>
              {Array.from({ length: Math.max(l.perDay, l.today.length, 1) }, (_, k) => (
                <View key={`t${k}`} style={st.lines}><Text>{l.today[k] ?? ''}</Text></View>
              ))}
            </View>
          ))}
          <Foot what="spell sheet" />
        </Page>
      ) : null}

      <Page size={size} style={st.page}>
        <View style={st.head}><Text style={st.series}>The Charted World</Text><Text style={st.sheetTitle}>Background sheet</Text></View>
        <Text style={nameStyle}>{d.name}</Text>
        <Text style={st.sub}>{d.homeland.toLowerCase().includes(d.people.toLowerCase().replace(/^the /, '')) ? d.homeland : `${d.homeland} (${d.people})`}</Text>
        <Text style={st.h}>Background</Text>
        {d.background.map((b) => (
          <View key={b.label} style={[st.kv, { alignItems: 'flex-start' }]}>
            <Text style={st.rowLabel}>{b.label}</Text><Text style={{ flex: 1 }}>{b.value || ' '}</Text>
          </View>
        ))}
        <KV k="A favorite oath" v={d.oath ? `“${d.oath}”` : ''} />
        {d.forClerics.length ? <><Text style={st.h}>What your faith asks</Text><View style={st.box}>{d.forClerics.map((t, i) => <Text key={i} style={{ marginBottom: 3 }}>{t}</Text>)}</View></> : null}
        <Text style={st.h}>Notes</Text>
        {d.notes ? <Text>{d.notes}</Text> : null}
        {Array.from({ length: d.notes ? 8 : 14 }, (_, i) => <View key={i} style={st.lines} />)}
        <Foot what="background sheet" />
      </Page>
    </Document>
    </Th.Provider>
  );
}

export async function downloadSheet(d: SheetData) {
  const blob = await pdf(<SheetDocument d={d} />).toBlob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${d.name.replace(/[^\w\s-]/g, '').trim().replace(/\s+/g, '_') || 'character'}.pdf`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}

export async function sheetBlob(d: SheetData) { return pdf(<SheetDocument d={d} />).toBlob(); }

/** Only the spell and background pages, at A4, as bytes to append to the official OSE sheet. */
export async function sheetExtrasBytes(d: SheetData) {
  const blob = await pdf(<SheetDocument d={d} size="A4" extrasOnly theme="ose" />).toBlob();
  return new Uint8Array(await blob.arrayBuffer());
}

export function downloadBlob(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${name.replace(/[^\w\s-]/g, '').trim().replace(/\s+/g, '_') || 'character'}.pdf`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}
