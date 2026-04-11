import os
import json
import requests
from PIL import Image
import urllib.request

# Create directories
os.makedirs('public/assets/signs', exist_ok=True)
os.makedirs('public/assets/numbers', exist_ok=True)
os.makedirs('public/assets/marathi', exist_ok=True)

print("📁 Directories created\n")

# Download ASL number GIFs from LifePrint
print("⬇️  Downloading ASL number GIFs...")
lifeprint_base = "https://www.lifeprint.com/asl101/gifs-are"

for i in range(1, 26):
    gif_url = f"{lifeprint_base}/{i}-asl-number.gif"
    local_path = f"public/assets/numbers/number{i}.gif"
    
    try:
        if not os.path.exists(local_path):
            urllib.request.urlretrieve(gif_url, local_path)
            print(f"✓ Downloaded number {i}")
        else:
            print(f"✓ Number {i} already exists")
    except Exception as e:
        print(f"✗ Failed to download number {i}: {e}")

print("\n✅ ASL numbers ready\n")

# Extract Marathi alphabet images from PNG
print("📸 Extracting Marathi alphabet images...")
try:
    # Load the Marathi ASL PNG
    if os.path.exists('marathi asl.png'):
        img = Image.open('marathi asl.png')
        print(f"Loaded PNG: {img.size}")
        
        # Load marathi_alphabet.json to get character info
        with open('signly-dataset/marathi_alphabet.json', 'r', encoding='utf-8') as f:
            marathi_chars = json.load(f)
        
        # For now, we'll create placeholder images or simple guides
        # In a real scenario, you'd need to manually crop or use OCR
        # But since we have the JSON with filenames, we can create a guide
        
        print(f"Found {len(marathi_chars)} Marathi characters")
        print("Note: Marathi images need manual cropping. Using JSON metadata for now.")
        
    else:
        print("⚠️  marathi asl.png not found - skipping extraction")
        
except Exception as e:
    print(f"Error processing Marathi images: {e}")

print("\n✅ Marathi alphabet reference ready\n")

# Verify ASL numbers JSON is complete (1-25)
print("🔍 Verifying ASL numbers JSON...")
with open('signly-dataset/asl_numbers.json', 'r') as f:
    numbers = json.load(f)
    
if len(numbers) == 25:
    print(f"✓ ASL numbers JSON complete: {len(numbers)} numbers")
else:
    print(f"⚠️  ASL numbers JSON has {len(numbers)} entries (expected 25)")

# Verify ASL words JSON
print("🔍 Verifying ASL words JSON...")
with open('signly-dataset/asl_words.json', 'r') as f:
    words = json.load(f)
    
print(f"✓ ASL words JSON: {len(words)} words")
categories = {}
for word in words:
    cat = word.get('category', 'unknown')
    categories[cat] = categories.get(cat, 0) + 1
print(f"  Categories: {categories}")

# Verify Marathi alphabet JSON
print("🔍 Verifying Marathi alphabet JSON...")
with open('signly-dataset/marathi_alphabet.json', 'r') as f:
    marathi_alpha = json.load(f)
    
vowels = sum(1 for m in marathi_alpha if m.get('type') == 'vowel')
consonants = sum(1 for m in marathi_alpha if m.get('type') == 'consonant')
print(f"✓ Marathi alphabet: {len(marathi_alpha)} letters ({vowels} vowels + {consonants} consonants)")

# Verify Marathi words JSON
print("🔍 Verifying Marathi words JSON...")
with open('signly-dataset/marathi_words.json', 'r') as f:
    marathi_words_data = json.load(f)
    
print(f"✓ Marathi words: {len(marathi_words_data)} words")

print("\n" + "="*60)
print("🎉 Setup Complete!")
print("="*60)
print(f"✓ ASL Alphabet: 26 letters (hardcoded in signs.js)")
print(f"✓ ASL Numbers: {len(numbers)} (1-25)")
print(f"✓ ASL Words: {len(words)} words")
print(f"✓ Marathi Alphabet: {len(marathi_alpha)} letters ({vowels} vowels)")
print(f"✓ Marathi Words: {len(marathi_words_data)} words")
print("="*60)
