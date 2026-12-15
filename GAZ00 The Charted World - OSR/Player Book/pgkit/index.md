# The index of the Player's Guide: what a traveler of 1000 AC knows
#
# One entry per line:   Term | names to look for | gloss | home heading (optional)
# - "names to look for" are separated by ";" and matched case-sensitively as whole
#   words (a possessive 's still matches). Leave it empty to look for the Term itself;
#   "-" looks for nothing, so only the home heading's page is listed (for words that
#   are on nearly every page).
# - The home heading is the text of the ## or ### heading chiefly about the entry;
#   the page it starts on prints in bold.
# - A gloss beginning "See " makes a cross-reference with no page numbers.
# - Glosses use only what this book tells players: no secrets from the GM's books.
# build.py reads this file, finds every page each entry appears on, and sets the
# index at the back of the book. Lines starting with # are ignored.

# ---- nations and lands ----
Amaret | Amaret | An old kingdom on the Isle of Daybreak, under Caelanthe's rule since about 500 BC, keeping a faith found nowhere else. | Amaret: its ancient gods
Aurelion, Empire of | Aurelion | The old empire to the east, founded in 0 AC and celebrating its thousandth year. | The nations at a glance
Austrheim | Austrheim | The Fjordland realm whose king still sends out the raiding ships.
Caelanthe, Empire of | Caelanthe | The great sorcerous empire across the sea, where magic is the measure of a person; Aurelion's ancient rival. | Caelanthe: the Lords of Order and the Four Courts
Callowmere, Republic of | Callowmere | The merchant republic, where everything has a price and every faith keeps a temple. | Callowmere
Corallis, Kingdom of | Corallis | A free island kingdom of the Wailani and of convicts' and settlers' heirs, founded 600–602 AC. | Corallis: the akua of the isles
Deepcairn | Deepcairn | The dwarves' mountain kingdom, which counts its years from the Battle of Stonegate Pass.
Five Hollows, the | Five Hollows; Hollows | The halflings' homeland, won back from orcs and dwarves in three Risings and ruled by five Sheriffs.
Fjordlands, the | Fjordlands | The northern realms of Vesthavn, Austrheim and Sundvik, who honor the Norse gods. | The Fjordlands: the Norse gods
Frostholm | Frostholm | A land ravaged by Gorvak's horde and raided by Austrheim, where Empress Seraphine built the fortress city of Caela.
Kesaria | Kesaria | A land of many gods beyond Callowmere, off the western edge of the map.
Kharesh | Kharesh | A distant realm ruled by its priests, off the western edge of the map.
Qasirah, Emirates of | Qasirah | The desert realm of oasis cities and caravans, united by Al-Sahir in 831 AC. | Qasirah: the gods of the Oasis Cities
Saltmere Compact | Saltmere | The island guild-state, founded 691 AC; closed to foreigners from 890 until 991 AC. | Saltmere: the guild faiths
Shattered Reach, the | Shattered Reach | A maze of canyons crowded with orcs, goblins and worse, ruled by King Durgash and his Legion.
Sundvik | Sundvik | The Fjordland realm whose jarls feud without end and unite only against outsiders.
Sylvaine | Sylvaine | The elves' forest kingdom of the Tree of Life, guarded and seldom seen by outsiders.
Tavoruk, Clans of | Tavoruk clans; Clans of Tavoruk; Tavoruk Plateau; Children of Tavoruk | The Children of Tavoruk on their high plateau: the Cave Bear, Antelope, Stallion, Tortoise and Jaguar clans. | The Tavoruk clans: the gods of the clans
Torghul Khanate | Torghul | The horse clans of the steppe, united under Orghai, the Khan of Khans, in 996 AC. | Torghul: the Eternal Sky
Valdren, March of | Valdren | A young frontier march of two uneasy peoples, the Tuath and their Aurelian lords, made in 970 AC. | Valdren: the Old Faith of the Tuath
Veyrecourt, Principalities of | Veyrecourt | The land where only wizards may rule and priests are put to death. | Veyrecourt
Vesthavn | Vesthavn | The Fjordland realm whose king trades with all comers; founded 614 AC.

