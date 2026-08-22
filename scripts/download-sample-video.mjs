import fs from 'fs';
import path from 'path';
import https from 'https';

const videoUrls = [
  'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
  'https://www.w3schools.com/html/mov_bbb.mp4',
];

function downloadFile(url, dest) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    https.get(url, (response) => {
      if (response.statusCode === 301 || response.statusCode === 302) {
        return downloadFile(response.headers.location, dest).then(resolve).catch(reject);
      }
      if (response.statusCode !== 200) {
        return reject(new Error(`Failed with status ${response.statusCode}`));
      }
      response.pipe(file);
      file.on('finish', () => {
        file.close();
        resolve();
      });
    }).on('error', (err) => {
      fs.unlink(dest, () => {});
      reject(err);
    });
  });
}

async function run() {
  const dest = path.resolve(process.cwd(), 'public/videos/hero-montage.mp4');
  const dir = path.dirname(dest);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  for (const url of videoUrls) {
    try {
      console.log(`Trying ${url}...`);
      await downloadFile(url, dest);
      console.log(`✓ Successfully downloaded sample video to ${dest}`);
      return;
    } catch (e) {
      console.error(`Failed ${url}: ${e.message}`);
    }
  }
}

run();
