import os
import json

print("""
To download from Kaggle:

1. Go to kaggle.com and create a free account
2. Go to Account Settings → API → Create New Token
   This downloads kaggle.json to your computer
3. Place kaggle.json in C:/Users/YOUR_NAME/.kaggle/kaggle.json
4. Run: pip install kaggle
5. Run these commands:

   kaggle datasets download -d risangbaskoro/wlasl-processed
   unzip wlasl-processed.zip -d scripts/wlasl-data/

6. Then run: python scripts/processWLASL.py
   to copy the videos to public/assets/word-signs/
""")

# Process script after kaggle download
process_script = '''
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
'''

with open("scripts/processWLASL.py", "w") as f:
    f.write(process_script)
print("✓ Created scripts/processWLASL.py")