# ---- places ----
Arcanum of Veyre | Arcanum of Veyre | Veyrecourt's great school of wizardry, built 845–875 AC.
Al-Qasir | Al-Qasir | A city of Qasirah, where Rashid the Lampbearer first preached.
Caela | Caela | Empress Seraphine's fortress city in Frostholm, ruled by her son Lucenne.
Dún Mara | Dún Mara | The Tuath's old chief town. See also Glasshaven.
Eldwood | Eldwood | The forest Thalorien's elves reached about 2100 BC.
Glass Steppe | Glass Steppe | The steppes scorched by the cataclysm of 1700 BC.
Glasshaven | Glasshaven | Valdren's chief city: Dún Mara, renamed when Aurelion took it in 900 AC.
Greyholm | Greyholm | An isle of Saltmere, cleansed of lycanthropes in the Harrowing of 443–445 AC.
Iron Crow Barony | Iron Crow Barony; Baron von Raske | A barony of Valdren, whose baron invaded the Five Hollows in 989 AC and was beaten three times.
Isle of Daybreak | Isle of Daybreak | Amaret's island, across the Sunrise Sea.
Stonegate Pass | Stonegate | Where the dwarves destroyed Queen Mozgra's Great Horde in 492 BC; the dwarves count their years from it.

# ---- peoples ----
Hollowfolk | Hollowfolk; Hollow folk | What halflings call themselves.
Morathine | Morathine | A proud people of wizards who settled Veyrecourt in 395 AC; crushed by Caelanthe in 788 AC.
Northmen | Northmen; Northern | The people of the Fjordlands.
Painted Orcs | Painted Orcs | The orc tribe that worships its dead king Grokhar as its war god.
Pale Lords | Pale Lords; Ys-Morath | The cold, beautiful race that ruled the north from Ys-Morath before history, until fire fell from the sky. | Before history: the Pale Lords of Ys-Morath
Sabuti | Sabuti | The jackal-headed people who ruled the Tuath from about 1400 BC.
Sahruni | Sahruni | The old desert people of Qasirah.
Shadow elves | shadow elves; shadow elf | Elves of the deep caverns beneath the Shattered Reach, seldom seen above.
Tuath | Tuath | The old people of Valdren, the people of the Hound; the Aurelians call them Tuathians. | Valdren: the Old Faith of the Tuath
Wailani | Wailani | The people of Corallis whose ancestors have lived there since before history.
Xocani | Xocani | A southern people whose priests are said to serve Tezcatlipoca.

# ---- people ----
Al-Sahir | Al-Sahir | Idris Al-Sahir, who united the desert tribes and founded the Emirates of Qasirah (831 AC); his death was announced in 900 AC.
Andrion | Andrion | The general crowned first Emperor of Aurelion in 0 AC.
Aurek Valdren III | Aurek | Duke of the March of Valdren since 970 AC.
Cassian Marcellan | Cassian | Andrion's partner in the revolt of 2 BC, said to have been driven mad by Caelanthine magic.
Cú Chulainn | Cú Chulainn; Hound | The Hound, hero of *The Song of the Hound*, who the Tuath believe comes to their aid in their darkest hours; takes clerics, who must be Lawful.
Durgash | Durgash | King of the Shattered Reach since 975 AC, and maker of its Legion.
Galerius I | Galerius | Emperor of Aurelion: the gladiator who drove out Caelanthe in 959–962 AC.
Gorvak | Gorvak | King of the first Great Horde (1725–1709 BC).
Gundo the Clanless | Gundo | The halflings' first Sheriff (609 BC).
Lord Veyre | Lord Veyre | Founder of the Republic of Veyrecourt (829 AC).
Livia the Justiciar | Livia | Andrion's widow, who made every free subject of Aurelion a citizen and founded the Senate (20 AC).
Maldred | Maldred | The founder of Saltmere's first colony, who the Maldredists say vanished promising to return. See also Maldredism.
Orghai Khan | Orghai | The Khan of Khans of the Torghul since 996 AC.
Oren Ventrel | Oren Ventrel | Ruling guild master of Saltmere since 989 AC, who reopened its borders.
Rashid the Lampbearer | Rashid | The vanished preacher of the Path of the Lamp (c. 970 AC).
Seraphine the Wise | Seraphine | Empress of Caelanthe.
Sorrindel | Sorrindel | Acclaimed king of Sylvaine in 700 BC; gave up the throne in 350 BC, and the elves believe he joined Thalorien among the gods.
Thalorien | Thalorien | The elf who led his people north and planted the first Tree of Life (1800 BC); the elves believe he became a god.

