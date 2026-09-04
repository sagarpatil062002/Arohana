import http from 'http';

const routes = [
  '/',
  '/about',
  '/services',
  '/work',
  '/work/raysons-group',
  '/work/loom-crafts',
  '/work/picturetime',
  '/work/she',
  '/work/misu',
  '/work/rr-skins',
  '/tourin',
  '/indian-army-projects',
  '/contact',
  '/sitemap.xml',
  '/robots.txt',
];

async function checkRoute(route) {
  return new Promise((resolve, reject) => {
    http.get(`http://localhost:3000${route}`, (res) => {
      let data = '';
      res.on('data', (chunk) => (data += chunk));
      res.on('end', () => {
        resolve({ route, statusCode: res.statusCode, length: data.length });
      });
    }).on('error', (err) => reject(err));
  });
}

async function run() {
  console.log('Testing all static routes against Next.js server on http://localhost:3000 ...\n');
  let allOk = true;
  for (const route of routes) {
    try {
      const res = await checkRoute(route);
      const isOk = res.statusCode === 200;
      console.log(`[${isOk ? 'OK' : 'FAIL'}] ${route.padEnd(28)} -> Status: ${res.statusCode} | Size: ${res.length} bytes`);
      if (!isOk) allOk = false;
    } catch (e) {
      console.error(`[ERROR] ${route} -> ${e.message}`);
      allOk = false;
    }
  }

  if (allOk) {
    console.log('\nAll 15 routes returned HTTP 200 OK with complete static payload!');
  } else {
    process.exit(1);
  }
}

run();
