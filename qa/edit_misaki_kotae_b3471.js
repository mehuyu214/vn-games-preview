// W2 質的改善：美咲編 b227 区間（長地の文なし54ノード）の履行欠落解消。
// 美咲さんは相沢さんに「それでも、返してくれた。それがあなたの
// 答えです。わたしはそう思います」と言うが、その受け取りがないまま
// 父の口癖の話へ進む。返してくれたことを答えと決めれば、相沢さんの
// 五年間は今日で閉じた話になる。かといって答えではないと退ければ、
// 返しに来たことまで軽くなる。どちらにもせず、答えは答えのまま、
// 閉じた話にしない選び直し b3471 以降を b1393 の直後に挿入し、
// b228 へ接続する。
// 診断（2027-01-01 05:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なしのため実施不可）と W2 のみで、
// U 項目はすべて完了済みのため W2 を選択。長地の文（地の文40字以上）
// なし区間を経路ベースで再走査し、最長54ノードの美咲編 b227 区間を
// 現行テキストで確認した。区間直前の b3289-b3299 は謝罪の受け取りを
// 許したことにも義務にもしない軸、区間末尾の b3352 以降は大事にする
// ことを一生の誓いや返せない借りにしない軸であるのに対し、ここでは
// 「それがあなたの答えです」の受け取り方——今日で閉じた答えにする
// のか、答えではないと退けるのか——という軸が別であることを確認した
// （新規フレーズ「答えのまま」「閉じた話」「置いてください」
// 「違いましたか」は美咲編に未使用であることを機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に b1393・b228 へ到達する状態集合が
// 一致すること、変更後に新規場面・b228 へ到達する状態集合が同集合
// であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'misaki');
if (!g) throw new Error('misaki not found');

const LINES = [
  ['', '「それがあなたの答えです」——美咲さんはそう言った。返してくれたことを答えと決めれば、相沢さんの五年間は今日で閉じた話になる。かといって答えではないと退ければ、返しに来たことまで軽くなる。相沢さんは、小さく言った。'],
  ['相沢', '答え、ですか'],
  ['美咲', '違いましたか'],
  ['相沢', 'いいえ、'],
  ['相沢', '答えのまま、'],
  ['相沢', '置いてください'],
  ['美咲', '答えは答えで'],
  ['美咲', '閉じません'],
  ['相沢', 'それで、'],
  ['相沢', '救われます'],
];
const START = 3471;

const anchor = g.scenes.find(x => x.id === 'b1393');
if (!anchor || anchor.name !== '美咲' || anchor.text !== 'そう思います' || anchor.jump !== 'b228') {
  throw new Error(`b1393 mismatch: ${JSON.stringify(anchor)}`);
}
const checks = [
  ['b1105', 'あなたの答えです。'],
  ['b228', '彼は言って'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^b(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= b${START}: ${n.id}`);
}
for (const ph of ['答えのまま', '閉じた話', '置いてください', '違いましたか']) {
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
  const hits = { ['b' + START]: new Set(), b1393: new Set(), b228: new Set() };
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
if (!sameSet(before.hits.b1393, before.hits.b228) || before.hits.b1393.size === 0) {
  throw new Error(`b1393/b228 states before mismatch: ${[...before.hits.b1393]} vs ${[...before.hits.b228]}`);
}

anchor.jump = 'b' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'b' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'b' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'b' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '返してくれたことを今日で閉じた答えにすることにも、答えではないと退けることにもせず、答えは答えのまま、相沢さんの五年間は相沢さんのままであるための頷きだった。相沢さんは、目を伏せた。', jump: 'b228' });
const after = explore();
if (!sameSet(after.hits['b' + START], before.hits.b1393)) {
  throw new Error(`b${START} states mismatch: ${[...after.hits['b' + START]]}`);
}
if (!sameSet(after.hits.b228, before.hits.b228)) {
  throw new Error(`b228 merge mismatch: ${[...after.hits.b228]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'b260,b293') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted b${START}-${CLOSE} (${LINES.length + 1} nodes), b1393->b${START}, merge b228; states=${before.hits.b1393.size}; ends=${ends.join(',')}`);
