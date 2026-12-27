const LANGUAGES = { en: 'English', ja: '日本語', zh: '中文' };
const words = {
  title: { en: 'WordPress and Rails, running inside a browser tab', ja: 'WordPress も Rails も、ブラウザのタブの中で動く', zh: 'WordPress 和 Rails，\n直接在浏览器标签页里运行' },
  lead: {
    en: 'These Linux images were not rebuilt for WebAssembly, and there is no server. Log in, write a post, add a record: it all happens in your tab.',
    ja: 'Linux のイメージを、WebAssembly 用に作り直さずに動かしています。サーバーはありません。ログインも、記事の公開も、データの追加も、すべてこのタブの中で動きます。',
    zh: '这些 Linux 镜像没有为 WebAssembly 重新构建，也没有服务器。登录、发布文章、添加数据，全部在你的标签页中完成。'
  },
  yes: { en: 'Your browser can run all four.', ja: 'お使いのブラウザで、4つとも動かせます。', zh: '你的浏览器可以运行全部四个应用。' },
  maybe: {
    en: 'Your browser has what is needed, but this is untested on phones and may run out of memory.',
    ja: '必要な機能はそろっていますが、スマホでの動作は未確認です。メモリが足りずに止まるかもしれません。',
    zh: '你的浏览器具备所需功能，但尚未在手机上验证，可能会因内存不足而停止。'
  },
  no: {
    en: 'The applications do not run in this browser: it lacks a WebAssembly feature they need (JSPI). They run in a recent Chrome, Edge or Firefox on a computer.',
    ja: 'お使いのブラウザでは動きません。必要な WebAssembly の機能（JSPI）がないためです。パソコンの新しい Chrome、Edge、Firefox なら動きます。',
    zh: '这些应用无法在你的浏览器中运行，因为缺少所需的 WebAssembly 功能（JSPI）。请在电脑上使用新版 Chrome、Edge 或 Firefox。'
  },
  send: { en: 'Send the link to a computer', ja: 'パソコンにリンクを送る', zh: '把链接发送到电脑' },
  copy: { en: 'Copy the link', ja: 'リンクをコピー', zh: '复制链接' },
  copied: { en: 'Link copied', ja: 'リンクをコピーしました', zh: '链接已复制' },
  read: { en: 'View the code', ja: 'コードを見る', zh: '查看代码' },
  open: { en: 'Open {name}', ja: '{name} を動かす', zh: '运行 {name}' },
  source: { en: 'Code', ja: 'コード', zh: '代码' },
  figures: { en: '{seconds} s to start, {size} MB', ja: '起動まで{seconds}秒、{size} MB', zh: '启动 {seconds} 秒，{size} MB' },
  wordpress: { en: 'Log in and publish a post', ja: 'ログインして記事を公開する', zh: '登录并发布文章' },
  rails: { en: 'Add, edit and delete records', ja: 'データを追加、編集、削除する', zh: '添加、编辑和删除数据' },
  django: { en: 'Use the admin and search it', ja: '管理画面で追加して検索する', zh: '在管理后台添加并搜索' },
  nextjs: { en: 'Save with Server Actions', ja: 'Server Actions で保存する', zh: '用 Server Actions 保存' },
  measured: {
    en: 'Time until the application can be used, download included, measured in Chrome on an M4 Pro Mac. WordPress and Django: demo / demo.',
    ja: '起動までの時間は、ダウンロードを含めて M4 Pro の Mac の Chrome で測りました。WordPress と Django は demo / demo でログインできます。',
    zh: '启动时间含下载，在 M4 Pro Mac 的 Chrome 中测得。WordPress 和 Django 用 demo / demo 登录。'
  },
  build: { en: 'An ordinary Dockerfile is enough', ja: '必要なのは、いつもの Dockerfile', zh: '只需要普通的 Dockerfile' },
  buildText: {
    en: 'This is the end of the one for Next.js. It starts from the official Node.js image, and nothing in it is about WebAssembly.',
    ja: 'これは Next.js のイメージを作る Dockerfile の後半です。公式の Node.js イメージから始まり、WebAssembly のための記述はありません。',
    zh: '这是构建 Next.js 镜像的 Dockerfile 的后半部分。它从官方 Node.js 镜像开始，没有任何与 WebAssembly 有关的内容。'
  },
  buildMore: {
    en: 'The four applications got only a few settings for living inside a page, such as the path they are served under.',
    ja: '4つのアプリに足したのは、配信するパスなど、ページの中で動かすための少しの設定だけです。',
    zh: '四个应用只增加了少量在页面内运行所需的设置，例如访问路径。'
  },
  way: { en: 'Where a click goes', ja: 'クリックは、どこへ届くか', zh: '一次点击会去哪里' },
  way1: { en: 'The tab catches it', ja: 'タブの中で受け取る', zh: '在标签页内接收' },
  way1Text: { en: 'A service worker takes the request before it reaches the network.', ja: 'Service Worker が、ネットワークに出る前に要求を受け取ります。', zh: 'Service Worker 在请求发往网络之前将其接收。' },
  way2: { en: 'Nautra runs Linux programs', ja: 'Nautra が Linux のプログラムを動かす', zh: 'Nautra 运行 Linux 程序' },
  way2Text: { en: 'It translates their arm64 code to WebAssembly as they run, and answers their system calls with a kernel of its own.', ja: 'arm64 の命令を、動かしながら WebAssembly に変換します。システムコールには、Nautra のカーネルが答えます。', zh: '它在运行时把 arm64 指令转换为 WebAssembly，并用自己的内核响应系统调用。' },
  way3: { en: 'The usual server answers', ja: 'いつものサーバーが答える', zh: '由熟悉的服务器响应' },
  way3Text: { en: 'Puma, gunicorn, PHP or Node.js answers over HTTP, and the data goes into an SQLite file.', ja: 'Puma、gunicorn、PHP、Node.js が HTTP で応答し、データは SQLite のファイルに入ります。', zh: 'Puma、gunicorn、PHP 或 Node.js 通过 HTTP 响应，数据写入 SQLite 文件。' },
  know: { en: 'Before you try it', ja: '試す前に', zh: '试用之前' },
  know1: { en: 'It needs a recent Chrome, Edge or Firefox on a computer. It does not run on an iPhone.', ja: 'パソコンの新しい Chrome、Edge、Firefox が必要です。iPhone では動きません。', zh: '需要电脑上的新版 Chrome、Edge 或 Firefox，无法在 iPhone 上运行。' },
  know2: { en: 'The first visit downloads 31 to 87 MB, depending on the application.', ja: '初回は、アプリによって31〜87 MB をダウンロードします。', zh: '首次访问需下载 31 至 87 MB，因应用而异。' },
  know3: { en: 'It takes one to two gigabytes of memory while it runs.', ja: '動いている間は、1〜2 GB ほどのメモリを使います。', zh: '运行时约占用 1 至 2 GB 内存。' },
  know4: { en: 'What you write stays in your tab, and is gone when you reload.', ja: '書いた内容はタブの中だけにあり、再読み込みすると消えます。', zh: '你写入的内容只保存在标签页中，刷新后就会消失。' },
  nautra: { en: 'Nautra on GitHub', ja: 'GitHub の Nautra', zh: 'GitHub 上的 Nautra' },
  code: { en: 'Code of this page', ja: 'このページのコード', zh: '本页面的代码' },
  marks: {
    en: 'The logos belong to their projects and only name what is used here. These are not official projects of theirs. The Nautra logo is a trademark of Aid-On.',
    ja: 'ロゴは各プロジェクトのもので、使っているものを示すために載せています。各プロジェクトの公式のものではありません。Nautra のロゴは Aid-On の商標です。',
    zh: '各标志归各自项目所有，仅用于说明所使用的软件，本站并非其官方项目。Nautra 标志是 Aid-On 的商标。'
  }
};

