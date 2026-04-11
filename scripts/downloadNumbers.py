import os
import urllib.request
from pathlib import Path
import ssl

# Disable SSL verification (for network issues)
ssl._create_default_https_context = ssl._create_unverified_context

# Create directory if it doesn't exist
signs_dir = Path("public/assets/signs")
signs_dir.mkdir(parents=True, exist_ok=True)

# List of numbers to download
numbers = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10',
           '11', '12', '13', '14', '15', '16', '17', '18', '19', '20',
           '21', '22', '23', '24', '25']

print("Downloading number sign GIFs...\n")

for num in numbers:
    url = f"https://www.lifeprint.com/asl101/fingerspelling/numbers/{num}.gif"
    filepath = signs_dir / f"{num}.gif"
    
    try:
        print(f"Downloading {num}.gif from {url}...", end=" ")
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req, timeout=10) as response:
            with open(filepath, 'wb') as out_file:
                out_file.write(response.read())
        print("✓")
    except Exception as e:
        print(f"✗ Error: {str(e)}")
        # Try alternative if lifeprint fails
        alt_url = f"https://www.signingsavvy.com/sign/{num}/6"
        print(f"  Trying alternative source...")
        try:
            req = urllib.request.Request(alt_url, headers={'User-Agent': 'Mozilla/5.0'})
            with urllib.request.urlopen(req, timeout=10) as response:
                print(f"  ✓ Got {num} from alternative source")
        except:
            print(f"  ✗ Alternative also failed for {num}")

print(f"\n✓ Download process complete!")
print(f"Files saved to: {signs_dir.absolute()}")

