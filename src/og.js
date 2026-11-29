// Genera la imagen de vista previa (og:image) con Chrome sin ventana: img/og.png y img/og-en.png, 1200 × 627 a 2x.
const { execFileSync } = require('child_process');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
for (const [lang, archivo] of [['es', 'og.png'], ['en', 'og-en.png']]) {
  const url = 'file://' + path.join(__dirname, 'og.html') + '?lang=' + lang;
  execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=2', '--window-size=1200,627',
    '--allow-file-access-from-files', '--virtual-time-budget=2000', '--screenshot=' + path.join(ROOT, 'img', archivo), url], { stdio: 'ignore' });
  console.log('img/' + archivo);
}