// Top, left and right of a slab, and the logo on it.
const SLABS = {
  sqlite: ['#e8f3f9', '#1b6d94', '#0f4f70'],
  wordpress: ['#e6f1f6', '#2b87b0', '#1c617f'],
  rails: ['#f7eef0', '#e02a2b', '#b80001'],
  django: ['#e7f4ec', '#17694a', '#0b3d2a'],
  nextdotjs: ['#f2f2f2', '#6b6b6b', '#444444'],
  php: ['#eeeff8', '#777bb4', '#5a5f95'],
  ruby: ['#fbe9e6', '#d9534a', '#b3261f'],
  python: ['#fff6d6', '#4b8bbe', '#306998'],
  nodedotjs: ['#eaf5e8', '#5fa04e', '#417e38'],
  alpinelinux: ['#e6f0f5', '#2a7299', '#0d597f'],
  nautra: ['#2c1f5e', '#654ff0', '#3c1aa6']
};
const APPS = [
  { id: 'wordpress', name: 'WordPress', seconds: 20, size: 87, slabs: ['alpinelinux', 'php', 'wordpress', 'sqlite'] },
  { id: 'rails', name: 'Rails', seconds: 24, size: 82, slabs: ['alpinelinux', 'ruby', 'rails', 'sqlite'] },
  { id: 'django', name: 'Django', seconds: 15, size: 31, slabs: ['alpinelinux', 'python', 'django', 'sqlite'] },
  { id: 'nextjs', name: 'Next.js', seconds: 34, size: 74, slabs: ['alpinelinux', 'nodedotjs', 'nextdotjs', 'sqlite'] }
];
// The applications need WebAssembly that can wait (JSPI), and a service worker.
const able = typeof WebAssembly.Suspending === 'function' && typeof WebAssembly.promising === 'function' && 'serviceWorker' in navigator;
const phone = navigator.userAgentData?.mobile ?? /Android|iPhone|iPad|Mobile/.test(navigator.userAgent);
const device = able ? (phone ? 'maybe' : 'yes') : 'no';
document.documentElement.dataset.device = device;

