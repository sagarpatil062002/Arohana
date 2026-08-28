const fs = require('fs');

async function main() {
  const res = await fetch('http://localhost:3000/indian-army-projects');
  const html = await res.text();
  fs.writeFileSync('scratch_army_rendered.html', html);
  console.log('HTML length:', html.length);
  
  const imgs = [...html.matchAll(/<img[^>]+>/g)].map(m => m[0]);
  console.log('\n--- All IMG tags (' + imgs.length + ') ---');
  imgs.forEach(i => console.log(i));
  
  const videos = [...html.matchAll(/<video[^>]+>/g)].map(m => m[0]);
  console.log('\n--- All VIDEO tags (' + videos.length + ') ---');
  videos.forEach(v => console.log(v));

  const bgMatches = [...html.matchAll(/url\([^)]+\)/gi)].map(m => m[0]);
  console.log('\n--- All url() matches (' + bgMatches.length + ') ---');
  bgMatches.forEach(b => console.log(b));

  const scripts = [...html.matchAll(/<script[^>]*src="([^"]+)"/gi)].map(m => m[1]);
  console.log('\n--- All Scripts (' + scripts.length + ') ---');
  scripts.forEach(s => console.log(s));
}

main().catch(console.error);
