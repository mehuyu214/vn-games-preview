// W2 質的改善：凛編 c1531 区間（c1531 から選択肢 c91 まで
// 67ノード、長地の文は c2315・c2355 の2件のみ）の履行欠落
// 解消。悠太の「何もできないのが悔しくて」を、凛に何か
// できることを探させて悔しさを埋める対象にも、黙って
// 廊下へ出る理由にもせず、悔しさは悔しさのまま持ち、
// ここにいるのは隣でデータを見るためであるまま受け取る
// 選び直し c3434 以降を c1550 の直後に挿入し、
// 「分かりました」c1551 へ接続。
// 診断（2026-12-29 21:46 ラン）：残る未完了は A3b（Android
// SDK待ち。本ランでも adb／java／ANDROID_HOME なしのため
// 実施不可）と W2 のみで、U 項目はすべて完了済みのため W2
// を選択。前ラン次回候補の凛編 c1531 区間を現行テキストで
// 確認した。区間直前の c3288-c3332 は「二人で進む／待つ
// 役目」の軸、区間末尾の c2315-c2355 は「知っていても
// 同じこと」を真壁の知る量の答え合わせにも圧を見ない
// ことにもしない軸であるのに対し、ここでは「何もできない
// のが悔しくて」という悔しさの置き場——言えば彼女が俺に
// できることを探して埋めなければならなくなりそうで、
// 黙れば廊下へ出る理由にできそう——という軸が別である
// ことを現行テキストで確認した（新規フレーズ「悔しさは」
// 「悔しさを」「埋めさせ」「何かできれば」「埋めるためじゃ」
// は凛編に未使用であることを機械確認。なお「悔し」は
// c907・c973 の「後悔」と c1545 のみ）。
// 対応：c1550 の jump を c1551 から新規場面へ付け替えた。
// 凛の「データを見るのはあなたの悔しさを埋めるためじゃ
// ないの」へ「悔しさは悔しさのまま持っていきます。
// 凛さんに埋めさせません。ここにいるのは隣で見るため
// です」と選び直す。地の文で悔しさを埋める対象にも
// 廊下へ出る理由にもせず c1551 へ接続した。選択肢・
// フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に c1550・c1551 へ到達する
// 状態集合と、変更後に新規場面・c1551 へ到達する状態集合が
// 一致すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'rin');
if (!g) throw new Error('rin not found');

const LINES = [
  ['', '「何もできないのが悔しくて」——その悔しさを彼女に言えば、彼女は俺に何かできることを探して、悔しさを埋めなければならなくなる気がした。逆に悔しさを黙って廊下へ出れば、置いていく理由にできそうだった。どちらも、悔しさを彼女の作業にすることだった。'],
  ['悠太', '悔しさを'],
  ['悠太', '凛さんに'],
  ['悠太', '埋めてもらおうと'],
  ['悠太', 'してました'],
  ['凛', '私が、あなたの'],
  ['凛', '悔しさを？'],
  ['悠太', 'ここで何か'],
  ['悠太', 'できれば'],
  ['悠太', '悔しくないと'],
  ['悠太', '思いたくて'],
  ['凛', 'データを見るのは'],
  ['凛', 'あなたの悔しさを'],
  ['凛', '埋めるためじゃ'],
  ['凛', 'ないの'],
  ['悠太', '悔しさは'],
  ['悠太', '悔しさのまま'],
  ['悠太', '持っていきます'],
  ['悠太', '凛さんに'],
  ['悠太', '埋めさせません'],
  ['悠太', 'ここにいるのは'],
  ['悠太', '隣で見るためです'],
  ['凛', '……うん'],
  ['凛', 'それでいいの'],
];
const START = 3434;

const n1550 = g.scenes.find(x => x.id === 'c1550');
if (!n1550 || n1550.name !== '凛' || n1550.text !== 'データを見ていて' || n1550.jump !== 'c1551') {
  throw new Error(`c1550 mismatch: ${JSON.stringify(n1550)}`);
}
const checks = [
  ['c1544', '何もできないのが'],
  ['c1545', '悔しくて'],
  ['c1551', '分かりました'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^c(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= c${START}: ${n.id}`);
}
for (const ph of ['悔しさは', '悔しさを', '埋めさせ', '何かできれば', '埋めるためじゃ']) {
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
  const hits = { ['c' + START]: new Set(), c1550: new Set(), c1551: new Set() };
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
if (!before.hits.c1550.size || [...before.hits.c1550].sort().join() !== [...before.hits.c1551].sort().join()) {
  throw new Error(`states before mismatch: c1550=${[...before.hits.c1550]} c1551=${[...before.hits.c1551]}`);
}

n1550.jump = 'c' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'c' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'c' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'c' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '何もできない悔しさを、彼女に何かできることを探させて埋める対象にも、黙って廊下へ出る理由にもせず、悔しさは悔しさのまま俺が持ち、ここにいるのは隣でデータを見るためであるまま受け取るための手だった。俺は椅子へ戻り、彼女の隣に座った。', jump: 'c1551' });
const after = explore();
const bSet = [...before.hits.c1551].sort().join();
if ([...after.hits['c' + START]].sort().join() !== bSet || [...after.hits.c1551].sort().join() !== bSet) {
  throw new Error(`states after mismatch: c${START}=${[...after.hits['c' + START]]} c1551=${[...after.hits.c1551]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'c1172,c291') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted c${START}-${CLOSE} (${LINES.length + 1} nodes), c1550->c${START}, merge c1551; states=${before.hits.c1551.size}; ends=${ends.join(',')}`);
