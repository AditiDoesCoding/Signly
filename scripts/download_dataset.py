"""
Signly Dataset Download Script
================================
Run this script to download all sign language images and GIFs
for your Signly app.

Usage:
  python scripts/download_dataset.py

Requirements:
  pip install requests
"""

import os
import time
import requests

# ── Output directories ────────────────────────────────────────────────────
DIRS = [
    "public/assets/signs",
    "public/assets/marathi",
    "public/assets/word-signs",
    "public/assets/marathi-words",
]

for d in DIRS:
    os.makedirs(d, exist_ok=True)
    print(f"✓ Created {d}")

def download(url, path, label):
    if os.path.exists(path):
        print(f"  ⟳ Skip (exists): {label}")
        return True
    try:
        r = requests.get(url, timeout=10, headers={"User-Agent": "Mozilla/5.0"})
        if r.status_code == 200:
            with open(path, "wb") as f:
                f.write(r.content)
            print(f"  ✓ {label}")
            return True
        else:
            print(f"  ✗ {label} — HTTP {r.status_code}")
            return False
    except Exception as e:
        print(f"  ✗ {label} — {e}")
        return False

# ── ASL Alphabet A-Z ──────────────────────────────────────────────────────
print("\n📥 Downloading ASL Alphabet (A-Z)...")
ASL_ALPHABET_BASE = "https://www.lifeprint.com/asl101/fingerspelling/abc-gifs"
for letter in "abcdefghijklmnopqrstuvwxyz":
    url = f"{ASL_ALPHABET_BASE}/{letter}.gif"
    path = f"public/assets/signs/{letter}.gif"
    download(url, path, f"ASL letter {letter.upper()}")
    time.sleep(0.2)

# ── ASL Numbers 1-25 ──────────────────────────────────────────────────────
print("\n📥 Downloading ASL Numbers (1-25)...")
NUMBER_URLS = {
    "1":  "https://www.lifeprint.com/asl101/gifs-are/1-asl-number.gif",
    "2":  "https://www.lifeprint.com/asl101/gifs-are/2-asl-number.gif",
    "3":  "https://www.lifeprint.com/asl101/gifs-are/3-asl-number.gif",
    "4":  "https://www.lifeprint.com/asl101/gifs-are/4-asl-number.gif",
    "5":  "https://www.lifeprint.com/asl101/gifs-are/5-asl-number.gif",
    "6":  "https://www.lifeprint.com/asl101/gifs-are/6-asl-number.gif",
    "7":  "https://www.lifeprint.com/asl101/gifs-are/7-asl-number.gif",
    "8":  "https://www.lifeprint.com/asl101/gifs-are/8-asl-number.gif",
    "9":  "https://www.lifeprint.com/asl101/gifs-are/9-asl-number.gif",
    "10": "https://www.lifeprint.com/asl101/gifs-are/10-asl-number.gif",
    "11": "https://www.lifeprint.com/asl101/gifs-are/11-asl-number.gif",
    "12": "https://www.lifeprint.com/asl101/gifs-are/12-asl-number.gif",
    "13": "https://www.lifeprint.com/asl101/gifs-are/13-asl-number.gif",
    "14": "https://www.lifeprint.com/asl101/gifs-are/14-asl-number.gif",
    "15": "https://www.lifeprint.com/asl101/gifs-are/15-asl-number.gif",
    "16": "https://www.lifeprint.com/asl101/gifs-are/16-asl-number.gif",
    "17": "https://www.lifeprint.com/asl101/gifs-are/17-asl-number.gif",
    "18": "https://www.lifeprint.com/asl101/gifs-are/18-asl-number.gif",
    "19": "https://www.lifeprint.com/asl101/gifs-are/19-asl-number.gif",
    "20": "https://www.lifeprint.com/asl101/gifs-are/20-asl-number.gif",
    "21": "https://www.lifeprint.com/asl101/gifs-are/21-asl-number.gif",
    "22": "https://www.lifeprint.com/asl101/gifs-are/22-asl-number.gif",
    "23": "https://www.lifeprint.com/asl101/gifs-are/23-asl-number.gif",
    "24": "https://www.lifeprint.com/asl101/gifs-are/24-asl-number.gif",
    "25": "https://www.lifeprint.com/asl101/gifs-are/25-asl-number.gif",
}

for num, url in NUMBER_URLS.items():
    path = f"public/assets/signs/number{num}.gif"
    download(url, path, f"ASL number {num}")
    time.sleep(0.2)

# ── ASL Word Signs (from SigningSavvy / WLASL) ───────────────────────────
print("\n📥 Downloading ASL Word Signs...")
ASL_WORDS = [
    "hello", "goodbye", "thank-you", "please", "sorry",
    "yes", "no", "help", "good", "bad",
    "water", "food", "eat", "drink", "sleep",
    "more", "stop", "come", "go", "want",
    "love", "happy", "sad", "angry", "tired",
    "mother", "father", "sister", "brother", "friend",
    "school", "learn", "book", "doctor", "hospital",
    "pain", "home", "car", "money", "work",
    "name", "hot", "cold", "big", "small",
    "beautiful", "dog", "cat", "bird", "understand"
]

# Try Lifeprint word signs
WORD_BASE = "https://www.lifeprint.com/asl101/gifs-lessons"
for word in ASL_WORDS:
    url = f"{WORD_BASE}/{word}.gif"
    path = f"public/assets/word-signs/{word}.gif"
    success = download(url, path, f"ASL word: {word}")
    if not success:
        # Try alternate URL format
        url2 = f"https://www.signasl.org/gifs/{word}.gif"
        download(url2, path, f"ASL word (alt): {word}")
    time.sleep(0.3)

# ── Marathi Sign Language Images ─────────────────────────────────────────
print("\n📥 Marathi Sign Language images...")
print("""
  ⚠️  Marathi sign images need to be manually cropped from 
  the Marathi sign language chart image you have (marathi_asl.png)
  
  Steps:
  1. Open marathi_asl.png in Paint or any image editor
  2. Crop each sign to its own image
  3. Save as: public/assets/marathi/a.jpg, aa.jpg, i.jpg etc.
  
  Filename reference:
  a.jpg, aa.jpg, i.jpg, ii.jpg, u.jpg, uu.jpg
  e.jpg, ai.jpg, o.jpg, au.jpg
  ka.jpg, kha.jpg, ga.jpg, gha.jpg, nga.jpg
  cha.jpg, chha.jpg, ja.jpg, jha.jpg, nya.jpg
  ta_hard.jpg, tha_hard.jpg, da_hard.jpg, dha_hard.jpg, na_hard.jpg
  ta.jpg, tha.jpg, da.jpg, dha.jpg, na.jpg
  pa.jpg, pha.jpg, ba.jpg, bha.jpg, ma.jpg
  ya.jpg, ra.jpg, la.jpg, va.jpg
  sha.jpg, shha.jpg, sa.jpg, ha.jpg, la2.jpg
  ksha.jpg, dnya.jpg
""")

print("\n✅ Download complete!")
print("Check public/assets/ for downloaded files.")
print("Any failed downloads can be found manually at lifeprint.com")
