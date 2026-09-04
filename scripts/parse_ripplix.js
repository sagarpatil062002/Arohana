const fs = require('fs');
const html = fs.readFileSync('C:\\Users\\sagar\\.gemini\\antigravity-ide\\brain\\4d6b2b73-755b-4732-89bf-391e84fd2b75\\.system_generated\\steps\\832\\content.md', 'utf8');

const marker = 'data-page="';
const start = html.indexOf(marker);
if (start !== -1) {
  const jsonStart = start + marker.length;
  let jsonEnd = html.indexOf('">', jsonStart);
  if (jsonEnd === -1) jsonEnd = html.indexOf('"', jsonStart);
  let rawJson = html.slice(jsonStart, jsonEnd);
  rawJson = rawJson.replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&#039;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
  const parsed = JSON.parse(rawJson);
  const lib = parsed.props.selectedLibrary;
  if (lib) {
    console.log('Title:', lib.title);
    console.log('Slug:', lib.slug);
    console.log('Description:', lib.description);
    console.log('Video:', lib.video_url || lib.video_path || lib.video);
    console.log('Source URL:', lib.source_url || lib.website_url || lib.live_preview_url);
    console.log('Attributes:', Object.keys(lib));
    console.log('Data:', JSON.stringify(lib, null, 2));
  } else {
    console.log('No selectedLibrary, checking libraries count:', parsed.props.libraries?.length);
  }
}
