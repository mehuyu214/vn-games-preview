// W2 質的改善：優奈編 d195 区間（長地の文なし64ノード）の履行欠落解消。
// 榊は「祖母の想いを、あるべき場所へ。届けたいんです」と言い、
// 本はそのあとなら図書館に寄贈してもいいと言うが、そのまま悠太の
// 「同志だったんだ」へ進む。「あるべき場所」を榊が決めることにすれば、
// 祖母の想いの行き先は運ぶ側の判断になる。榊の言葉を疑って退ければ、
// 届けたいという申し出そのものまで無かったことになる。どちらにもせず、
// 想いは祖母のもの、受け取るかどうかはあの方のもの、榊は運ぶだけと
// 分けて聞く選び直し d3661 以降を d1339 の直後に挿入し、d200 へ接続する。
// 診断（2026-12-31 16:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なしのため実施不可）と W2 のみで、
// U 項目はすべて完了済みのため W2 を選択。長地の文（地の文40字以上）
// なし区間を経路ベースで再走査し、最長の優奈編 d195 区間（64ノード、
// d3573 の長地の文から d2369 の長地の文まで）を現行テキストで確認した。
// 区間直前の d3573 は謝罪を渡す条件にも拒否で取り消す理由にもしない軸、
// 区間末尾の d2369 以降は渡した／聞いた日を彼女を連れてきた手柄にしない
// 軸であるのに対し、ここでは榊の「あるべき場所」の受け取り方——
// 行き先を運ぶ側が決めるのか、申し出ごと退けるのか——という軸が別で
// あることを確認した（新規フレーズ「あるべき場所は」「運ぶだけ」
// 「あの方のもの」「受け取るかは」は優奈編に未使用であることを機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に d1339・d200 へ到達する状態集合が
// 一致すること、変更後に新規場面・d200 へ到達する状態集合が同集合
// であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const LINES = [
  ['', '「祖母の想いを、あるべき場所へ。届けたいんです」——榊さんはそう言った。あるべき場所を榊さんが決めることにすれば、祖母の想いの行き先は運ぶ側の判断になる。言葉を疑って退ければ、届けたいという申し出そのものまで無かったことになる。優奈さんが、聞いた。'],
  ['優奈', 'あるべき場所は'],
  ['優奈', '誰が決めるの'],
  ['榊', '僕じゃ'],
  ['榊', 'ありません'],
  ['優奈', '祖母の想いは'],
  ['優奈', '祖母のものよ'],
  ['優奈', '受け取るかは'],
  ['優奈', 'あの方のもの'],
  ['榊', '僕は運ぶだけ'],
  ['榊', 'です。それで'],
  ['優奈', 'うん、それなら'],
  ['優奈', '聞けるの'],
];
const START = 3661;

const anchor = g.scenes.find(x => x.id === 'd1339');
if (!anchor || anchor.name !== '榊' || anchor.text !== '寄贈してもいい' || anchor.jump !== 'd200') {
  throw new Error(`d1339 mismatch: ${JSON.stringify(anchor)}`);
}
const checks = [
  ['d961', 'あるべき場所へ'],
  ['d200', '脅威'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^d(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= d${START}: ${n.id}`);
}
for (const ph of ['あるべき場所は', '運ぶだけ', 'あの方のもの', '受け取るかは']) {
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
  const hits = { ['d' + START]: new Set(), d1339: new Set(), d200: new Set() };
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
if (!sameSet(before.hits.d1339, before.hits.d200) || before.hits.d1339.size === 0) {
  throw new Error(`d1339/d200 states before mismatch: ${[...before.hits.d1339]} vs ${[...before.hits.d200]}`);
}

anchor.jump = 'd' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'd' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'd' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'd' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: 'あるべき場所を運ぶ側が決めることにも、申し出ごと退けることにもせず、祖母の想いは祖母のもの、受け取るかどうかはあの方のもの、榊さんは運ぶだけであるための一息だった。優奈さんは、榊さんを見た。', jump: 'd200' });
const after = explore();
if (!sameSet(after.hits['d' + START], before.hits.d1339)) {
  throw new Error(`d${START} states mismatch: ${[...after.hits['d' + START]]}`);
}
if (!sameSet(after.hits.d200, before.hits.d200)) {
  throw new Error(`d200 merge mismatch: ${[...after.hits.d200]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'd270,d282') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted d${START}-${CLOSE} (${LINES.length + 1} nodes), d1339->d${START}, merge d200; states=${before.hits.d1339.size} ${[...before.hits.d1339].join(' ')}; ends=${ends.join(',')}`);
