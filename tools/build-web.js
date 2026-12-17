// Builds docs/index.html (the website + phone app) from app/app.html.
// app/app.html is the same page that runs as the Claude artifact.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const src = fs.readFileSync(path.join(root, 'app/app.html'), 'utf8');
// The app's version is a fingerprint of app/app.html: any change makes a new version.
const version = require('crypto').createHash('sha256').update(src).digest('hex').slice(0, 10);
const head = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#f2b134">
<link rel="manifest" href="manifest.webmanifest">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<link rel="icon" href="icon-192.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Dog Duty">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<script src="capacitor.js"></script>
<script>window.APP_VERSION="${version}";window.APP_REPO="MILLSBOSS/Dog-You-Wish-You-Had";</script>
<style>[hidden]{display:none!important}img{max-width:100%}\n:root{padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px);-webkit-text-size-adjust:100%}\nhtml,body{margin:0}</style>
</head>
<body>
`;
const sw = `<script>try{if('serviceWorker' in navigator&&!(window.Capacitor&&window.Capacitor.isNativePlatform&&window.Capacitor.isNativePlatform())&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{})}catch(e){}</script>`;
fs.writeFileSync(path.join(root, 'docs/index.html'), head + src + '\n' + sw + '\n</body>\n</html>\n');
fs.copyFileSync(path.join(root, 'node_modules/@capacitor/core/dist/capacitor.js'), path.join(root, 'docs/capacitor.js'));
fs.writeFileSync(path.join(root, 'docs/version.json'), JSON.stringify({version}) + '\n');
console.log('Built docs/index.html, version ' + version);