# ---- gods and faiths ----
Aelvorn | Aelvorn | The shadow elves' own god, the Light Below.
Akua | akua | The gods of Corallis's Wailani, served by the kahuna. | Corallis: the akua of the isles
Arawn | Arawn | Lord of the Tuath's dead (C); one of the three Tuath gods who take clerics.
Athena | Athena | Aurelian goddess of wisdom and skilled war (L); patron of the legions.
Aurelian gods | Aurelian gods; gods of Olympus | The gods of Olympus, honored in Aurelion, by Valdren's Aurelians and officially in Saltmere. | Aurelion and Valdren's Aurelians: the Aurelian gods
Laevenar Larethian | Laevenar | Creator of the elves (N).
Dagda | Dagda | The Good God (N), chief of the Tuath's gods.
Diancecht | Diancecht | Tuath god of healing (L), whose clerics must be Lawful.
Ilvane | Ilvane | The Even Hand (L), chief of Caelanthe's Lords of Order.
Erlik Khan | Erlik Khan | The Judge Below (C): the Torghul lord of the dead and the debts of the soul.
Eternal Sky | Eternal Sky; Eternal Blue Sky | The Torghul faith, led by Tengri, the Eternal Blue Sky. | Torghul: the Eternal Sky
Gods of Amaret | gods of Amaret | Ra, Thoth, Osiris, Isis, Anubis and the rest, who Amaret's priests say came from a homeland across the sea. | Amaret: its ancient gods
Gods of the Oasis Cities | Oasis Cities | Bel, Allat, Manat and the other gods of Qasirah's ancient temples. | Qasirah: the gods of the Oasis Cities
Vashnak | Vashnak | The one-eyed god of the orcs (C).
Hades | Hades | Aurelian god of the underworld (L). See also Mysteries of Hades.
Halls of the Founders | Halls of the Founders | Veyrecourt's halls honoring its founding wizards; they grant no spells.
Hermes | Hermes | Aurelian god of merchants and thieves (N), favored in Callowmere.
Kahuna | kahuna | The priests of the akua in Corallis.
Lampkeepers | lampkeepers; lampkeeper | The Path of the Lamp's clerics, who draw their power from the Lamp, not a god. | Qasirah: the gods of the Oasis Cities
Ixmorra | Ixmorra | The Ixmorra, enemy of the elven gods.
Chaos Lords | Qoreth; Yeshkaru; Ulmeth | Dark powers some wizard-princes of Veyrecourt are whispered to bargain with.
Lords of Order | Lords of Order | Caelanthe's chief faith, led by Ilvane. | Caelanthe: the Lords of Order and the Four Courts
Maldredism | Maldredism | A faith of Saltmere's poorer islands (L), awaiting Maldred's return.
Thrunvald | Thrunvald | The Anvilfather (L), maker of the dwarves.
Mysteries of Hades | Mysteries of Hades | Hades' initiates, who hunt the undead.
Norse gods | Norse gods | Odin, Thor, Tyr and the gods of the Fjordlands. | The Fjordlands: the Norse gods
Odin | Odin | The All-Father (L): rulership, wisdom and the honored dead.
Old Faith | Old Faith | The Tuath's faith in the Celtic gods, kept by druids; Aurelian officials call it the Church of Tuathia. | Valdren: the Old Faith of the Tuath
Path of the Lamp | Path of the Lamp; the Lamp | Rashid the Lampbearer's teaching that the gods are powers, not masters; the temples call it heresy. | Qasirah: the gods of the Oasis Cities
Poseidon | Poseidon | Aurelian god of the sea (N), patron of the fleet.
Quetzalcoatl | Quetzalcoatl; Law-Giver | The Law-Giver (L), honored by the Tavoruk clans and the southern jungle peoples.
Set | Set | Amaret's god of evil and the night (C), long forbidden; the pharaoh reopened a temple of his last year.
Tavoruk | Tavoruk | The ruler who, the clans tell, led them to the plateau and raised it (c. 800 BC); they believe he became a god. | The Tavoruk clans: the gods of the clans
Tenggeri | tenggeri | The Torghul sky spirits: fifty-five kindly in the west, forty-four cruel in the east.
Tezcatlipoca | Tezcatlipoca; Smoking Mirror | The Smoking Mirror (C), god of treachery and night.
Thor | Thor | Norse god of thunder and the common folk (N); the giants' enemy.
Thoth | Thoth | Amaret's god of knowledge and its patron (N).
Tyche | Tyche | Aurelian goddess of luck (N).
Ülgen | Ülgen | Torghul god of the upper world, goodness and healing (L).
Odalie | Odalie | The Provider and Protector (L), goddess of the halflings.