const code = id => `https://github.com/nautrahq/sandbox-nautra-${id}`;
const site = id => `https://sandbox-${id}.nautra.dev/`;

// One slab, 300 wide, with its back corner at 0, 0 of its own group.
function slab(name, x, y, scale, delay) {
  const [top, left, right] = SLABS[name];
  const size = name === 'rails' ? 62 : 54;
  const at = (100 - size) / 2;
  return `<g transform="translate(${x} ${y}) scale(${scale})"><g class="slab" style="animation-delay:${delay}ms"><path d="M0 65 150 130V152L0 87Z" fill="${left}"/><path d="M300 65 150 130V152L300 87Z" fill="${right}"/><path d="M150 0 300 65 150 130 0 65Z" fill="${top}"/><path d="M0 65 150 130 300 65" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.5"/><image href="logos/${name}.svg" x="${at}" y="${at}" width="${size}" height="${size}" transform="matrix(1.5 .65 -1.5 .65 150 0)"/></g></g>`;
}

function together() {
  const [W, D, T, top] = [1240, 250, 30, 236];
  const mid = D / 2;
  const cut = (mid / 65) * 150;
  const y = n => top + n;
  const plate = `<path d="M0 ${y(mid)} ${cut} ${y(D)}H${W - cut}L${W} ${y(mid)}V${y(mid + T)}L${W - cut} ${y(D + T)}H${cut}L0 ${y(mid + T)}Z" fill="#3c1aa6"/><path d="M0 ${y(mid)} ${cut} ${y(D)}V${y(D + T)}L0 ${y(mid + T)}Z" fill="#7b68ff"/><path d="M${cut} ${y(D)}H${W - cut}V${y(D + T)}H${cut}Z" fill="#654ff0"/><path d="M${cut} ${y(0)}H${W - cut}L${W} ${y(mid)} ${W - cut} ${y(D)}H${cut}L0 ${y(mid)}Z" fill="#231848"/>`;
  // Small squares along the rim, as if the plate were lit by what it runs.
  const cells = [];
  for (let row = 0; row < 3; row++)
    for (const back of [true, false]) {
      const cy = back ? 14 + row * 13 : D - 14 - row * 13;
      const inset = cut - ((back ? cy : D - cy) / mid) * cut + 34;
      for (let cx = inset + (row % 2) * 15; cx <= W - inset; cx += 30)
        // Room for the symbol at the front.
        if (back || Math.abs(cx - W / 2) > 130) cells.push([cx, cy]);
    }
  const lights = cells.map(([cx, cy]) => `<path class="cell" style="animation-delay:${Math.round(500 + cx * 0.9)}ms" d="M${cx} ${y(cy - 5)}l11.5 5-11.5 5-11.5-5Z"/>`).join('');
  const stacks = APPS.map(({ id, name, slabs }, n) => {
    const x = 155 + n * 310 - 112;
    const pile = slabs.map((one, level) => slab(one, x, y(58) - level * 92, 0.75, n * 110 + level * 130)).join('');
    return `<a href="${able ? site(id) : code(id)}" aria-label="${name}"><ellipse cx="${x + 112}" cy="${y(128)}" rx="112" ry="46" fill="#0b0620" opacity=".55"/><g class="stack">${pile}</g></a>`;
  }).join('');
  return `<svg viewBox="0 0 ${W} ${y(D + T + 4)}" role="group">${plate}${lights}<image href="logos/nautra.svg" x="0" y="0" width="100" height="100" transform="translate(${W / 2} ${y(mid + 8)}) matrix(1 .43 -1 .43 0 0)"/>${stacks}</svg>`;
}

