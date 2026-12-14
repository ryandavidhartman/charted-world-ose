// OSE Player's Book (2026) tables, extracted from the book's text by a one-off script during development:
// level progression for each Classic class, and every cleric, druid, illusionist and magic-user spell with its
// duration, range and page. Checked against the book's counts (34 cleric, 34 druid, 72 illusionist, 72 magic-user spells).
export const PROGRESSION = {"Cleric": [{"level": 1, "xp": 0, "hd": "1", "thac0": 19, "attackBonus": 0, "saves": [11, 12, 14, 16, 15], "spells": [0, 0, 0, 0, 0]}, {"level": 2, "xp": 1500, "hd": "2", "thac0": 19, "attackBonus": 0, "saves": [11, 12, 14, 16, 15], "spells": [1, 0, 0, 0, 0]}, {"level": 3, "xp": 3000, "hd": "3", "thac0": 19, "attackBonus": 0, "saves": [11, 12, 14, 16, 15], "spells": [2, 0, 0, 0, 0]}, {"level": 4, "xp": 6000, "hd": "4", "thac0": 19, "attackBonus": 0, "saves": [11, 12, 14, 16, 15], "spells": [2, 1, 0, 0, 0]}, {"level": 5, "xp": 12000, "hd": "5", "thac0": 17, "attackBonus": 2, "saves": [9, 10, 12, 14, 12], "spells": [2, 2, 0, 0, 0]}, {"level": 6, "xp": 25000, "hd": "6", "thac0": 17, "attackBonus": 2, "saves": [9, 10, 12, 14, 12], "spells": [2, 2, 1, 1, 0]}, {"level": 7, "xp": 50000, "hd": "7", "thac0": 17, "attackBonus": 2, "saves": [9, 10, 12, 14, 12], "spells": [2, 2, 2, 1, 1]}, {"level": 8, "xp": 100000, "hd": "8", "thac0": 17, "attackBonus": 2, "saves": [9, 10, 12, 14, 12], "spells": [3, 3, 2, 2, 1]}, {"level": 9, "xp": 200000, "hd": "9", "thac0": 14, "attackBonus": 5, "saves": [6, 7, 9, 11, 9], "spells": [3, 3, 3, 2, 2]}, {"level": 10, "xp": 300000, "hd": "9+1*", "thac0": 14, "attackBonus": 5, "saves": [6, 7, 9, 11, 9], "spells": [4, 4, 3, 3, 2]}, {"level": 11, "xp": 400000, "hd": "9+2*", "thac0": 14, "attackBonus": 5, "saves": [6, 7, 9, 11, 9], "spells": [4, 4, 4, 3, 3]}, {"level": 12, "xp": 500000, "hd": "9+3*", "thac0": 14, "attackBonus": 5, "saves": [6, 7, 9, 11, 9], "spells": [5, 5, 4, 4, 3]}, {"level": 13, "xp": 600000, "hd": "9+4*", "thac0": 12, "attackBonus": 7, "saves": [3, 5, 7, 8, 7], "spells": [5, 5, 5, 4, 4]}, {"level": 14, "xp": 700000, "hd": "9+5*", "thac0": 12, "attackBonus": 7, "saves": [3, 5, 7, 8, 7], "spells": [6, 5, 5, 5, 4]}], "Druid": [{"level": 1, "xp": 0, "hd": "1", "thac0": 19, "attackBonus": 0, "saves": [11, 12, 14, 16, 15], "spells": [1, 0, 0, 0, 0]}, {"level": 2, "xp": 2000, "hd": "2", "thac0": 19, "attackBonus": 0, "saves": [11, 12, 14, 16, 15], "spells": [2, 0, 0, 0, 0]}, {"level": 3, "xp": 4000, "hd": "3", "thac0": 19, "attackBonus": 0, "saves": [11, 12, 14, 16, 15], "spells": [2, 1, 0, 0, 0]}, {"level": 4, "xp": 7500, "hd": "4", "thac0": 19, "attackBonus": 0, "saves": [11, 12, 14, 16, 15], "spells": [2, 2, 0, 0, 0]}, {"level": 5, "xp": 12500, "hd": "5", "thac0": 17, "attackBonus": 2, "saves": [9, 10, 12, 14, 12], "spells": [2, 2, 1, 1, 0]}, {"level": 6, "xp": 20000, "hd": "6", "thac0": 17, "attackBonus": 2, "saves": [9, 10, 12, 14, 12], "spells": [2, 2, 2, 1, 1]}, {"level": 7, "xp": 35000, "hd": "7", "thac0": 17, "attackBonus": 2, "saves": [9, 10, 12, 14, 12], "spells": [3, 3, 2, 2, 1]}, {"level": 8, "xp": 60000, "hd": "8", "thac0": 17, "attackBonus": 2, "saves": [9, 10, 12, 14, 12], "spells": [3, 3, 3, 2, 2]}, {"level": 9, "xp": 90000, "hd": "9", "thac0": 14, "attackBonus": 5, "saves": [6, 7, 9, 11, 9], "spells": [4, 4, 3, 3, 2]}, {"level": 10, "xp": 125000, "hd": "9+1*", "thac0": 14, "attackBonus": 5, "saves": [6, 7, 9, 11, 9], "spells": [4, 4, 4, 3, 3]}, {"level": 11, "xp": 200000, "hd": "9+2*", "thac0": 14, "attackBonus": 5, "saves": [6, 7, 9, 11, 9], "spells": [5, 5, 4, 4, 3]}, {"level": 12, "xp": 300000, "hd": "9+3*", "thac0": 14, "attackBonus": 5, "saves": [6, 7, 9, 11, 9], "spells": [5, 5, 5, 4, 4]}, {"level": 13, "xp": 750000, "hd": "9+4*", "thac0": 12, "attackBonus": 7, "saves": [3, 5, 7, 8, 7], "spells": [6, 5, 5, 5, 4]}, {"level": 14, "xp": 1500000, "hd": "9+5*", "thac0": 12, "attackBonus": 7, "saves": [3, 5, 7, 8, 7], "spells": [6, 6, 5, 5, 5]}], "Fighter": [{"level": 1, "xp": 0, "hd": "1", "thac0": 19, "attackBonus": 0, "saves": [12, 13, 14, 15, 16], "spells": []}, {"level": 2, "xp": 2000, "hd": "2", "thac0": 19, "attackBonus": 0, "saves": [12, 13, 14, 15, 16], "spells": []}, {"level": 3, "xp": 4000, "hd": "3", "thac0": 19, "attackBonus": 0, "saves": [12, 13, 14, 15, 16], "spells": []}, {"level": 4, "xp": 8000, "hd": "4", "thac0": 17, "attackBonus": 2, "saves": [10, 11, 12, 13, 14], "spells": []}, {"level": 5, "xp": 16000, "hd": "5", "thac0": 17, "attackBonus": 2, "saves": [10, 11, 12, 13, 14], "spells": []}, {"level": 6, "xp": 32000, "hd": "6", "thac0": 17, "attackBonus": 2, "saves": [10, 11, 12, 13, 14], "spells": []}, {"level": 7, "xp": 64000, "hd": "7", "thac0": 14, "attackBonus": 5, "saves": [8, 9, 10, 10, 12], "spells": []}, {"level": 8, "xp": 120000, "hd": "8", "thac0": 14, "attackBonus": 5, "saves": [8, 9, 10, 10, 12], "spells": []}, {"level": 9, "xp": 240000, "hd": "9", "thac0": 14, "attackBonus": 5, "saves": [8, 9, 10, 10, 12], "spells": []}, {"level": 10, "xp": 360000, "hd": "9+2*", "thac0": 12, "attackBonus": 7, "saves": [6, 7, 8, 8, 10], "spells": []}, {"level": 11, "xp": 480000, "hd": "9+4*", "thac0": 12, "attackBonus": 7, "saves": [6, 7, 8, 8, 10], "spells": []}, {"level": 12, "xp": 600000, "hd": "9+6*", "thac0": 12, "attackBonus": 7, "saves": [6, 7, 8, 8, 10], "spells": []}, {"level": 13, "xp": 720000, "hd": "9+8*", "thac0": 10, "attackBonus": 9, "saves": [4, 5, 6, 5, 8], "spells": []}, {"level": 14, "xp": 840000, "hd": "9+10*", "thac0": 10, "attackBonus": 9, "saves": [4, 5, 6, 5, 8], "spells": []}], "Magic-User": [{"level": 1, "xp": 0, "hd": "1", "thac0": 19, "attackBonus": 0, "saves": [13, 14, 13, 16, 15], "spells": [1, 0, 0, 0, 0, 0]}, {"level": 2, "xp": 2500, "hd": "2", "thac0": 19, "attackBonus": 0, "saves": [13, 14, 13, 16, 15], "spells": [2, 0, 0, 0, 0, 0]}, {"level": 3, "xp": 5000, "hd": "3", "thac0": 19, "attackBonus": 0, "saves": [13, 14, 13, 16, 15], "spells": [2, 1, 0, 0, 0, 0]}, {"level": 4, "xp": 10000, "hd": "4", "thac0": 19, "attackBonus": 0, "saves": [13, 14, 13, 16, 15], "spells": [2, 2, 0, 0, 0, 0]}, {"level": 5, "xp": 20000, "hd": "5", "thac0": 19, "attackBonus": 0, "saves": [13, 14, 13, 16, 15], "spells": [2, 2, 1, 0, 0, 0]}, {"level": 6, "xp": 40000, "hd": "6", "thac0": 17, "attackBonus": 2, "saves": [11, 12, 11, 14, 12], "spells": [2, 2, 2, 0, 0, 0]}, {"level": 7, "xp": 80000, "hd": "7", "thac0": 17, "attackBonus": 2, "saves": [11, 12, 11, 14, 12], "spells": [3, 2, 2, 1, 0, 0]}, {"level": 8, "xp": 150000, "hd": "8", "thac0": 17, "attackBonus": 2, "saves": [11, 12, 11, 14, 12], "spells": [3, 3, 2, 2, 0, 0]}, {"level": 9, "xp": 300000, "hd": "9", "thac0": 17, "attackBonus": 2, "saves": [11, 12, 11, 14, 12], "spells": [3, 3, 3, 2, 1, 0]}, {"level": 10, "xp": 450000, "hd": "9+1*", "thac0": 17, "attackBonus": 2, "saves": [11, 12, 11, 14, 12], "spells": [3, 3, 3, 3, 2, 0]}, {"level": 11, "xp": 600000, "hd": "9+2*", "thac0": 14, "attackBonus": 5, "saves": [8, 9, 8, 11, 8], "spells": [4, 3, 3, 3, 2, 1]}, {"level": 12, "xp": 750000, "hd": "9+3*", "thac0": 14, "attackBonus": 5, "saves": [8, 9, 8, 11, 8], "spells": [4, 4, 3, 3, 3, 2]}, {"level": 13, "xp": 900000, "hd": "9+4*", "thac0": 14, "attackBonus": 5, "saves": [8, 9, 8, 11, 8], "spells": [4, 4, 4, 3, 3, 3]}, {"level": 14, "xp": 1050000, "hd": "9+5*", "thac0": 14, "attackBonus": 5, "saves": [8, 9, 8, 11, 8], "spells": [4, 4, 4, 4, 3, 3]}], "Thief": [{"level": 1, "xp": 0, "hd": "1", "thac0": 19, "attackBonus": 0, "saves": [13, 14, 13, 16, 15], "spells": []}, {"level": 2, "xp": 1200, "hd": "2", "thac0": 19, "attackBonus": 0, "saves": [13, 14, 13, 16, 15], "spells": []}, {"level": 3, "xp": 2400, "hd": "3", "thac0": 19, "attackBonus": 0, "saves": [13, 14, 13, 16, 15], "spells": []}, {"level": 4, "xp": 4800, "hd": "4", "thac0": 19, "attackBonus": 0, "saves": [13, 14, 13, 16, 15], "spells": []}, {"level": 5, "xp": 9600, "hd": "5", "thac0": 17, "attackBonus": 2, "saves": [12, 13, 11, 14, 13], "spells": []}, {"level": 6, "xp": 20000, "hd": "6", "thac0": 17, "attackBonus": 2, "saves": [12, 13, 11, 14, 13], "spells": []}, {"level": 7, "xp": 40000, "hd": "7", "thac0": 17, "attackBonus": 2, "saves": [12, 13, 11, 14, 13], "spells": []}, {"level": 8, "xp": 80000, "hd": "8", "thac0": 17, "attackBonus": 2, "saves": [12, 13, 11, 14, 13], "spells": []}, {"level": 9, "xp": 160000, "hd": "9", "thac0": 14, "attackBonus": 5, "saves": [10, 11, 9, 12, 10], "spells": []}, {"level": 10, "xp": 280000, "hd": "9+2*", "thac0": 14, "attackBonus": 5, "saves": [10, 11, 9, 12, 10], "spells": []}, {"level": 11, "xp": 400000, "hd": "9+4*", "thac0": 14, "attackBonus": 5, "saves": [10, 11, 9, 12, 10], "spells": []}, {"level": 12, "xp": 520000, "hd": "9+6*", "thac0": 14, "attackBonus": 5, "saves": [10, 11, 9, 12, 10], "spells": []}, {"level": 13, "xp": 640000, "hd": "9+8*", "thac0": 12, "attackBonus": 7, "saves": [8, 9, 7, 10, 8], "spells": []}, {"level": 14, "xp": 760000, "hd": "9+10*", "thac0": 12, "attackBonus": 7, "saves": [8, 9, 7, 10, 8], "spells": []}], "Dwarf": [{"level": 1, "xp": 0, "hd": "1", "thac0": 19, "attackBonus": 0, "saves": [8, 9, 10, 13, 12], "spells": []}, {"level": 2, "xp": 2200, "hd": "2", "thac0": 19, "attackBonus": 0, "saves": [8, 9, 10, 13, 12], "spells": []}, {"level": 3, "xp": 4400, "hd": "3", "thac0": 19, "attackBonus": 0, "saves": [8, 9, 10, 13, 12], "spells": []}, {"level": 4, "xp": 8800, "hd": "4", "thac0": 17, "attackBonus": 2, "saves": [6, 7, 8, 10, 10], "spells": []}, {"level": 5, "xp": 17000, "hd": "5", "thac0": 17, "attackBonus": 2, "saves": [6, 7, 8, 10, 10], "spells": []}, {"level": 6, "xp": 35000, "hd": "6", "thac0": 17, "attackBonus": 2, "saves": [6, 7, 8, 10, 10], "spells": []}, {"level": 7, "xp": 70000, "hd": "7", "thac0": 14, "attackBonus": 5, "saves": [4, 5, 6, 7, 8], "spells": []}, {"level": 8, "xp": 140000, "hd": "8", "thac0": 14, "attackBonus": 5, "saves": [4, 5, 6, 7, 8], "spells": []}, {"level": 9, "xp": 270000, "hd": "9", "thac0": 14, "attackBonus": 5, "saves": [4, 5, 6, 7, 8], "spells": []}, {"level": 10, "xp": 400000, "hd": "9+3*", "thac0": 12, "attackBonus": 7, "saves": [2, 3, 4, 4, 6], "spells": []}, {"level": 11, "xp": 530000, "hd": "9+6*", "thac0": 12, "attackBonus": 7, "saves": [2, 3, 4, 4, 6], "spells": []}, {"level": 12, "xp": 660000, "hd": "9+9*", "thac0": 12, "attackBonus": 7, "saves": [2, 3, 4, 4, 6], "spells": []}], "Elf": [{"level": 1, "xp": 0, "hd": "1", "thac0": 19, "attackBonus": 0, "saves": [12, 13, 13, 15, 15], "spells": [1, 0, 0, 0, 0]}, {"level": 2, "xp": 4000, "hd": "2", "thac0": 19, "attackBonus": 0, "saves": [12, 13, 13, 15, 15], "spells": [2, 0, 0, 0, 0]}, {"level": 3, "xp": 8000, "hd": "3", "thac0": 19, "attackBonus": 0, "saves": [12, 13, 13, 15, 15], "spells": [2, 1, 0, 0, 0]}, {"level": 4, "xp": 16000, "hd": "4", "thac0": 17, "attackBonus": 2, "saves": [10, 11, 11, 13, 12], "spells": [2, 2, 0, 0, 0]}, {"level": 5, "xp": 32000, "hd": "5", "thac0": 17, "attackBonus": 2, "saves": [10, 11, 11, 13, 12], "spells": [2, 2, 1, 0, 0]}, {"level": 6, "xp": 64000, "hd": "6", "thac0": 17, "attackBonus": 2, "saves": [10, 11, 11, 13, 12], "spells": [2, 2, 2, 0, 0]}, {"level": 7, "xp": 120000, "hd": "7", "thac0": 14, "attackBonus": 5, "saves": [8, 9, 9, 10, 10], "spells": [3, 2, 2, 1, 0]}, {"level": 8, "xp": 250000, "hd": "8", "thac0": 14, "attackBonus": 5, "saves": [8, 9, 9, 10, 10], "spells": [3, 3, 2, 2, 0]}, {"level": 9, "xp": 400000, "hd": "9", "thac0": 14, "attackBonus": 5, "saves": [8, 9, 9, 10, 10], "spells": [3, 3, 3, 2, 1]}, {"level": 10, "xp": 600000, "hd": "9+2*", "thac0": 12, "attackBonus": 7, "saves": [6, 7, 8, 8, 8], "spells": [3, 3, 3, 3, 2]}], "Halfling": [{"level": 1, "xp": 0, "hd": "1", "thac0": 19, "attackBonus": 0, "saves": [8, 9, 10, 13, 12], "spells": []}, {"level": 2, "xp": 2000, "hd": "2", "thac0": 19, "attackBonus": 0, "saves": [8, 9, 10, 13, 12], "spells": []}, {"level": 3, "xp": 4000, "hd": "3", "thac0": 19, "attackBonus": 0, "saves": [8, 9, 10, 13, 12], "spells": []}, {"level": 4, "xp": 8000, "hd": "4", "thac0": 17, "attackBonus": 2, "saves": [6, 7, 8, 10, 10], "spells": []}, {"level": 5, "xp": 16000, "hd": "5", "thac0": 17, "attackBonus": 2, "saves": [6, 7, 8, 10, 10], "spells": []}, {"level": 6, "xp": 32000, "hd": "6", "thac0": 17, "attackBonus": 2, "saves": [6, 7, 8, 10, 10], "spells": []}, {"level": 7, "xp": 64000, "hd": "7", "thac0": 14, "attackBonus": 5, "saves": [4, 5, 6, 7, 8], "spells": []}, {"level": 8, "xp": 120000, "hd": "8", "thac0": 14, "attackBonus": 5, "saves": [4, 5, 6, 7, 8], "spells": []}], "Acrobat": [{"level": 1, "xp": 0, "hd": "1", "thac0": 19, "attackBonus": 0, "saves": [13, 14, 13, 16, 15], "spells": []}, {"level": 2, "xp": 1200, "hd": "2", "thac0": 19, "attackBonus": 0, "saves": [13, 14, 13, 16, 15], "spells": []}, {"level": 3, "xp": 2400, "hd": "3", "thac0": 19, "attackBonus": 0, "saves": [13, 14, 13, 16, 15], "spells": []}, {"level": 4, "xp": 4800, "hd": "4", "thac0": 19, "attackBonus": 0, "saves": [13, 14, 13, 16, 15], "spells": []}, {"level": 5, "xp": 9600, "hd": "5", "thac0": 17, "attackBonus": 2, "saves": [12, 13, 11, 14, 13], "spells": []}, {"level": 6, "xp": 20000, "hd": "6", "thac0": 17, "attackBonus": 2, "saves": [12, 13, 11, 14, 13], "spells": []}, {"level": 7, "xp": 40000, "hd": "7", "thac0": 17, "attackBonus": 2, "saves": [12, 13, 11, 14, 13], "spells": []}, {"level": 8, "xp": 80000, "hd": "8", "thac0": 17, "attackBonus": 2, "saves": [12, 13, 11, 14, 13], "spells": []}, {"level": 9, "xp": 160000, "hd": "9", "thac0": 14, "attackBonus": 5, "saves": [10, 11, 9, 12, 10], "spells": []}, {"level": 10, "xp": 280000, "hd": "9+2*", "thac0": 14, "attackBonus": 5, "saves": [10, 11, 9, 12, 10], "spells": []}, {"level": 11, "xp": 400000, "hd": "9+4*", "thac0": 14, "attackBonus": 5, "saves": [10, 11, 9, 12, 10], "spells": []}, {"level": 12, "xp": 520000, "hd": "9+6*", "thac0": 14, "attackBonus": 5, "saves": [10, 11, 9, 12, 10], "spells": []}, {"level": 13, "xp": 640000, "hd": "9+8*", "thac0": 12, "attackBonus": 7, "saves": [8, 9, 7, 10, 8], "spells": []}, {"level": 14, "xp": 760000, "hd": "9+10*", "thac0": 12, "attackBonus": 7, "saves": [8, 9, 7, 10, 8], "spells": []}], "Assassin": [{"level": 1, "xp": 0, "hd": "1", "thac0": 19, "attackBonus": 0, "saves": [13, 14, 13, 16, 15], "spells": []}, {"level": 2, "xp": 1500, "hd": "2", "thac0": 19, "attackBonus": 0, "saves": [13, 14, 13, 16, 15], "spells": []}, {"level": 3, "xp": 3000, "hd": "3", "thac0": 19, "attackBonus": 0, "saves": [13, 14, 13, 16, 15], "spells": []}, {"level": 4, "xp": 6000, "hd": "4", "thac0": 19, "attackBonus": 0, "saves": [13, 14, 13, 16, 15], "spells": []}, {"level": 5, "xp": 12000, "hd": "5", "thac0": 17, "attackBonus": 2, "saves": [12, 13, 11, 14, 13], "spells": []}, {"level": 6, "xp": 25000, "hd": "6", "thac0": 17, "attackBonus": 2, "saves": [12, 13, 11, 14, 13], "spells": []}, {"level": 7, "xp": 50000, "hd": "7", "thac0": 17, "attackBonus": 2, "saves": [12, 13, 11, 14, 13], "spells": []}, {"level": 8, "xp": 100000, "hd": "8", "thac0": 17, "attackBonus": 2, "saves": [12, 13, 11, 14, 13], "spells": []}, {"level": 9, "xp": 200000, "hd": "9", "thac0": 14, "attackBonus": 5, "saves": [10, 11, 9, 12, 10], "spells": []}, {"level": 10, "xp": 300000, "hd": "9+2*", "thac0": 14, "attackBonus": 5, "saves": [10, 11, 9, 12, 10], "spells": []}, {"level": 11, "xp": 425000, "hd": "9+4*", "thac0": 14, "attackBonus": 5, "saves": [10, 11, 9, 12, 10], "spells": []}, {"level": 12, "xp": 550000, "hd": "9+6*", "thac0": 14, "attackBonus": 5, "saves": [10, 11, 9, 12, 10], "spells": []}, {"level": 13, "xp": 675000, "hd": "9+8*", "thac0": 12, "attackBonus": 7, "saves": [8, 9, 7, 10, 8], "spells": []}, {"level": 14, "xp": 800000, "hd": "9+10*", "thac0": 12, "attackBonus": 7, "saves": [8, 9, 7, 10, 8], "spells": []}], "Barbarian": [{"level": 1, "xp": 0, "hd": "1", "thac0": 19, "attackBonus": 0, "saves": [10, 13, 12, 15, 16], "spells": []}, {"level": 2, "xp": 2500, "hd": "2", "thac0": 19, "attackBonus": 0, "saves": [10, 13, 12, 15, 16], "spells": []}, {"level": 3, "xp": 5000, "hd": "3", "thac0": 19, "attackBonus": 0, "saves": [10, 13, 12, 15, 16], "spells": []}, {"level": 4, "xp": 10000, "hd": "4", "thac0": 17, "attackBonus": 2, "saves": [8, 11, 10, 13, 13], "spells": []}, {"level": 5, "xp": 18500, "hd": "5", "thac0": 17, "attackBonus": 2, "saves": [8, 11, 10, 13, 13], "spells": []}, {"level": 6, "xp": 37000, "hd": "6", "thac0": 17, "attackBonus": 2, "saves": [8, 11, 10, 13, 13], "spells": []}, {"level": 7, "xp": 85000, "hd": "7", "thac0": 14, "attackBonus": 5, "saves": [6, 9, 8, 10, 10], "spells": []}, {"level": 8, "xp": 140000, "hd": "8", "thac0": 14, "attackBonus": 5, "saves": [6, 9, 8, 10, 10], "spells": []}, {"level": 9, "xp": 270000, "hd": "9", "thac0": 14, "attackBonus": 5, "saves": [6, 9, 8, 10, 10], "spells": []}, {"level": 10, "xp": 400000, "hd": "9+3*", "thac0": 12, "attackBonus": 7, "saves": [4, 7, 6, 8, 7], "spells": []}, {"level": 11, "xp": 530000, "hd": "9+6*", "thac0": 12, "attackBonus": 7, "saves": [4, 7, 6, 8, 7], "spells": []}, {"level": 12, "xp": 660000, "hd": "9+9*", "thac0": 12, "attackBonus": 7, "saves": [4, 7, 6, 8, 7], "spells": []}, {"level": 13, "xp": 790000, "hd": "9+12*", "thac0": 10, "attackBonus": 9, "saves": [3, 5, 4, 5, 5], "spells": []}, {"level": 14, "xp": 920000, "hd": "9+15*", "thac0": 10, "attackBonus": 9, "saves": [3, 5, 4, 5, 5], "spells": []}], "Bard": [{"level": 1, "xp": 0, "hd": "1", "thac0": 19, "attackBonus": 0, "saves": [13, 14, 13, 16, 15], "spells": [0, 0, 0, 0]}, {"level": 2, "xp": 2000, "hd": "2", "thac0": 19, "attackBonus": 0, "saves": [13, 14, 13, 16, 15], "spells": [1, 0, 0, 0]}, {"level": 3, "xp": 4000, "hd": "3", "thac0": 19, "attackBonus": 0, "saves": [13, 14, 13, 16, 15], "spells": [2, 0, 0, 0]}, {"level": 4, "xp": 8000, "hd": "4", "thac0": 19, "attackBonus": 0, "saves": [13, 14, 13, 16, 15], "spells": [3, 0, 0, 0]}, {"level": 5, "xp": 16000, "hd": "5", "thac0": 17, "attackBonus": 2, "saves": [12, 13, 11, 14, 13], "spells": [3, 1, 0, 0]}, {"level": 6, "xp": 32000, "hd": "6", "thac0": 17, "attackBonus": 2, "saves": [12, 13, 11, 14, 13], "spells": [3, 2, 0, 0]}, {"level": 7, "xp": 64000, "hd": "7", "thac0": 17, "attackBonus": 2, "saves": [12, 13, 11, 14, 13], "spells": [3, 3, 0, 0]}, {"level": 8, "xp": 120000, "hd": "8", "thac0": 17, "attackBonus": 2, "saves": [12, 13, 11, 14, 13], "spells": [3, 3, 1, 0]}, {"level": 9, "xp": 240000, "hd": "9", "thac0": 14, "attackBonus": 5, "saves": [10, 11, 9, 12, 10], "spells": [3, 3, 2, 0]}, {"level": 10, "xp": 360000, "hd": "9+2*", "thac0": 14, "attackBonus": 5, "saves": [10, 11, 9, 12, 10], "spells": [3, 3, 3, 0]}, {"level": 11, "xp": 480000, "hd": "9+4*", "thac0": 14, "attackBonus": 5, "saves": [10, 11, 9, 12, 10], "spells": [3, 3, 3, 1]}, {"level": 12, "xp": 600000, "hd": "9+6*", "thac0": 14, "attackBonus": 5, "saves": [10, 11, 9, 12, 10], "spells": [3, 3, 3, 2]}, {"level": 13, "xp": 720000, "hd": "9+8*", "thac0": 12, "attackBonus": 7, "saves": [8, 9, 7, 10, 8], "spells": [3, 3, 3, 3]}, {"level": 14, "xp": 840000, "hd": "9+10*", "thac0": 12, "attackBonus": 7, "saves": [8, 9, 7, 10, 8], "spells": [4, 4, 3, 3]}], "Illusionist": [{"level": 1, "xp": 0, "hd": "1", "thac0": 19, "attackBonus": 0, "saves": [13, 14, 13, 16, 15], "spells": [1, 0, 0, 0, 0, 0]}, {"level": 2, "xp": 2500, "hd": "2", "thac0": 19, "attackBonus": 0, "saves": [13, 14, 13, 16, 15], "spells": [2, 0, 0, 0, 0, 0]}, {"level": 3, "xp": 5000, "hd": "3", "thac0": 19, "attackBonus": 0, "saves": [13, 14, 13, 16, 15], "spells": [2, 1, 0, 0, 0, 0]}, {"level": 4, "xp": 10000, "hd": "4", "thac0": 19, "attackBonus": 0, "saves": [13, 14, 13, 16, 15], "spells": [2, 2, 0, 0, 0, 0]}, {"level": 5, "xp": 20000, "hd": "5", "thac0": 19, "attackBonus": 0, "saves": [13, 14, 13, 16, 15], "spells": [2, 2, 1, 0, 0, 0]}, {"level": 6, "xp": 40000, "hd": "6", "thac0": 17, "attackBonus": 2, "saves": [11, 12, 11, 14, 12], "spells": [2, 2, 2, 0, 0, 0]}, {"level": 7, "xp": 80000, "hd": "7", "thac0": 17, "attackBonus": 2, "saves": [11, 12, 11, 14, 12], "spells": [3, 2, 2, 1, 0, 0]}, {"level": 8, "xp": 150000, "hd": "8", "thac0": 17, "attackBonus": 2, "saves": [11, 12, 11, 14, 12], "spells": [3, 3, 2, 2, 0, 0]}, {"level": 9, "xp": 300000, "hd": "9", "thac0": 17, "attackBonus": 2, "saves": [11, 12, 11, 14, 12], "spells": [3, 3, 3, 2, 1, 0]}, {"level": 10, "xp": 450000, "hd": "9+1*", "thac0": 17, "attackBonus": 2, "saves": [11, 12, 11, 14, 12], "spells": [3, 3, 3, 3, 2, 0]}, {"level": 11, "xp": 600000, "hd": "9+2*", "thac0": 14, "attackBonus": 5, "saves": [8, 9, 8, 11, 8], "spells": [4, 3, 3, 3, 2, 1]}, {"level": 12, "xp": 750000, "hd": "9+3*", "thac0": 14, "attackBonus": 5, "saves": [8, 9, 8, 11, 8], "spells": [4, 4, 3, 3, 3, 2]}, {"level": 13, "xp": 900000, "hd": "9+4*", "thac0": 14, "attackBonus": 5, "saves": [8, 9, 8, 11, 8], "spells": [4, 4, 4, 3, 3, 3]}, {"level": 14, "xp": 1050000, "hd": "9+5*", "thac0": 14, "attackBonus": 5, "saves": [8, 9, 8, 11, 8], "spells": [4, 4, 4, 4, 3, 3]}], "Knight": [{"level": 1, "xp": 0, "hd": "1", "thac0": 19, "attackBonus": 0, "saves": [12, 13, 14, 15, 16], "spells": []}, {"level": 2, "xp": 2500, "hd": "2", "thac0": 19, "attackBonus": 0, "saves": [12, 13, 14, 15, 16], "spells": []}, {"level": 3, "xp": 5000, "hd": "3", "thac0": 19, "attackBonus": 0, "saves": [12, 13, 14, 15, 16], "spells": []}, {"level": 4, "xp": 10000, "hd": "4", "thac0": 17, "attackBonus": 2, "saves": [10, 11, 12, 13, 14], "spells": []}, {"level": 5, "xp": 18500, "hd": "5", "thac0": 17, "attackBonus": 2, "saves": [10, 11, 12, 13, 14], "spells": []}, {"level": 6, "xp": 37000, "hd": "6", "thac0": 17, "attackBonus": 2, "saves": [10, 11, 12, 13, 14], "spells": []}, {"level": 7, "xp": 85000, "hd": "7", "thac0": 14, "attackBonus": 5, "saves": [8, 9, 10, 10, 12], "spells": []}, {"level": 8, "xp": 140000, "hd": "8", "thac0": 14, "attackBonus": 5, "saves": [8, 9, 10, 10, 12], "spells": []}, {"level": 9, "xp": 270000, "hd": "9", "thac0": 14, "attackBonus": 5, "saves": [8, 9, 10, 10, 12], "spells": []}, {"level": 10, "xp": 400000, "hd": "9+2*", "thac0": 12, "attackBonus": 7, "saves": [6, 7, 8, 8, 10], "spells": []}, {"level": 11, "xp": 530000, "hd": "9+4*", "thac0": 12, "attackBonus": 7, "saves": [6, 7, 8, 8, 10], "spells": []}, {"level": 12, "xp": 660000, "hd": "9+6*", "thac0": 12, "attackBonus": 7, "saves": [6, 7, 8, 8, 10], "spells": []}, {"level": 13, "xp": 790000, "hd": "9+8*", "thac0": 10, "attackBonus": 9, "saves": [4, 5, 6, 5, 8], "spells": []}, {"level": 14, "xp": 920000, "hd": "9+10*", "thac0": 10, "attackBonus": 9, "saves": [4, 5, 6, 5, 8], "spells": []}], "Paladin": [{"level": 1, "xp": 0, "hd": "1", "thac0": 19, "attackBonus": 0, "saves": [10, 11, 12, 13, 14], "spells": [0, 0, 0]}, {"level": 2, "xp": 2750, "hd": "2", "thac0": 19, "attackBonus": 0, "saves": [10, 11, 12, 13, 14], "spells": [0, 0, 0]}, {"level": 3, "xp": 5500, "hd": "3", "thac0": 19, "attackBonus": 0, "saves": [10, 11, 12, 13, 14], "spells": [0, 0, 0]}, {"level": 4, "xp": 12000, "hd": "4", "thac0": 17, "attackBonus": 2, "saves": [8, 9, 10, 11, 12], "spells": [0, 0, 0]}, {"level": 5, "xp": 24000, "hd": "5", "thac0": 17, "attackBonus": 2, "saves": [8, 9, 10, 11, 12], "spells": [0, 0, 0]}, {"level": 6, "xp": 45000, "hd": "6", "thac0": 17, "attackBonus": 2, "saves": [8, 9, 10, 11, 12], "spells": [0, 0, 0]}, {"level": 7, "xp": 95000, "hd": "7", "thac0": 14, "attackBonus": 5, "saves": [6, 7, 8, 8, 10], "spells": [0, 0, 0]}, {"level": 8, "xp": 175000, "hd": "8", "thac0": 14, "attackBonus": 5, "saves": [6, 7, 8, 8, 10], "spells": [0, 0, 0]}, {"level": 9, "xp": 350000, "hd": "9", "thac0": 14, "attackBonus": 5, "saves": [6, 7, 8, 8, 10], "spells": [1, 0, 0]}, {"level": 10, "xp": 500000, "hd": "9+2*", "thac0": 12, "attackBonus": 7, "saves": [4, 5, 6, 6, 8], "spells": [2, 0, 0]}, {"level": 11, "xp": 650000, "hd": "9+4*", "thac0": 12, "attackBonus": 7, "saves": [4, 5, 6, 6, 8], "spells": [2, 1, 0]}, {"level": 12, "xp": 800000, "hd": "9+6*", "thac0": 12, "attackBonus": 7, "saves": [4, 5, 6, 6, 8], "spells": [2, 2, 0]}, {"level": 13, "xp": 950000, "hd": "9+8*", "thac0": 10, "attackBonus": 9, "saves": [2, 3, 4, 3, 6], "spells": [2, 2, 1]}, {"level": 14, "xp": 1100000, "hd": "9+10*", "thac0": 10, "attackBonus": 9, "saves": [2, 3, 4, 3, 6], "spells": [3, 2, 1]}], "Ranger": [{"level": 1, "xp": 0, "hd": "1", "thac0": 19, "attackBonus": 0, "saves": [12, 13, 14, 15, 16], "spells": [0, 0, 0]}, {"level": 2, "xp": 2250, "hd": "2", "thac0": 19, "attackBonus": 0, "saves": [12, 13, 14, 15, 16], "spells": [0, 0, 0]}, {"level": 3, "xp": 4500, "hd": "3", "thac0": 19, "attackBonus": 0, "saves": [12, 13, 14, 15, 16], "spells": [0, 0, 0]}, {"level": 4, "xp": 10000, "hd": "4", "thac0": 17, "attackBonus": 2, "saves": [10, 11, 12, 13, 14], "spells": [0, 0, 0]}, {"level": 5, "xp": 20000, "hd": "5", "thac0": 17, "attackBonus": 2, "saves": [10, 11, 12, 13, 14], "spells": [0, 0, 0]}, {"level": 6, "xp": 40000, "hd": "6", "thac0": 17, "attackBonus": 2, "saves": [10, 11, 12, 13, 14], "spells": [0, 0, 0]}, {"level": 7, "xp": 90000, "hd": "7", "thac0": 14, "attackBonus": 5, "saves": [8, 9, 10, 10, 12], "spells": [0, 0, 0]}, {"level": 8, "xp": 150000, "hd": "8", "thac0": 14, "attackBonus": 5, "saves": [8, 9, 10, 10, 12], "spells": [1, 0, 0]}, {"level": 9, "xp": 300000, "hd": "9", "thac0": 14, "attackBonus": 5, "saves": [8, 9, 10, 10, 12], "spells": [2, 0, 0]}, {"level": 10, "xp": 425000, "hd": "9+2*", "thac0": 12, "attackBonus": 7, "saves": [6, 7, 8, 8, 10], "spells": [2, 1, 0]}, {"level": 11, "xp": 550000, "hd": "9+4*", "thac0": 12, "attackBonus": 7, "saves": [6, 7, 8, 8, 10], "spells": [2, 2, 0]}, {"level": 12, "xp": 675000, "hd": "9+6*", "thac0": 12, "attackBonus": 7, "saves": [6, 7, 8, 8, 10], "spells": [2, 2, 1]}, {"level": 13, "xp": 800000, "hd": "9+8*", "thac0": 10, "attackBonus": 9, "saves": [4, 5, 6, 5, 8], "spells": [3, 2, 1]}, {"level": 14, "xp": 925000, "hd": "9+10*", "thac0": 10, "attackBonus": 9, "saves": [4, 5, 6, 5, 8], "spells": [3, 2, 2]}]} as const;