# ---- history ----
Crowning, the | Crowning | The crowning of Andrion, first Emperor of Aurelion, in 0 AC; years are counted AC (After Crowning) and BC.
Great Charter | Great Charter | The founding of Callowmere's Merchants' Council and Chancellor (927–934 AC).
Great Horde | Great Horde | The humanoid hordes of King Gorvak (1725 BC) and Queen Mozgra (493 BC).
Harrowing of Greyholm | Harrowing | The cleansing of Greyholm's lycanthropes (443–445 AC).
Risings | Rising; Risings | The halflings' three risings against their conquerors (965, 912 and 744 BC).
Song of the Hound, The | Song of the Hound | The Tuath's great song of Cú Chulainn and the Ford of the Bolga (1000 BC), kept by their druids.
War of the Gods | War of the Gods | The age, some three thousand years before the Crowning, when fire fell from the sky and the gods chained the things beneath the world. | How the world began
Years of Shame | Years of Shame | When Veyrecourt blamed and hunted its dwarves for the plague of 802–803 AC.

# ---- rules and everyday terms ----
Aurelian (tongue) | - | The common tongue of trade and travel: the "Common" of the rules. | Coins and tongues
Aurelian calendar | Aurelian calendar | Twelve months of 28 days, counted from the Crowning. | The calendar
Böö and udgan | böö; udgan | Torghul shamans: men are böö, women udgan. | The Torghul shaman
Coins | - | 1 gp = 10 sp = 100 cp, struck to the same weights everywhere. | Coins and tongues
Druids | druids; druid | Priests of the Old Faith, tending the Tuath's sacred groves; outlawed in Veyrecourt.
Homelands | - | Where your character was born, and what that means. | Homelands of the Charted World
Mundanes | mundanes | Caelanthines born without the gift of magic, who serve those with it.
Shaman | shaman; shamans | Priests of the Torghul and the Tavoruk clans; a druid variant. | Appendix: The Shaman
Sheriffs | Sheriff; Sheriffs | The five who rule the Five Hollows in council.
Tree of Life | Tree of Life | The heart of Sylvaine, first planted by Thalorien.
Trial of the Fire Mountain | Trial of the Fire Mountain | The yearly contest that chooses Corallis's Fire-King and Fire-Queen (since 867 AC).
Tengri | Tengri | The Eternal Blue Sky, chief god of the Torghul (L). | Torghul: the Eternal Sky
Zeus | Zeus | King of the Aurelian gods (N). | Aurelion and Valdren's Aurelians: the Aurelian gods
Hound, the | | See Cú Chulainn.
Elves | - | The elves of Sylvaine, of Valdren (the Larrani and the Ithiel), of Veyrecourt, Saltmere, Callowmere and Caelanthe, and their gods; see also Sylvaine. | The demihumans and humanoids
Dwarves | - | The dwarves of Deepcairn and its holds, and their gods; see also Deepcairn. | The demihumans and humanoids
Halflings | | See Hollowfolk.

