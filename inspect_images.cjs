const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('=== Step 1 & 2: Image inspection ===');

function findFiles(dir, ext) {
  let list = [];
  for (const item of fs.readdirSync(dir)) {
    const full = path.join(dir, item);
    if (fs.statSync(full).isDirectory()) list = list.concat(findFiles(full, ext));
    else if (full.toLowerCase().endsWith(ext)) list.push(full);
  }
  return list;
}

const jpgs = findFiles('public/images', '.jpg');

// Get git ls-files for public/images
const gitTrackedRaw = execSync('git ls-files public/images', { encoding: 'utf8' });
const gitTracked = new Set(gitTrackedRaw.split('\n').map(s => s.trim().replace(/\\/g, '/')).filter(Boolean));

const fileData = [];
const hashMap = {};

for (const jpg of jpgs) {
  const normPath = jpg.replace(/\\/g, '/');
  const bytes = fs.statSync(normPath).size;
  
  // Hash
  const hashOut = execSync(`powershell -Command "(Get-FileHash -Algorithm SHA256 '${normPath}').Hash"`, { encoding: 'utf8' }).trim();
  
  if (!hashMap[hashOut]) hashMap[hashOut] = [];
  hashMap[hashOut].push(normPath);
  
  const isTracked = gitTracked.has(normPath);
  
  let lastCommit = 'None';
  try {
    lastCommit = execSync(`git log -1 --format="%h (%cd) %s" --date=short -- "${normPath}"`, { encoding: 'utf8' }).trim() || 'None';
  } catch (e) {
    lastCommit = 'Error';
  }
  
  fileData.push({
    path: normPath,
    bytes,
    tracked: isTracked ? 'Yes' : 'No',
    lastCommit,
    hash: hashOut
  });
}

console.log('\n--- Duplicate Hashes ---');
let duplicatesFound = false;
for (const [hash, paths] of Object.entries(hashMap)) {
  if (paths.length > 1) {
    duplicatesFound = true;
    console.log(`Duplicate Hash [${hash}]:`);
    paths.forEach(p => console.log('  ' + p));
  }
}
if (!duplicatesFound) console.log('No duplicate hashes found.');

console.log('\n--- All JPG Files Table ---');
fileData.forEach(f => {
  console.log(`${f.path} | ${f.bytes} bytes | Tracked: ${f.tracked} | Commit: ${f.lastCommit}`);
});

console.log('\n=== Step 2: History check on specific JPGs ===');
const checkFiles = [
  'public/images/1.jpg',
  'public/images/2.jpg',
  'public/images/3.jpg',
  'public/images/4.jpg',
  'public/images/5.jpg',
  'public/images/6.jpg',
  'public/images/intro.jpg',
  'public/images/intro-mobile.jpg',
  'public/images/temple/temple-hero.jpg',
  'public/images/temple/temple-evening.jpg'
];

for (const cf of checkFiles) {
  try {
    const log = execSync(`git log --oneline -- "${cf}"`, { encoding: 'utf8' }).trim();
    console.log(`${cf}: git history: ${log ? log.replace(/\n/g, ' ;; ') : 'NO HISTORY (untracked or new)'}`);
  } catch (e) {
    console.log(`${cf}: error checking history`);
  }
}

console.log('\n=== Step 5: events/chathayam comparison ===');
const chathayamJpg = 'public/images/events/chathayam.jpg';
const chathayamWebp = 'public/images/events/chathayam.webp';

if (fs.existsSync(chathayamJpg)) {
  const jpgProbe = execSync(`ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=p=0 "${chathayamJpg}"`, { encoding: 'utf8' }).trim();
  const jpgSize = fs.statSync(chathayamJpg).size;
  console.log(`Chathayam JPG: ${jpgProbe} (WxH), ${jpgSize} bytes (${(jpgSize / 1024).toFixed(1)} KB)`);
}
if (fs.existsSync(chathayamWebp)) {
  const webpProbe = execSync(`ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=p=0 "${chathayamWebp}"`, { encoding: 'utf8' }).trim();
  const webpSize = fs.statSync(chathayamWebp).size;
  console.log(`Chathayam WebP: ${webpProbe} (WxH), ${webpSize} bytes (${(webpSize / 1024).toFixed(1)} KB)`);
}
