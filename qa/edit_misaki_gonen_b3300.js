// W2 質的改善：美咲編 b73-b405 区間（長地の文なし115ノード）の履行欠落解消。
// 美咲が傘の持ち主へお礼を言いたくてこの店で働き始め「それだけの理由で、五年」
// （b658・b450・b1284）と語った場面で、五年を「それだけ」と小さくすることも、
// 立派だと褒めて俺の物語にすることもできる帰属が未処理のまま悠太の内心
// （b90）へ進んでいた。五年を小さくもせず俺の物語にもせず、五年は五年のまま
// 聞く選び直し b3300 以降を b1284 の直後に挿入し、b90 へ接続する。
// 診断（2026-12-30 10:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なし）と W2 のみで、U 項目はすべて
// 完了済みのため W2 を選択。前ラン次回候補の美咲編115ノード区間を
// 現行テキストで確認した。区間末尾 b405 以降の既存場面 b3276 以降は
// 期待したことを馬鹿にしない軸、b3289 以降は相沢の謝罪と許すことの区別で
// あるのに対し、ここでは彼女自身が語った五年の大きさの帰属という軸が
// 別である（新規フレーズは美咲編に未使用であることを機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に b1284・b90 へ到達する状態集合が
// 一致すること、変更後に新規場面・b90 へ到達する状態集合が同集合
// であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'misaki');
if (!g) throw new Error('misaki not found');

const LINES = [
  ['', '「それだけの理由で、五年」——美咲さんはそう言った。五年を「それだけ」と小さくすることも、立派だと褒めて俺の物語にすることもできた。どちらも、彼女の五年を彼女のものではなくしてしまう。俺は、静かに首を振った。'],
  ['悠太', 'それだけじゃ'],
  ['悠太', 'ないですよ'],
  ['美咲', '……うん', 'serious'],
  ['悠太', '五年は、五年のまま'],
  ['悠太', '聞きます'],
  ['美咲', '五年、だね', 'smile'],
];
const START = 3300;

const n1284 = g.scenes.find(x => x.id === 'b1284');
if (!n1284 || n1284.name !== '美咲' || !(n1284.text || '').includes('理由で、五年') || n1284.jump !== 'b90') {
  throw new Error(`b1284 mismatch: ${JSON.stringify(n1284)}`);
}
const checks = [
  ['b658', 'お礼を言いたくて'],
  ['b450', 'それだけの'],
  ['b90', '（五年'],
  ['b3276', '馬鹿みたい'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^b(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= b${START}: ${n.id}`);
}
for (const ph of ['それだけじゃ', '俺の物語', '五年のまま', 'それだけ」と小さく', '立派だと褒めて', '五年、だね', '首を振った']) {
  if (g.scenes.some(n => (n.text || '').includes(ph))) throw new Error(`unexpected existing text: ${ph}`);
}
function explore() {
  const byId = {};
  g.scenes.forEach((n, i) => { byId[n.id] = { n, i }; });
  function nxts(n, flags) {
    if (n.end) return [];
    const f2 = n.set ? { ...flags, ...n.set } : flags;
    if (n.choice) return n.choice.map(c => [c.jump, { ...f2, ...(c.set || {}) }]);
    if (n.branch) return [[(f2[n.branch.flag] || 0) >= n.branch.min ? n.branch.then : n.branch.else, f2]];
    if (n.jump) return [[n.jump, f2]];
    const i = byId[n.id].i;
    return g.scenes[i + 1] ? [[g.scenes[i + 1].id, f2]] : [];
  }
  const seen = new Set();
  const q = [[g.scenes[0].id, {}]];
  const hits = { ['b' + START]: new Set(), b1284: new Set(), b90: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(JSON.stringify(f));
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
const sameSet = (a, b) => a.size === b.size && [...a].every(x => b.has(x));
if (!sameSet(before.hits.b1284, before.hits.b90) || before.hits.b1284.size === 0) {
  throw new Error(`b1284/b90 states before mismatch: ${[...before.hits.b1284]} vs ${[...before.hits.b90]}`);
}

n1284.jump = 'b' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'b' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'b' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'b' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '五年を「それだけ」と小さくもせず、立派だと褒めて俺の物語にもせず、五年は五年のまま聞くための首振りだった。美咲さんは、小さく笑った。', jump: 'b90' });
const after = explore();
if (!sameSet(after.hits['b' + START], before.hits.b1284)) {
  throw new Error(`b${START} states mismatch: ${[...after.hits['b' + START]]}`);
}
if (!sameSet(after.hits.b90, before.hits.b90)) {
  throw new Error(`b90 merge mismatch: ${[...after.hits.b90]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'b260,b293') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted b${START}-${CLOSE} (${LINES.length + 1} nodes), b1284->b${START}, merge b90; states=${before.hits.b1284.size} ${[...before.hits.b1284].join(' ')}; ends=${ends.join(',')}`);