# ---- added 2026-12-05 (fresh-eyes review) ----
Hesper Cadwell | Hesper Cadwell | Merchant-prince of Saltmere, whose *Ledger of the Charted World* gives the chapters their opening words. | Welcome to the Charted World
Elowan | Elowan | Veyrecourt's elven principality. | Homelands of the Charted World
Larrani | Larrani | The elf clan of Valdren's middle forests. | Classes in the Charted World
Ithiel | Ithiel | The elf clan of Valdren's Gloamwood, seldom seen. | Classes in the Charted World
Clann Mara | Clann Mara | The old ruling clan of Dún Mara, now Glasshaven. | Names of the Charted World
Dún Laoch | Dún Laoch | Cú Chulainn's city, in the Song of the Hound. | The early peoples (to 1000 BC)
Scáthach | Scáthach | Warrior-queen of Dún Scáith, a god of the Old Faith (N). | Valdren: the Old Faith of the Tuath
Master of the Hunt | Master of the Hunt | Leader of the Wild Hunt, a god of the Old Faith (N). | Valdren: the Old Faith of the Tuath
Lugh | Lugh | The Old Faith's god of skill, craft and kingship (N). | Valdren: the Old Faith of the Tuath
Irzhaldan | Irzhaldan | The Caelanthine wizard who made Veyrecourt a dominion (786–788 AC). | 500–900 AC
Skaldmark Freeholds | Skaldmark | The northern freeholds the Torghul Horde attacked in 919–926 AC. | 900–1000 AC, the modern age
Hjartar League | Hjartar League | The league of Sundvik's jarls. | The nations at a glance
Ashkarun | Ashkarun | The Queen of the Ember Court, ruler of fire (N), whose worship Caelanthe counts as heresy. | Caelanthe: the Lords of Order and the Four Courts
Anemar | Anemar | The Quiet Wind, ruler of the air court (N). | Caelanthe: the Lords of Order and the Four Courts
Hel | Hel | The Norse goddess of the dead who do not fall in battle (C). | The Fjordlands: the Norse gods
Mictlantecuhtli | Mictlantecuhtli | The southern lord of the dead (C). | The south
Southern Wilds | Southern Wilds | The lands of the southern continent Caelanthe began conquering in 990 AC. | 900–1000 AC, the modern age
Slobbertusk | Slobbertusk | The orc chief who united the Shattered Reach and sacked Coldbridge (500–527 AC). | 500–900 AC
Iriel | Iriel | King of the elves of Sylvaine. | The nations at a glance
Thorvast XV | Thorvast XV | King of the dwarves of Deepcairn. | The nations at a glance
Nebkharu XXIII | Nebkharu | Pharaoh of Amaret, under Caelanthine rule. | The nations at a glance
Ilthenor | Ilthenor | King of the shadow elves. | The nations at a glance
Sigurd Ragnvaldsson | Sigurd Ragnvaldsson | King of Vesthavn. | The nations at a glance
Ulfar Ironbrow | Ulfar Ironbrow | King of Austrheim. | The nations at a glance
Benedict Marrow | Benedict Marrow | Chancellor of the Republic of Callowmere. | The nations at a glance
Nasir al-Hakim | Nasir al-Hakim | Sultan of Qasirah. | The nations at a glance
