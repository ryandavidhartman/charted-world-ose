// The Charted World character record sheet: two pages laid out like the official OSE record
// sheet (tabbed fields, abilities beside saves, combat, the attack matrix, a side column of
// encounters, movement and skills; then equipment, treasure, coins and experience), drawn in
// the books' house style: cream paper, dark red tabs, Uncial headings, EB Garamond.
// Fonts are registered by pdf.tsx, which renders these pages.
import { Page, StyleSheet, Text, View } from '@react-pdf/renderer';
import type { ReactNode } from 'react';
import type { SheetData } from './lib/sheet';

const RED = '#8b1a1a', INK = '#1c1712', PAPER = '#fbf6ea', FILL = '#fffdf7', MUTED = '#6b5d4b';
const W = 556;            // content width on US Letter with 28pt margins
const SIDE = 160;         // the right-hand column
const MAIN = W - SIDE - 12;
const HALF = (MAIN - 10) / 2;

const s = StyleSheet.create({
  page: { backgroundColor: PAPER, color: INK, fontFamily: 'EBG', fontSize: 9, paddingHorizontal: 28, paddingTop: 24, paddingBottom: 30 },
  h: { fontFamily: 'Uncial', color: RED, fontSize: 13.5, marginTop: 7, marginBottom: 3 },
  hRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' },
  hNote: { fontStyle: 'italic', fontSize: 7.2, color: MUTED, textAlign: 'right', marginBottom: 4, lineHeight: 1.15 },
  field: { flexDirection: 'row', marginBottom: 3.5 },
  tab: { backgroundColor: RED, justifyContent: 'center', paddingHorizontal: 4 },
  tabText: { color: PAPER, fontWeight: 'bold', fontSize: 8.5 },
  box: { border: `1pt solid ${INK}`, backgroundColor: FILL, justifyContent: 'center', paddingHorizontal: 4 },
  val: { fontSize: 10 },
  bigVal: { fontWeight: 'bold', fontSize: 13, textAlign: 'center' },
  desc: { flex: 1, justifyContent: 'center', paddingLeft: 5 },
  descText: { fontStyle: 'italic', fontSize: 7.6, lineHeight: 1.15 },
  caption: { fontStyle: 'italic', fontSize: 7.4, color: MUTED, marginTop: 1 },
  panel: { border: `1pt solid ${INK}`, backgroundColor: FILL, padding: 6 },
  line: { marginBottom: 2 },
  bullet: { flexDirection: 'row', marginBottom: 1.6 },
  foot: { position: 'absolute', bottom: 14, left: 28, right: 28, flexDirection: 'row', justifyContent: 'space-between', fontSize: 7.5, fontStyle: 'italic', color: MUTED },
});

/** A red tab with its value box, and an optional italic description beside it. */
function Field({ label, value, tabW = 30, boxW, h = 17, big, desc, children }: {
  label: string; value?: string; tabW?: number; boxW?: number; h?: number; big?: boolean; desc?: string; children?: ReactNode;
}) {
  return (
    <View style={[s.field, { height: h }]}>
      <View style={[s.tab, { width: tabW }]}><Text style={s.tabText}>{label}</Text></View>
      <View style={[s.box, boxW ? { width: boxW } : { flex: 1 }]}>
        {children ?? <Text style={big ? s.bigVal : s.val}>{value ?? ''}</Text>}
      </View>
      {desc !== undefined ? <View style={s.desc}><Text style={s.descText}>{desc}</Text></View> : null}
    </View>
  );
}
function H({ children, note, w }: { children: string; note?: string; w?: number }) {
  return (
    <View style={[s.hRow, w ? { width: w } : {}]}>
      <Text style={s.h}>{children}</Text>
      {note ? <Text style={[s.hNote, { maxWidth: (w ?? MAIN) * 0.55 }]}>{note}</Text> : null}
    </View>
  );
}
function Foot({ page }: { page: string }) {
  return <View style={s.foot} fixed><Text>The Charted World · character record sheet · {page}</Text><Text>For use with Old-School Essentials</Text></View>;
}
const ABBR: Record<string, string> = { STR: 'STR', INT: 'INT', WIS: 'WIS', DEX: 'DEX', CON: 'CON', CHA: 'CHA' };
const SAVE_TABS = ['D', 'W', 'P', 'B', 'S'];
const SAVE_DESC = ['Death, poison', 'Magic wands', 'Paralysis, petrification', 'Breath attacks', 'Spells, rods, staves'];
const SKILL_TABS: Record<string, string> = {
  'Listen at door': 'LD', 'Find secret door': 'SD', 'Find room trap': 'FT', 'Open stuck door': 'OD', 'Forage / hunt': 'FG',
};

