# Sunshine Skyway picture/sound timeline. DUR is the measured
# voice.wav duration; every beat is anchored to words.json (sentence-by-sentence
# estimated timings) and sentences.json (exact sentence starts).
import json
import os
import wave

FPS = 30
_HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(_HERE)
VOICE = os.path.join(ROOT, "voice", "voice.wav")


def _voice_dur():
    with wave.open(VOICE, "rb") as w:
        return w.getnframes() / w.getframerate()


DUR = _voice_dur()                       # 67.599 s (measured)
TOTAL = int(round(DUR * FPS))
fr = lambda f: f / FPS

WORDS = json.load(open(os.path.join(ROOT, "voice", "words.json"), encoding="utf-8"))


def word_start(word, occurrence=0):
    """start time of the n-th occurrence of a word in words.json"""
    hits = [w for w in WORDS if w["word"] == word]
    return float(hits[occurrence]["start"])


def word_end(word, occurrence=0):
    hits = [w for w in WORDS if w["word"] == word]
    return float(hits[occurrence]["end"])


# sentence starts (exact, from sentences.json) -- the reliable anchors
SENT = {0: 0.0, 1: 4.507, 2: 9.889, 3: 14.308, 4: 19.806, 5: 24.255, 6: 26.692, 7: 32.073, 8: 38.155, 9: 41.145, 10: 43.699, 11: 46.777, 12: 54.841}

# ---- anchors from the narration (words.json / sentences.json) ----
# Legacy names kept so music.py / sfx.py / mix.py need no structural changes.
HOOK_END = SENT[1]                       # setting: Tampa Bay
SETTING_END = SENT[3]  # thunderstorm
HOOP = SENT[2]
SLIP = SENT[2]  # ship heading upstream
BURST_SENT = 21.573
BURST = 21.573
NOWARN = SENT[5]
BLAST = SENT[5]  # span fell
WALL = SENT[6]
GALLONS = SENT[6]  # vehicles lost / deaths
WAVE = SENT[7]  # luckily
TEA = SENT[9]  # plank analogy
WAKE = SENT[11]  # new bridge
SNAP = 21.573
DIED2 = SENT[11]
LUCKILY = SENT[7]
UNLUCKY = SENT[8]
VAT = SENT[9]
HOOPS = SENT[9]
STRAIN = SENT[3]  # thunderstorm
BALLOON = SENT[9]
POP = SENT[10]  # stool knocked away
AFTER = SENT[11]  # new bridge / dolphins
CENTURY = SENT[12]
THEATRE = 58.626  # memorial
STILL = SENT[12]
END = DUR

# music dropout: silent from the pier strike through the deaths,
# returning at "Luckily" (deadpan double line).
QUAKE = BURST_SENT
DROPOUT_START = QUAKE
RETURN = LUCKILY
CRASH = SNAP
BOWL_ANALOGY = BALLOON
LAKE = SENT[12]  # golden sails callback

# music sections (name, start, end) — also the mix level-automation sections.
# "action" is the 2 s build into the burst (snare roll into the dead stop);
# the burst itself is the dropout.
SECTIONS = [
    ("hook", 0.0, HOOK_END),
    ("setting", HOOK_END, SETTING_END),
    ("action", SETTING_END, QUAKE),
    ("dropout", QUAKE, RETURN),
    ("return", RETURN, BOWL_ANALOGY),
    ("bowl", BOWL_ANALOGY, AFTER),
    ("consequence", AFTER, LAKE),
    ("callback", LAKE, DUR),
]


def words(path):
    return json.load(open(path, encoding="utf-8"))