export const SPELL_LISTS = {
 "cleric": {
  "1": [
   {
    "name": "Cure Light Wounds (Cause Lt. Wounds)",
    "duration": "Instant",
    "range": "The caster or a creature touched",
    "page": 142
   },
   {
    "name": "Detect Evil",
    "duration": "6 turns",
    "range": "120′",
    "page": 142
   },
   {
    "name": "Detect Magic",
    "duration": "2 turns",
    "range": "60′",
    "page": 142
   },
   {
    "name": "Light (Darkness)",
    "duration": "12 turns",
    "range": "120′",
    "page": 142
   },
   {
    "name": "Protection from Evil",
    "duration": "12 turns",
    "range": "The caster",
    "page": 143
   },
   {
    "name": "Purify Food and Water",
    "duration": "Permanent",
    "range": "10′",
    "page": 143
   },
   {
    "name": "Remove Fear (Cause Fear)",
    "duration": "2 turns",
    "range": "The caster or a creature touched",
    "page": 143
   },
   {
    "name": "Resist Cold",
    "duration": "6 turns",
    "range": "30′",
    "page": 143
   }
  ],
  "3": [
   {
    "name": "Continual Light (Continual Darkness)",
    "duration": "Permanent",
    "range": "120′",
    "page": 146
   },
   {
    "name": "Cure Disease (Cause Disease)",
    "duration": "Instant",
    "range": "30′",
    "page": 146
   },
   {
    "name": "Growth of Animal",
    "duration": "12 turns",
    "range": "120′",
    "page": 147
   },
   {
    "name": "Locate Object",
    "duration": "6 turns",
    "range": "120′",
    "page": 147
   },
   {
    "name": "Remove Curse (Curse)",
    "duration": "Instant / Permanent (curse)",
    "range": "The caster or a creature touched",
    "page": 147
   },
   {
    "name": "Striking",
    "duration": "1 turn",
    "range": "30′",
    "page": 147
   }
  ],
  "4": [
   {
    "name": "Create Water",
    "duration": "Permanent",
    "range": "Touch",
    "page": 148
   },
   {
    "name": "Cure Serious Wounds (Cause Sr. Wounds)",
    "duration": "Instant",
    "range": "The caster or a creature touched",
    "page": 148
   },
   {
    "name": "Neutralise Poison",
    "duration": "Instant",
    "range": "The caster or a creature or object",
    "page": 148
   },
   {
    "name": "Protection from Evil 10′ Radius",
    "duration": "12 turns",
    "range": "10′ around the caster",
    "page": 143
   },
   {
    "name": "Speak with Plants",
    "duration": "3 turns",
    "range": "30′",
    "page": 149
   },
   {
    "name": "Sticks to Snakes",
    "duration": "6 turns",
    "range": "120′",
    "page": 149
   }
  ],
  "2": [
   {
    "name": "Bless (Blight)",
    "duration": "6 turns",
    "range": "60′",
    "page": 144
   },
   {
    "name": "Find Traps",
    "duration": "2 turns",
    "range": "30′",
    "page": 144
   },
   {
    "name": "Hold Person",
    "duration": "9 turns",
    "range": "180′",
    "page": 144
   },
   {
    "name": "Know Alignment",
    "duration": "1 round",
    "range": "10′",
    "page": 144
   },
   {
    "name": "Resist Fire",
    "duration": "2 turns",
    "range": "30′",
    "page": 145
   },
   {
    "name": "Silence 15′ Radius",
    "duration": "12 turns",
    "range": "180′",
    "page": 145
   },
   {
    "name": "Snake Charm",
    "duration": "1d4+1 rounds or turns",
    "range": "60′",
    "page": 145
   },
   {
    "name": "Speak with Animals",
    "duration": "6 turns",
    "range": "30′",
    "page": 145
   }
  ],
  "5": [
   {
    "name": "Commune",
    "duration": "3 turns",
    "range": "The caster",
    "page": 150
   },
   {
    "name": "Create Food",
    "duration": "Permanent",
    "range": "Appears in the caster’s presence",
    "page": 150
   },
   {
    "name": "Dispel Evil",
    "duration": "Concentration (up to 1 turn) or instant (see below)",
    "range": "30′",
    "page": 150
   },
   {
    "name": "Insect Plague",
    "duration": "Concentration (up to 1 day)",
    "range": "480′",
    "page": 150
   },
   {
    "name": "Quest (Remove Quest)",
    "duration": "Until quest is completed / Instant (remove quest)",
    "range": "30′",
    "page": 151
   },
   {
    "name": "Raise Dead (Finger of Death)",
    "duration": "Instant",
    "range": "120′",
    "page": 151
   }
  ]
 },
 "druid": {
  "1": [
   {
    "name": "Animal Friendship",
    "duration": "Permanent",
    "range": "10′",
    "page": 154
   },
   {
    "name": "Detect Danger",
    "duration": "6 turns outdoors, otherwise 3 turns",
    "range": "5′ per level",
    "page": 154
   },
   {
    "name": "Entangle",
    "duration": "1 turn",
    "range": "80′",
    "page": 154
   },
   {
    "name": "Faerie Fire",
    "duration": "1 turn",
    "range": "60′",
    "page": 155
   },
   {
    "name": "Invisibility to Animals",
    "duration": "1 turn",
    "range": "The caster or a creature touched",
    "page": 155
   },
   {
    "name": "Locate Plant or Animal",
    "duration": "6 turns",
    "range": "120′",
    "page": 155
   },
   {
    "name": "Predict Weather",
    "duration": "Instant",
    "range": "1 mile diameter per level",
    "page": 155
   },
   {
    "name": "Speak with Animals",
    "duration": "6 turns",
    "range": "30′",
    "page": 155
   }
  ],
  "3": [
   {
    "name": "Call Lightning",
    "duration": "1 turn per level",
    "range": "360′",
    "page": 158
   },
   {
    "name": "Growth of Nature",
    "duration": "12 turns (animals) or permanent (plants)",
    "range": "120′",
    "page": 158
   },
   {
    "name": "Hold Animal",
    "duration": "1 turn per level",
    "range": "180′",
    "page": 158
   },
   {
    "name": "Protection from Poison",
    "duration": "1 turn per level",
    "range": "The caster or a creature touched",
    "page": 159
   },
   {
    "name": "Tree Shape",
    "duration": "6 turns +1 per level",
    "range": "The caster",
    "page": 159
   },
   {
    "name": "Water Breathing (Air Breathing)",
    "duration": "1 day",
    "range": "30′",
    "page": 159
   }
  ],
  "4": [
   {
    "name": "Cure Serious Wounds (Cause Sr. Wounds)",
    "duration": "Instant",
    "range": "The caster or a creature touched",
    "page": 160
   },
   {
    "name": "Dispel Magic",
    "duration": "Instant",
    "range": "120′",
    "page": 160
   },
   {
    "name": "Protection from Fire and Lightning",
    "duration": "1 turn per level",
    "range": "The caster or a creature touched",
    "page": 159
   },
   {
    "name": "Speak with Plants",
    "duration": "3 turns",
    "range": "30′",
    "page": 160
   },
   {
    "name": "Summon Animals",
    "duration": "3 turns",
    "range": "360′",
    "page": 161
   },
   {
    "name": "Temperature Control",
    "duration": "1 turn per level",
    "range": "10′ around the caster",
    "page": 161
   }
  ],
  "2": [
   {
    "name": "Barkskin",
    "duration": "1 turn per level",
    "range": "The caster or a creature touched",
    "page": 156
   },
   {
    "name": "Create Water",
    "duration": "Permanent",
    "range": "Touch",
    "page": 156
   },
   {
    "name": "Cure Light Wounds (Cause Lt. Wounds)",
    "duration": "Instant",
    "range": "The caster or a creature touched",
    "page": 156
   },
   {
    "name": "Heat Metal",
    "duration": "7 rounds",
    "range": "30′",
    "page": 156
   },
   {
    "name": "Obscuring Mist",
    "duration": "1 turn per level",
    "range": "10′ per level around the caster",
    "page": 157
   },
   {
    "name": "Produce Flame",
    "duration": "2 turns per level",
    "range": "The caster",
    "page": 157
   },
   {
    "name": "Slow Poison",
    "duration": "1 hour per level",
    "range": "The caster or a creature touched",
    "page": 157
   },
   {
    "name": "Warp Wood",
    "duration": "Permanent",
    "range": "240′",
    "page": 157
   }
  ],
  "5": [
   {
    "name": "Commune with Nature",
    "duration": "1 turn",
    "range": "Half a mile per level",
    "page": 162
   },
   {
    "name": "Control Weather",
    "duration": "Concentration",
    "range": "240 yards around the caster",
    "page": 162
   },
   {
    "name": "Pass Plant",
    "duration": "Instant",
    "range": "The caster",
    "page": 162
   },
   {
    "name": "Protection from Plants and Animals",
    "duration": "1 turn per level",
    "range": "The caster",
    "page": 159
   },
   {
    "name": "Transmute Rock to Mud (Mud to Rock)",
    "duration": "3d6 days /",
    "range": "120′",
    "page": 163
   },
   {
    "name": "Wall of Thorns",
    "duration": "1 turn per level",
    "range": "80′",
    "page": 163
   }
  ]
 },
 "magic-user": {
  "1": [
   {
    "name": "Charm Person",
    "duration": "One or more days (see below)",
    "range": "120′",
    "page": 196
   },
   {
    "name": "Detect Magic",
    "duration": "2 turns",
    "range": "60′",
    "page": 196
   },
   {
    "name": "Floating Disc",
    "duration": "6 turns",
    "range": "6′",
    "page": 196
   },
   {
    "name": "Hold Portal",
    "duration": "2d6 turns",
    "range": "10′",
    "page": 196
   },
   {
    "name": "Light (Darkness)",
    "duration": "6 turns +1 per level",
    "range": "120′",
    "page": 197
   },
   {
    "name": "Magic Missile",
    "duration": "1 turn",
    "range": "150′",
    "page": 197
   },
   {
    "name": "Protection from Evil",
    "duration": "6 turns",
    "range": "The caster",
    "page": 197
   },
   {
    "name": "Read Languages",
    "duration": "2 turns",
    "range": "The caster",
    "page": 197
   },
   {
    "name": "Read Magic",
    "duration": "1 turn",
    "range": "The caster",
    "page": 198
   },
   {
    "name": "Shield",
    "duration": "2 turns",
    "range": "The caster",
    "page": 198
   },
   {
    "name": "Sleep",
    "duration": "4d4 turns",
    "range": "240′",
    "page": 198
   },
   {
    "name": "Ventriloquism",
    "duration": "2 turns",
    "range": "60′",
    "page": 198
   }
  ],
  "4": [
   {
    "name": "Charm Monster",
    "duration": "One or more days (see below)",
    "range": "120′",
    "page": 204
   },
   {
    "name": "Confusion",
    "duration": "12 rounds",
    "range": "120′",
    "page": 204
   },
   {
    "name": "Dimension Door",
    "duration": "1 round",
    "range": "10′",
    "page": 204
   },
   {
    "name": "Growth of Plants",
    "duration": "Permanent",
    "range": "120′",
    "page": 205
   },
   {
    "name": "Hallucinatory Terrain",
    "duration": "Until touched",
    "range": "240′",
    "page": 205
   },
   {
    "name": "Massmorph",
    "duration": "Permanent",
    "range": "240′",
    "page": 205
   },
   {
    "name": "Polymorph Others",
    "duration": "Permanent",
    "range": "60′",
    "page": 205
   },
   {
    "name": "Polymorph Self",
    "duration": "6 turns +1 per level",
    "range": "The caster",
    "page": 205
   },
   {
    "name": "Remove Curse (Curse)",
    "duration": "Instant / Permanent (curse)",
    "range": "The caster or a creature touched",
    "page": 206
   },
   {
    "name": "Wall of Fire",
    "duration": "Concentration",
    "range": "60′",
    "page": 206
   },
   {
    "name": "Wall of Ice",
    "duration": "12 turns",
    "range": "120′",
    "page": 206
   },
   {
    "name": "Wizard Eye",
    "duration": "6 turns",
    "range": "240′",
    "page": 206
   }
  ],
  "2": [
   {
    "name": "Continual Light (Continual Darkness)",
    "duration": "Permanent",
    "range": "120′",
    "page": 199
   },
   {
    "name": "Detect Evil",
    "duration": "2 turns",
    "range": "60′",
    "page": 199
   },
   {
    "name": "Detect Invisible",
    "duration": "6 turns",
    "range": "10′ per level",
    "page": 199
   },
   {
    "name": "ESP",
    "duration": "12 turns",
    "range": "60′",
    "page": 199
   },
   {
    "name": "Invisibility",
    "duration": "Permanent (but may be broken, see below)",
    "range": "240′",
    "page": 200
   },
   {
    "name": "Knock",
    "duration": "1 round",
    "range": "60′",
    "page": 200
   },
   {
    "name": "Levitate",
    "duration": "6 turns +1 per level",
    "range": "The caster",
    "page": 200
   },
   {
    "name": "Locate Object",
    "duration": "2 turns",
    "range": "60′ +10′ per level",
    "page": 200
   },
   {
    "name": "Mirror Image",
    "duration": "6 turns",
    "range": "The caster",
    "page": 200
   },
   {
    "name": "Phantasmal Force",
    "duration": "Concentration",
    "range": "240′",
    "page": 201
   },
   {
    "name": "Web",
    "duration": "48 turns",
    "range": "10′",
    "page": 201
   },
   {
    "name": "Wizard Lock",
    "duration": "Permanent",
    "range": "10′",
    "page": 201
   }
  ],
  "5": [
   {
    "name": "Animate Dead",
    "duration": "Permanent",
    "range": "60′",
    "page": 207
   },
   {
    "name": "Cloudkill",
    "duration": "6 turns",
    "range": "30′",
    "page": 207
   },
   {
    "name": "Conjure Elemental",
    "duration": "Permanent (until dismissed",
    "range": "240′",
    "page": 208
   },
   {
    "name": "Contact Higher Plane",
    "duration": "One conversation",
    "range": "The caster",
    "page": 209
   },
   {
    "name": "Feeblemind",
    "duration": "Permanent",
    "range": "240′",
    "page": 209
   },
   {
    "name": "Hold Monster",
    "duration": "6 turns +1 per level",
    "range": "120′",
    "page": 209
   },
   {
    "name": "Magic Jar",
    "duration": "Special",
    "range": "The caster",
    "page": 210
   },
   {
    "name": "Pass-Wall",
    "duration": "3 turns",
    "range": "30′",
    "page": 210
   },
   {
    "name": "Telekinesis",
    "duration": "Concentration (up to 6",
    "range": "120′",
    "page": 210
   },
   {
    "name": "Teleport",
    "duration": "Instant",
    "range": "10′",
    "page": 211
   },
   {
    "name": "Transmute Rock to Mud (Mud to Rock)",
    "duration": "3d6 days /",
    "range": "120′",
    "page": 211
   },
   {
    "name": "Wall of Stone",
    "duration": "Permanent",
    "range": "60′",
    "page": 211
   }
  ],
  "3": [
   {
    "name": "Clairvoyance",
    "duration": "12 turns",
    "range": "60′",
    "page": 202
   },
   {
    "name": "Dispel Magic",
    "duration": "Instant",
    "range": "120′",
    "page": 202
   },
   {
    "name": "Fire Ball",
    "duration": "Instant",
    "range": "240′",
    "page": 202
   },
   {
    "name": "Fly",
    "duration": "1d6 turns +1 per level",
    "range": "The caster or a creature touched",
    "page": 202
   },
   {
    "name": "Haste",
    "duration": "3 turns",
    "range": "240′",
    "page": 202
   },
   {
    "name": "Hold Person",
    "duration": "1 turn per level",
    "range": "120′",
    "page": 202
   },
   {
    "name": "Infravision",
    "duration": "1 day",
    "range": "The caster or a creature touched",
    "page": 203
   },
   {
    "name": "Invisibility 10′ Radius",
    "duration": "Permanent (but may be broken, see below)",
    "range": "120′",
    "page": 203
   },
   {
    "name": "Lightning Bolt",
    "duration": "Instant",
    "range": "180′",
    "page": 203
   },
   {
    "name": "Protection from Evil 10′ Radius",
    "duration": "12 turns",
    "range": "10′ around the caster",
    "page": 203
   },
   {
    "name": "Protection from Normal Missiles",
    "duration": "12 turns",
    "range": "30′",
    "page": 203
   },
   {
    "name": "Water Breathing",
    "duration": "1 day",
    "range": "30′",
    "page": 203
   }
  ],
  "6": [
   {
    "name": "Anti-Magic Shell",
    "duration": "12 turns",
    "range": "The caster",
    "page": 212
   },
   {
    "name": "Control Weather",
    "duration": "Concentration",
    "range": "240 yards around the caster",
    "page": 212
   },
   {
    "name": "Death Spell",
    "duration": "Instant",
    "range": "240′",
    "page": 212
   },
   {
    "name": "Disintegrate",
    "duration": "Instant",
    "range": "60′",
    "page": 213
   },
   {
    "name": "Geas (Remove Geas)",
    "duration": "Permanent / Instant (remove geas)",
    "range": "30′",
    "page": 213
   },
   {
    "name": "Invisible Stalker",
    "duration": "One mission",
    "range": "Summoned to caster’s presence",
    "page": 213
   },
   {
    "name": "Lower Water",
    "duration": "10 turns",
    "range": "240′",
    "page": 213
   },
   {
    "name": "Move Earth",
    "duration": "6 turns",
    "range": "240′",
    "page": 214
   },
   {
    "name": "Part Water",
    "duration": "6 turns",
    "range": "120′",
    "page": 214
   },
   {
    "name": "Projected Image",
    "duration": "6 turns",
    "range": "240′",
    "page": 214
   },
   {
    "name": "Reincarnation",
    "duration": "Permanent",
    "range": "Appears in the caster’s presence",
    "page": 214
   },
   {
    "name": "Stone to Flesh (Flesh to Stone)",
    "duration": "Permanent",
    "range": "120′",
    "page": 214
   }
  ]
 },
 "illusionist": {
  "1": [
   {
    "name": "Auditory Illusion",
    "duration": "3 turns",
    "range": "240′",
    "page": 166
   },
   {
    "name": "Chromatic Orb",
    "duration": "Instant",
    "range": "60′",
    "page": 166
   },
   {
    "name": "Colour Spray",
    "duration": "Instant",
    "range": "20′ long cone, 20′ wide at end",
    "page": 168
   },
   {
    "name": "Dancing Lights",
    "duration": "1 turn",
    "range": "40′ + 10′ per level",
    "page": 168
   },
   {
    "name": "Detect Illusion",
    "duration": "3 turns",
    "range": "The caster or a creature touched",
    "page": 168
   },
   {
    "name": "Glamour",
    "duration": "2d6 rounds +2 per level",
    "range": "The caster",
    "page": 168
   },
   {
    "name": "Hypnotism",
    "duration": "1 round +1 per level",
    "range": "30′",
    "page": 169
   },
   {
    "name": "Light (Darkness)",
    "duration": "6 turns +1 per level",
    "range": "120′",
    "page": 169
   },
   {
    "name": "Phantasmal Force",
    "duration": "Concentration",
    "range": "240′",
    "page": 170
   },
   {
    "name": "Read Magic",
    "duration": "1 turn",
    "range": "The caster",
    "page": 171
   },
   {
    "name": "Spook",
    "duration": "Until broken (see below)",
    "range": "10′",
    "page": 171
   },
   {
    "name": "Wall of Fog",
    "duration": "1 turn",
    "range": "60′",
    "page": 171
   }
  ],
  "2": [
   {
    "name": "Blindness / Deafness",
    "duration": "Permanent",
    "range": "30′",
    "page": 172
   },
   {
    "name": "Blur",
    "duration": "1 turn",
    "range": "The caster",
    "page": 172
   },
   {
    "name": "Detect Magic",
    "duration": "2 turns",
    "range": "60′",
    "page": 172
   },
   {
    "name": "False Aura",
    "duration": "1 turn",
    "range": "30′",
    "page": 172
   },
   {
    "name": "Fascinate",
    "duration": "See below",
    "range": "30′",
    "page": 172
   },
   {
    "name": "Hypnotic Pattern",
    "duration": "Concentration",
    "range": "30′ square around the caster",
    "page": 173
   },
   {
    "name": "Improved Phantasmal Force",
    "duration": "Concentration",
    "range": "240′",
    "page": 173
   },
   {
    "name": "Invisibility",
    "duration": "Permanent (but may be broken, see below)",
    "range": "240′",
    "page": 173
   },
   {
    "name": "Magic Mouth",
    "duration": "Permanent until triggered",
    "range": "Touch",
    "page": 174
   },
   {
    "name": "Mirror Image",
    "duration": "6 turns",
    "range": "The caster",
    "page": 174
   },
   {
    "name": "Quasimorph",
    "duration": "3d4 rounds +2 per level",
    "range": "The caster",
    "page": 174
   },
   {
    "name": "Whispering Wind",
    "duration": "Special",
    "range": "1 mile per level",
    "page": 174
   }
  ],
  "3": [
   {
    "name": "Blacklight",
    "duration": "1 turn per level",
    "range": "The caster or 60′",
    "page": 175
   },
   {
    "name": "Dispel Illusion",
    "duration": "Instant",
    "range": "10′ per level",
    "page": 175
   },
   {
    "name": "Fear",
    "duration": "Instant",
    "range": "60′ cone, 30′ wide at end",
    "page": 175
   },
   {
    "name": "Hallucinatory Terrain",
    "duration": "Until touched",
    "range": "240′",
    "page": 175
   },
   {
    "name": "Invisibility 10′ Radius",
    "duration": "Permanent (but may be broken, see below)",
    "range": "120′",
    "page": 176
   },
   {
    "name": "Nondetection",
    "duration": "1 turn per level",
    "range": "The caster",
    "page": 176
   },
   {
    "name": "Paralysation",
    "duration": "6 turns or until cancelled",
    "range": "10′ per level",
    "page": 176
   },
   {
    "name": "Phantom Steed",
    "duration": "6 turns per level",
    "range": "Appears within 10′ of the caster",
    "page": 177
   },
   {
    "name": "Rope Trick",
    "duration": "2 turns per level",
    "range": "Touch",
    "page": 177
   },
   {
    "name": "Spectral Force",
    "duration": "Concentration",
    "range": "240′",
    "page": 178
   },
   {
    "name": "Suggestion",
    "duration": "4 turns +4 per level",
    "range": "30′",
    "page": 178
   },
   {
    "name": "Wraithform",
    "duration": "1 turn",
    "range": "The caster",
    "page": 178
   }
  ],
  "4": [
   {
    "name": "Confusion",
    "duration": "12 rounds",
    "range": "120′",
    "page": 178
   },
   {
    "name": "Dispel Magic",
    "duration": "Instant",
    "range": "120′",
    "page": 179
   },
   {
    "name": "Emotion",
    "duration": "Concentration",
    "range": "10′ per level",
    "page": 179
   },
   {
    "name": "Illusory Stamina",
    "duration": "3 turns per level",
    "range": "Touch",
    "page": 180
   },
   {
    "name": "Improved Invisibility",
    "duration": "4 rounds +1 per level",
    "range": "The caster or a creature touched",
    "page": 180
   },
   {
    "name": "Massmorph",
    "duration": "Permanent",
    "range": "240′",
    "page": 180
   },
   {
    "name": "Minor Creation",
    "duration": "6 turns per level",
    "range": "Touch",
    "page": 181
   },
   {
    "name": "Phantasmal Killer",
    "duration": "1 round per level",
    "range": "5′ per level",
    "page": 181
   },
   {
    "name": "Rainbow Pattern",
    "duration": "Concentration",
    "range": "30′ square around the caster",
    "page": 181
   },
   {
    "name": "Shadow Monsters",
    "duration": "1 round per level",
    "range": "30′",
    "page": 182
   },
   {
    "name": "Solid Fog",
    "duration": "1 turn",
    "range": "60′",
    "page": 182
   },
   {
    "name": "Veil of Abandonment",
    "duration": "1 turn per level",
    "range": "10′ per level",
    "page": 182
   }
  ],
  "5": [
   {
    "name": "Chaos",
    "duration": "12 rounds",
    "range": "120′",
    "page": 183
   },
   {
    "name": "Demi-Shadow Monsters",
    "duration": "1 round per level",
    "range": "30′",
    "page": 183
   },
   {
    "name": "Illusion",
    "duration": "1 round per level",
    "range": "240′",
    "page": 184
   },
   {
    "name": "Looking Glass",
    "duration": "1 round per level",
    "range": "Touch",
    "page": 184
   },
   {
    "name": "Major Creation",
    "duration": "12 turns per level (vegetable)",
    "range": "Touch",
    "page": 184
   },
   {
    "name": "Maze of Mirrors",
    "duration": "Varies by subject’s INT",
    "range": "5′ per level",
    "page": 185
   },
   {
    "name": "Projected Image",
    "duration": "6 turns",
    "range": "240′",
    "page": 185
   },
   {
    "name": "Seeming",
    "duration": "12 hours",
    "range": "10′",
    "page": 185
   },
   {
    "name": "Shadowcast",
    "duration": "Up to 6 turns +1 per level",
    "range": "30′",
    "page": 186
   },
   {
    "name": "Shadowy Transformation",
    "duration": "1d4 rounds +1 per level",
    "range": "The caster or a creature or object",
    "page": 186
   },
   {
    "name": "Time Flow",
    "duration": "6 turns per level",
    "range": "10′",
    "page": 187
   },
   {
    "name": "Visitation",
    "duration": "5 minutes",
    "range": "Unlimited",
    "page": 187
   }
  ],
  "6": [
   {
    "name": "Acid Fog",
    "duration": "1d4 rounds +1 per level",
    "range": "30′",
    "page": 188
   },
   {
    "name": "Dream Quest",
    "duration": "Permanent until fulfilled",
    "range": "60′",
    "page": 188
   },
   {
    "name": "Impersonation",
    "duration": "1 turn per level",
    "range": "The caster or a person touched",
    "page": 189
   },
   {
    "name": "Manifest Dream",
    "duration": "Varies by manifestation (see examples below)",
    "range": "The caster",
    "page": 189
   },
   {
    "name": "Mass Suggestion",
    "duration": "4 turns +4 per level",
    "range": "90′",
    "page": 190
   },
   {
    "name": "Mislead",
    "duration": "1 round per level",
    "range": "The caster",
    "page": 190
   },
   {
    "name": "Permanent Illusion",
    "duration": "Permanent",
    "range": "240′",
    "page": 191
   },
   {
    "name": "Shades",
    "duration": "1 round per level",
    "range": "30′",
    "page": 191
   },
   {
    "name": "Through the Looking Glass",
    "duration": "1 round per level",
    "range": "10′",
    "page": 192
   },
   {
    "name": "Triggered Illusion",
    "duration": "Permanent until triggered, then 1 round per level",
    "range": "240′",
    "page": 192
   },
   {
    "name": "True Seeing",
    "duration": "1 round per level",
    "range": "The caster or a creature touched",
    "page": 193
   },
   {
    "name": "Vision",
    "duration": "1 turn",
    "range": "The caster",
    "page": 193
   }
  ]
 }
} as const;