/** Page 1: identity, abilities, saves, combat, attacks; the side column of encounters, movement, skills, languages. */
function FrontPage({ d, size }: { d: SheetData; size: 'LETTER' | 'A4' }) {
  const thac = Array.from({ length: 10 }, (_, k) => 9 - k);   // AC 9 … 0
  return (
    <Page size={size} style={s.page}>
      {/* identity and masthead */}
      <View style={{ flexDirection: 'row', gap: 10 }}>
        <View style={{ width: HALF }}>
          <Field label="Name" tabW={40} value={d.name} />
          <Field label="Race" tabW={40} value={d.race} />
          <Field label="Class" tabW={40} value={d.className} />
        </View>
        <View style={{ width: HALF }}>
          <Field label="Home" tabW={40} value={d.homeland} />
          <Field label="Level" tabW={40} value={String(d.level)} />
          <Field label="Align" tabW={40} value={d.alignment === '—' ? '' : d.alignment} />
        </View>
        <View style={{ width: SIDE, marginLeft: 2, alignItems: 'center', justifyContent: 'center', borderBottom: `1.5pt solid ${RED}`, paddingBottom: 4 }}>
          <Text style={{ fontFamily: 'Uncial', color: RED, fontSize: 19 }}>The Charted</Text>
          <Text style={{ fontFamily: 'Uncial', color: RED, fontSize: 19, marginTop: -2 }}>World</Text>
          <Text style={{ fontSize: 7.2, letterSpacing: 1.6, marginTop: 2 }}>CHARACTER RECORD SHEET</Text>
        </View>
      </View>

      <View style={{ flexDirection: 'row', gap: 12 }}>
        {/* main column */}
        <View style={{ width: MAIN }}>
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <View style={{ width: HALF }}>
              <H w={HALF}>Ability scores</H>
              {d.abilities.map((a) => (
                <Field key={a.key} label={ABBR[a.key]} boxW={40} h={22} big value={a.score ? String(a.score) : ''}
                  desc={a.mod ? `${a.mod} · ${a.note}` : a.note} />
              ))}
              <Text style={s.caption}>Ability check: roll under or equal on 1d20</Text>
            </View>
            <View style={{ width: HALF }}>
              <H w={HALF}>Saving throws</H>
              {SAVE_TABS.map((t, i) => (
                <Field key={t} label={t} tabW={22} boxW={40} h={22} big value={d.saves[i] ? String(d.saves[i].value) : ''} desc={SAVE_DESC[i]} />
              ))}
              <Field label="±" tabW={22} boxW={40} h={22} big value={d.mods.magic} desc="WIS modifier to saves against magic" />
              <Text style={s.caption}>Saving throw: roll over or equal on 1d20</Text>
            </View>
          </View>

          <H>Combat</H>
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <View style={{ width: HALF }}>
              <Field label="HP" h={40} boxW={64} desc={`Hit points; ${d.hitDie}`}><Text style={[s.bigVal, { fontSize: 18 }]}>{d.hp}</Text></Field>
              <Field label="AC" h={40} boxW={64} desc={`Armour Class: ${d.acDesc}`}><Text style={[s.bigVal, { fontSize: 15 }]}>{d.ac}</Text></Field>
            </View>
            <View style={{ width: HALF }}>
              <Field label="±" tabW={22} boxW={40} h={19} value={d.mods.con} desc="CON modifier to hit points, per die" />
              <Field label="Un" tabW={22} boxW={56} h={19} value={d.unarmouredAc} desc="Unarmoured AC: 9 [10], with DEX" />
              <Field label="±" tabW={22} boxW={40} h={19} value={d.mods.dexAc} desc="DEX modifier to Armour Class" />
              <Field label="Mx" tabW={22} boxW={40} h={19} value={d.hp} desc="Maximum hit points" />
            </View>
          </View>

          <H note="Use the attack bonus (ascending AC) or the matrix (descending AC), as your DM prefers.">Attack rolls</H>
          <View style={{ flexDirection: 'row', gap: 10 }}>
            {[['Mel', d.mods.melee, 'STR modifier to melee attack and damage'], ['Mis', d.mods.missile, 'DEX modifier to missile attacks'], ['AB', d.attackBonus, 'Attack bonus (ascending AC)']].map(([l, v, t]) => (
              <View key={l} style={{ flex: 1 }}>
                <Field label={l} tabW={26} h={19} value={v} />
                <Text style={[s.caption, { marginTop: -1 }]}>{t}</Text>
              </View>
            ))}
          </View>
          <View style={{ flexDirection: 'row', marginTop: 5 }}>
            {thac.map((ac) => (
              <View key={ac} style={{ flex: 1, flexDirection: 'row', height: 19, marginRight: ac ? 2 : 0 }}>
                <View style={[s.tab, { width: 13, paddingHorizontal: 0, alignItems: 'center' }]}><Text style={s.tabText}>{ac}</Text></View>
                <View style={[s.box, { flex: 1, alignItems: 'center', paddingHorizontal: 0 }]}><Text style={s.val}>{Math.min(20, Math.max(2, d.thac0Num - ac))}</Text></View>
              </View>
            ))}
          </View>
          <Text style={s.caption}>Descending AC: roll the number under the target’s Armour Class to hit. THAC0 {d.thac0}.</Text>

          <H note="Class and race abilities, weapons and armour allowed">Abilities, skills, weapons</H>
          <View style={[s.panel, { minHeight: 120 }]}>
            {[`Armour: ${d.armour}.`, ...d.abilitiesText, ...(d.caster ? [`Spells: ${d.spellsPerDay}. See the spell sheet.`] : [])].map((t, i) => (
              <View key={i} style={s.bullet}><Text style={{ width: 8, color: RED }}>•</Text><Text style={{ flex: 1, fontSize: 8.3, lineHeight: 1.2 }}>{t}</Text></View>
            ))}
          </View>
        </View>

        {/* side column */}
        <View style={{ width: SIDE }}>
          <H w={SIDE}>Homeland and faith</H>
          <View style={[s.panel, { minHeight: 132 }]}>
            <Text style={[s.line, { fontWeight: 'bold' }]}>{d.homeland}</Text>
            {d.people !== '—' && !d.homeland.toLowerCase().includes(d.people.toLowerCase().replace(/^the /, '')) ? <Text style={s.line}>{d.people}</Text> : null}
            {d.faith !== '—' ? <Text style={s.line}>{d.faith}</Text> : null}
            {d.god !== '—' ? <Text style={s.line}>Serves {d.god}</Text> : null}
            {d.favored ? <Text style={[s.line, s.descText]}>Favored weapon: {d.favored}</Text> : null}
            {d.oath ? <Text style={[s.line, s.descText, { marginTop: 3 }]}>“{d.oath}”</Text> : null}
          </View>
          <Text style={s.caption}>Room for a portrait, symbol or description</Text>

          <H w={SIDE}>Encounters</H>
          <Field label="Init" tabW={28} boxW={34} h={20} value={d.mods.init} desc="DEX modifier to initiative (optional rule)" />
          <Field label="±" tabW={28} boxW={34} h={20} value={d.mods.reactions} desc="CHA modifier to reaction rolls" />

          <H w={SIDE}>Movement</H>
          <Field label="Ex" tabW={28} boxW={34} h={20} value={`${d.move.base}′`} desc="Exploration: feet a turn" />
          <Field label="En" tabW={28} boxW={34} h={20} value={`${d.move.encounter}′`} desc="Encounter: feet a round" />
          <Field label="Ov" tabW={28} boxW={34} h={20} value={String(d.move.overland)} desc="Overland: miles a day" />

          <H w={SIDE}>Adventuring skills</H>
          {d.skills.map((x) => (
            <Field key={x.name} label={SKILL_TABS[x.name] ?? '·'} tabW={28} boxW={50} h={20} value={x.value} desc={x.name} />
          ))}

          <H w={SIDE}>Languages</H>
          <View style={[s.panel, { minHeight: 54 }]}>
            <Text style={{ fontSize: 8.3, lineHeight: 1.2 }}>{d.languages.join(', ')}</Text>
            <Text style={[s.descText, { marginTop: 3 }]}>{d.literacy}</Text>
          </View>
        </View>
      </View>
      <Foot page="front" />
    </Page>
  );
}

