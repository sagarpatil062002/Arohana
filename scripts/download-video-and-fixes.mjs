import fs from 'fs';
import path from 'path';
import https from 'https';

const remainingAssets = [
  { path: 'public/images/home/strip-sampark.jpg', url: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80' },
  { path: 'public/images/work/sampark-thumb.jpg', url: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=600&q=80' },
  { path: 'public/images/army/sampark-1.jpg', url: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80' },
  { path: 'public/videos/hero-montage.mp4', url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4' },
];

function downloadFile(url, dest) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    https.get(url, (response) => {
      if (response.statusCode === 301 || response.statusCode === 302) {
        return downloadFile(response.headers.location, dest).then(resolve).catch(reject);
      }
      if (response.statusCode !== 200) {
        return reject(new Error(`Failed to download ${url}: Status ${response.statusCode}`));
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
  for (const item of remainingAssets) {
    const dest = path.resolve(process.cwd(), item.path);
    const dir = path.dirname(dest);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    try {
      console.log(`Downloading ${item.path}...`);
      await downloadFile(item.url, dest);
      console.log(`✓ Finished ${item.path}`);
    } catch (err) {
      console.error(`✗ Error on ${item.path}: ${err.message}`);
    }
  }
}

run();
