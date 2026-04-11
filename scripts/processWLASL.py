
import os
import shutil
import json

src = "scripts/wlasl-data/videos"
dst = "public/assets/word-signs"
os.makedirs(dst, exist_ok=True)

# Copy first video for each word
if os.path.exists(src):
    words = os.listdir(src)
    for word in words:
        word_dir = os.path.join(src, word)
        if os.path.isdir(word_dir):
            videos = [f for f in os.listdir(word_dir) if f.endswith(".mp4")]
            if videos:
                src_file = os.path.join(word_dir, videos[0])
                dst_file = os.path.join(dst, f"{word.lower()}.mp4")
                shutil.copy2(src_file, dst_file)
                print(f"✓ {word}")

print("Done! Run: python scripts/updateWordSigns.py")
