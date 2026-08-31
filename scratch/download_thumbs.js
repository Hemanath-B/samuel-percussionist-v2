const https = require('https');
const fs = require('fs');
const path = require('path');

const thumbsDir = path.join(__dirname, 'assets', 'images', 'thumbnails');
if (!fs.existsSync(thumbsDir)) {
  fs.mkdirSync(thumbsDir, { recursive: true });
}

const videos = [
  { id: 'GfLP71iUDK0', name: 'appadi_podu' },
  { id: '1H1RjNcQwN8', name: 'kodambakkam_area' },
  { id: '0fadQBgPrxk', name: 'speed_groove_short' },
  { id: 'q0Fq0OQ3gnI', name: 'interlude_fire' },
  { id: '2Errg_i9BxM', name: 'kathoram_lolakku' },
  { id: 'LwcAxYatW6A', name: 'ranjithame_cover' },
  { id: 'VmXm3POijcw', name: 'thavil_patch' },
  { id: '4wmJNR2ywOo', name: 'duggi_patch' },
  { id: 'a_B3YYPVl-4', name: 'techno_kit' },
  { id: 'wt_d3EWg99I', name: 'seer_yesu' }
];

function downloadThumb(id, filename) {
  return new Promise((resolve) => {
    const urls = [
      `https://img.youtube.com/vi/${id}/maxresdefault.jpg`,
      `https://img.youtube.com/vi/${id}/hqdefault.jpg`
    ];

    function tryUrl(index) {
      if (index >= urls.length) {
        resolve({ id, success: false });
        return;
      }
      https.get(urls[index], (res) => {
        if (res.statusCode === 200 && parseInt(res.headers['content-length'] || '0', 10) > 2000) {
          const filePath = path.join(thumbsDir, `${filename}.jpg`);
          const fileStream = fs.createWriteStream(filePath);
          res.pipe(fileStream);
          fileStream.on('finish', () => {
            fileStream.close();
            console.log(`Saved thumbnail for ${id} (${filename}.jpg) from ${urls[index]}`);
            resolve({ id, success: true, file: `${filename}.jpg`, url: urls[index] });
          });
        } else {
          tryUrl(index + 1);
        }
      }).on('error', () => tryUrl(index + 1));
    }

    tryUrl(0);
  });
}

async function run() {
  for (const v of videos) {
    await downloadThumb(v.id, v.name);
  }
}

run();
