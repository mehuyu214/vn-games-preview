// W2 質的改善：美咲編 b26 区間（長地の文なし52ノード）の履行欠落解消。
// 相沢さんは「待っていますので。急がなくて結構ですよ。彼女のペースで、
// どうぞ」と言うが、その受け取りがないまま藤井さんの入店へ進む。
// 悠太が美咲さんの代わりに謝って場を収めれば、美咲さんは戻る前に
// 謝る理由を背負う。かといって相沢さんの待つことを美咲さんへの圧に
// すれば、ペースは彼女のものでなくなる。どちらにもせず、ペースは
// 美咲さんのまま、待つかどうかは相沢さんのまま受け取る選び直し
// b3506 以降を b1310 の直後に挿入し、b32 へ接続する。
// 診断（2027-01-01 08:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なしのため実施不可）と W2 のみで、
// U 項目はすべて完了済みのため W2 を選択。長地の文（地の文40字以上）
// なし区間を経路ベースで再走査し、処理済み区間（優奈編 d71・d182、
// 美咲編 b181・b213・b227・b283 等）を除く最長52ノードの美咲編 b26
// 区間を現行テキストで確認した。区間直前の b25 は美咲さんがバック
// ヤードへ消えた地の文、区間末尾の b1826 以降は任されたレジを放り
// 出して追うかどうかという軸であるのに対し、ここでは「彼女のペースで、
// どうぞ」の受け取り方——代わりに謝って場を収めるのか、待つことを
// 彼女への圧にするのか——という軸が別であることを確認した（新規
// フレーズ「代わりには」「彼女が決めます」「私の勝手」
// 「彼女のままです」は美咲編に未使用であることを機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に b1310・b32 へ到達する状態集合が
// 一致すること、変更後に新規場面・b32 へ到達する状態集合が同集合
// であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'misaki');
if (!g) throw new Error('misaki not found');

const LINES = [
  ['', '「彼女のペースで、どうぞ」——相沢さんはそう言った。俺が代わりに謝れば、美咲さんは戻る前に謝る理由を背負う。かといって相沢さんの待つことを美咲さんへの圧にすれば、ペースは彼女のものでなくなる。俺は、言った。'],
  ['悠太', '代わりには、'],
  ['悠太', '謝りません'],
  ['相沢', '……それで、'],
  ['相沢', '結構ですよ'],
  ['悠太', '戻るかどうかは、'],
  ['悠太', '彼女が決めます'],
  ['相沢', '待つのは、'],
  ['相沢', '私の勝手です'],
  ['悠太', 'ペースは、'],
  ['悠太', '彼女のままです'],
];
const START = 3506;

const anchor = g.scenes.find(x => x.id === 'b1310');
if (!anchor || anchor.name !== '相沢' || anchor.text !== 'どうぞ' || anchor.jump !== 'b32') {
  throw new Error(`b1310 mismatch: ${JSON.stringify(anchor)}`);
}
const checks = [
  ['b972', '待っていますので。'],
  ['b700', '彼女のペースで、'],
  ['b32', 'あんた、'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^b(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= b${START}: ${n.id}`);
}
for (const ph of ['代わりには', '彼女が決めます', '私の勝手', '彼女のままです']) {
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
  const hits = { ['b' + START]: new Set(), b1310: new Set(), b32: new Set() };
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
if (!sameSet(before.hits.b1310, before.hits.b32) || before.hits.b1310.size === 0) {
  throw new Error(`b1310/b32 states before mismatch: ${[...before.hits.b1310]} vs ${[...before.hits.b32]}`);
}

anchor.jump = 'b' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'b' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'b' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'b' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '代わりに謝って場を収める材料にも、待つことを彼女への圧にすることにもせず、ペースは美咲さんのまま、待つかどうかは相沢さんのまま受け取るための頷きだった。雨の音だけが、店内に残った。', jump: 'b32' });
const after = explore();
if (!sameSet(after.hits['b' + START], before.hits.b1310)) {
  throw new Error(`b${START} states mismatch: ${[...after.hits['b' + START]]}`);
}
if (!sameSet(after.hits.b32, before.hits.b32)) {
  throw new Error(`b32 merge mismatch: ${[...after.hits.b32]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'b260,b293') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted b${START}-${CLOSE} (${LINES.length + 1} nodes), b1310->b${START}, merge b32; states=${before.hits.b1310.size}; ends=${ends.join(',')}`);