/** Page 2: equipment, weapons and armour, magic items, treasure, notes, coins, encumbrance, experience. */
function BackPage({ d, size }: { d: SheetData; size: 'LETTER' | 'A4' }) {
  const box = (h: number, children?: ReactNode) => <View style={[s.panel, { height: h }]}>{children}</View>;
  const lines = (xs: string[]) => xs.map((t, i) => <Text key={i} style={[s.line, { fontSize: 8.8 }]}>{t}</Text>);
  return (
    <Page size={size} style={s.page}>
      <View style={{ flexDirection: 'row', gap: 12 }}>
        <View style={{ width: MAIN }}>
          <H>Equipment</H>
          {box(205, lines(d.gear.length ? d.gear : []))}
          <H>Magic items</H>
          {box(160)}
          <H note="Spells, mounts, retainers, places explored, clues">Other notes</H>
          {box(196, <>
            {d.caster ? <Text style={[s.line, { fontSize: 8.8 }]}>Spells: {d.spellsPerDay} (see the spell sheet).</Text> : null}
            {d.notes ? <Text style={{ fontSize: 8.8 }}>{d.notes}</Text> : null}
          </>)}
        </View>
        <View style={{ width: SIDE }}>
          <H w={SIDE}>Arms and armour</H>
          {box(205, <>
            {d.weapons.map((w) => <Text key={w.name} style={[s.line, { fontSize: 8.8 }]}><Text style={{ fontWeight: 'bold' }}>{w.name}</Text>: {w.damage}; {w.qualities.toLowerCase()}</Text>)}
            {d.acDesc && d.acDesc !== 'No armour' ? <Text style={[s.line, { fontSize: 8.8 }]}><Text style={{ fontWeight: 'bold' }}>{d.acDesc}</Text>: AC {d.ac}</Text> : null}
          </>)}
          <H w={SIDE}>Treasure</H>
          {box(160)}
          <H w={SIDE}>Coins</H>
          {['PP', 'GP', 'EP', 'SP', 'CP'].map((c) => <Field key={c} label={c} tabW={26} h={18} value={c === 'GP' ? d.gp : ''} />)}
          <Text style={[s.caption, { marginTop: -1 }]}>1 pp = 5 gp; 1 gp = 2 ep = 10 sp = 100 cp</Text>
          <H w={SIDE} note="Optional rule">Encumbrance</H>
          <Field label="TR" tabW={26} boxW={46} h={18} value={d.enc ? String(d.enc.tr) : ''} desc="Treasure and coins" />
          <Field label="EQ" tabW={26} boxW={46} h={18} value={d.enc ? String(d.enc.eq) : ''} desc="Weapons, armour, gear" />
          <Field label="Σ" tabW={26} boxW={46} h={18} value={d.enc ? String(d.enc.total) : ''} desc="Total carried (max 1,600)" />
        </View>
      </View>
      <View style={{ flexDirection: 'row', gap: 12, marginTop: 8 }}>
        <View style={{ width: MAIN, flexDirection: 'row', gap: 10 }}>
          <View style={{ width: HALF }}><Field label="XP" tabW={30} h={30} desc="Experience points"><Text style={[s.bigVal, { textAlign: 'left' }]}>{d.xp}</Text></Field></View>
          <View style={{ width: HALF }}>
            <Field label="Next" tabW={32} h={18} value={d.xpNext} desc={d.xpNext ? `XP for level ${d.level + 1}` : 'Maximum level reached'} />
            <Field label="%" tabW={32} h={18} value={d.xpBonus === '—' ? '' : d.xpBonus} desc="Prime requisite bonus to XP" />
          </View>
        </View>
        <View style={{ width: SIDE }}>
          <Field label="Max" tabW={30} h={18} boxW={34} value={String(d.maxLevel || '')} desc="Highest level you can reach" />
        </View>
      </View>
      <Foot page="back" />
    </Page>
  );
}

export function RecordPages({ d, size }: { d: SheetData; size: 'LETTER' | 'A4' }) {
  return <><FrontPage d={d} size={size} /><BackPage d={d} size={size} /></>;
}