const alone = slabs => {
  const all = ['nautra', ...slabs];
  return `<svg viewBox="0 0 300 ${166 + (all.length - 1) * 118}" aria-hidden="true">${all.map((one, level) => slab(one, 0, (all.length - 1 - level) * 118 + (level ? 0 : 12), 1, level * 110)).join('')}</svg>`;
};

const KEY = 'nautra-language';
let kept;
try {
  kept = localStorage.getItem(KEY);
} catch {
  /* no storage: the language of the browser */
}
let language = kept in LANGUAGES ? kept : (navigator.languages.map(tag => tag.slice(0, 2)).find(tag => tag in LANGUAGES) ?? 'en');
const say = (key, values = {}) => words[key][language].replace(/\{(\w+)\}/g, (_, name) => values[name]);
const $ = id => document.getElementById(id);

function speak() {
  document.documentElement.lang = language === 'zh' ? 'zh-Hans' : language;
  document.title = `${say('title')} | Nautra`;
  for (const element of document.querySelectorAll('[data-t]')) element.textContent = say(element.dataset.t);
  $('verdict').textContent = say(device);
  $('send').textContent = say(phone && navigator.share ? 'send' : 'copy');
  for (const [n, app] of APPS.entries()) {
    const item = $('apps').children[n];
    item.querySelector('.does').textContent = say(app.id);
    item.querySelector('.figures').textContent = say('figures', app);
    item.querySelector('.open').textContent = able ? say('open', app) : say('read');
    item.querySelector('.code').textContent = say('source');
  }
}

$('together').innerHTML = together();
$('apps').innerHTML = APPS.map(({ id, name, slabs }) => `<li>${alone(slabs)}<div><h2>${name}</h2><p class="does"></p><p class="figures"></p><a class="open" href="${able ? site(id) : code(id)}"></a><a class="code" href="${code(id)}"></a></div></li>`).join('');
$('docker').innerHTML = `<b>FROM</b> node:24-alpine
<b>WORKDIR</b> /app
<b>COPY</b> --from=build /app/.next/standalone ./
<b>COPY</b> --from=build /app/.next/static .next/static
<b>ENV</b> PORT=8000 HOSTNAME=0.0.0.0 NEXT_TELEMETRY_DISABLED=1 NODE_ENV=production
<b>EXPOSE</b> 8000
<b>CMD</b> ["node", "server.js"]`;
$('send').hidden = able;
$('send').addEventListener('click', async () => {
  const url = location.origin + location.pathname;
  try {
    if (phone && navigator.share) await navigator.share({ title: say('title').replace('\n', ''), url });
    else {
      await navigator.clipboard.writeText(url);
      $('send').textContent = say('copied');
    }
  } catch {
    /* closed without sending */
  }
});
const show = () => $('language').style.setProperty('--chosen', Object.keys(LANGUAGES).indexOf(language));
$('language').innerHTML = Object.entries(LANGUAGES).map(([tag, name]) => `<label lang="${tag}"><input type="radio" name="language" value="${tag}"${tag === language ? ' checked' : ''}>${name}</label>`).join('');
show();
$('language').addEventListener('change', event => {
  language = event.target.value;
  show();
  try {
    localStorage.setItem(KEY, language);
  } catch {
    /* kept for this visit only */
  }
  speak();
});
speak();
