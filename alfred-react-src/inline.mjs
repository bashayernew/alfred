import fs from 'fs';
import path from 'path';

const distDir = '/tmp/spline-demo/dist';
const publicDir = '/tmp/spline-demo/public';
let html = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');

// Inline CSS
html = html.replace(
  /<link rel="stylesheet" crossorigin href="([^"]+)">/g,
  (_, href) => {
    const file = path.join(distDir, href.replace(/^\//, ''));
    if (fs.existsSync(file)) {
      const css = fs.readFileSync(file, 'utf8');
      return `<style>${css}</style>`;
    }
    return _;
  }
);

// Inline JS
html = html.replace(
  /<script type="module" crossorigin src="([^"]+)"><\/script>/g,
  (_, src) => {
    const file = path.join(distDir, src.replace(/^\//, ''));
    if (fs.existsSync(file)) {
      let js = fs.readFileSync(file, 'utf8');
      // Embed public assets as base64 - match both quoted and backtick strings
      const assetRe = /([`"'])(\/([\w.-]+\.(png|jpg|jpeg|svg|webp|gif)))\1/g;
      js = js.replace(assetRe, (match, quote, fullPath, assetPath) => {
        const imgFile = path.join(publicDir, assetPath);
        if (fs.existsSync(imgFile)) {
          const ext = path.extname(assetPath).slice(1).replace('jpg', 'jpeg');
          const mime = ext === 'svg' ? 'image/svg+xml' : `image/${ext}`;
          const b64 = fs.readFileSync(imgFile).toString('base64');
          console.log(`  📷 Embedded ${assetPath} (${Math.round(b64.length*3/4/1024)}KB)`);
          return `${quote}data:${mime};base64,${b64}${quote}`;
        }
        return match;
      });
      return `<script type="module">${js}</script>`;
    }
    return _;
  }
);

html = html.replace(/<link rel="modulepreload"[^>]+>/g, '');

const out = '/tmp/spline-demo/bundle.html';
fs.writeFileSync(out, html);
console.log(`✅ bundle.html written (${(fs.statSync(out).size / 1024 / 1024).toFixed(1)} MB)`);
