const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const signsDir = path.join(__dirname, '..', 'public', 'assets', 'signs');
if (!fs.existsSync(signsDir)) fs.mkdirSync(signsDir, { recursive: true });

const numbers = Array.from({ length: 20 }, (_, i) => (i + 1).toString());
const words = [
  { name: 'hello', url: 'https://media.asluniversity.com/gifs/h/hello.gif' },
  { name: 'please', url: 'https://media.asluniversity.com/gifs/p/please.gif' },
  { name: 'thank-you', url: 'https://media.asluniversity.com/gifs/t/thank-you.gif' },
  { name: 'yes', url: 'https://media.asluniversity.com/gifs/y/yes.gif' },
  { name: 'no', url: 'https://media.asluniversity.com/gifs/n/no.gif' },
  { name: 'water', url: 'https://media.asluniversity.com/gifs/w/water.gif' },
  { name: 'food', url: 'https://media.asluniversity.com/gifs/f/food.gif' },
  { name: 'mother', url: 'https://media.asluniversity.com/gifs/m/mother.gif' },
  { name: 'father', url: 'https://media.asluniversity.com/gifs/f/father.gif' }
];

function download(name, url) {
  const filename = path.join(signsDir, `${name}.gif`);
  
  // Force re-download if the file is too small (meaning it's a 404 page)
  if (fs.existsSync(filename) && fs.statSync(filename).size > 6000) {
    return;
  }

  try {
    const cmd = `curl.exe -L -H "User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64)" -o "${filename}" "${url}"`;
    execSync(cmd, { stdio: 'ignore' });
    if (fs.existsSync(filename) && fs.statSync(filename).size > 6000) {
      console.log(`✓ ${name}.gif`);
    } else {
      if (fs.existsSync(filename)) fs.unlinkSync(filename);
      // console.log(`✗ ${name}.gif failed`);
    }
    // Sleep a bit to avoid rate limiting
    execSync('powershell.exe -Command "Start-Sleep -Milliseconds 500"');
  } catch (err) {
    // console.log(`✗ ${name}.gif error`);
  }
}

async function run() {
  console.log('Cleaning up invalid files...');
  const files = fs.readdirSync(signsDir);
  for (const f of files) {
    const p = path.join(signsDir, f);
    if (fs.statSync(p).size < 6000 && f.endsWith('.gif')) {
      fs.unlinkSync(p);
    }
  }

  console.log('Downloading numbers from ASL University CDN...');
  for (const n of numbers) {
    const url = `https://media.asluniversity.com/fingerspelling/numbers/${n}.gif`;
    download(n, url);
  }
  
  console.log('Downloading words...');
  for (const w of words) {
    download(w.name, w.url);
  }
  
  console.log('Done!');
}

run();
