// W2 質的改善：凛編 c33 区間（長地の文なし50ノード）の履行欠落解消。
// 凛は図3の貼り間違いと、守る方法がそれしか思いつかずデータを
// 消してほしかったことを明かす。悠太は「守るために嘘をつく人
// だったのか、知らなかった」と内心で受け取るが、その受け取りが
// ないまま小野寺の入室へ進む。守るためだったことを嘘の許しに
// すれば、嘘はなかったことになる。かといって嘘をつこうとした
// ことを彼女の全部にすれば、守ろうとしたことまで消える。
// どちらにもせず、嘘は嘘のまま、守ろうとしたことはそのまま
// 受け取る選び直し c3505 以降を c896 の直後に挿入し、c43 へ接続する。
// 診断（2027-01-01 10:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なしのため実施不可）と W2 のみで、
// U 項目はすべて完了済みのため W2 を選択。長地の文（地の文40字以上）
// なし区間を経路ベースで再走査し、処理済み区間（優奈編 d491・d958・
// d960、美咲編 b467、凛編 c647 等）を除く最長50ノードの凛編 c33
// 区間を現行テキストで確認した。区間直前の c3382-c3410 は粘って
// 言わせたことと情けなさの帰属の軸、区間末尾の c43 以降は小野寺の
// お茶と帰宅指示の場面であるのに対し、ここでは「守るために嘘を
// つく人だったのか」の受け取り方——守るためだったことを嘘の許しに
// するのか、嘘をつこうとしたことを彼女の全部にするのか——という
// 軸が別であることを確認した（新規フレーズ「守るためでも」
// 「嘘は嘘」「守ろうと」「許しには」は凛編に未使用であることを
// 機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に c896・c43 へ到達する状態集合が
// 一致すること、変更後に新規場面・c43 へ到達する状態集合が同集合
// であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'rin');
if (!g) throw new Error('rin not found');

const LINES = [
  ['', '「守るために嘘をつく人だったのか」——俺はそう思った。守るためだったことを嘘の許しにすれば、嘘はなかったことになる。かといって嘘をつこうとしたことを彼女の全部にすれば、守ろうとしたことまで消える。俺は、言った。'],
  ['悠太', '守るためでも、'],
  ['悠太', '嘘は嘘です'],
  ['凛', '……分かってるわ'],
  ['悠太', 'でも、守ろうと'],
  ['悠太', 'したことも、'],
  ['悠太', '消えません'],
  ['凛', '許しには、'],
  ['凛', 'ならないのね'],
  ['悠太', 'はい、許しには'],
  ['悠太', 'なりません'],
  ['凛', 'それでいいわ'],
];
const START = 3505;

const anchor = g.scenes.find(x => x.id === 'c896');
if (!anchor || anchor.name !== '悠太' || anchor.text !== '知らなかった）' || anchor.jump !== 'c43') {
  throw new Error(`c896 mismatch: ${JSON.stringify(anchor)}`);
}
const checks = [
  ['c42', '守るために'],
  ['c41', 'だから消して'],
  ['c43', 'ドアが小さく開いて'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^c(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= c${START}: ${n.id}`);
}
for (const ph of ['守るためでも', '嘘は嘘', '守ろうと', '許しには']) {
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
  const hits = { ['c' + START]: new Set(), c896: new Set(), c43: new Set() };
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
if (!sameSet(before.hits.c896, before.hits.c43) || before.hits.c896.size === 0) {
  throw new Error(`c896/c43 states before mismatch: ${[...before.hits.c896]} vs ${[...before.hits.c43]}`);
}

anchor.jump = 'c' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'c' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'c' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'c' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '守るためだったことを嘘の許しにも、嘘をつこうとしたことを彼女の全部にもせず、嘘は嘘のまま、守ろうとしたことはそのまま受け取るための言葉だった。ドアが、小さく開いた。', jump: 'c43' });
const after = explore();
if (!sameSet(after.hits['c' + START], before.hits.c896)) {
  throw new Error(`c${START} states mismatch: ${[...after.hits['c' + START]]}`);
}
if (!sameSet(after.hits.c43, before.hits.c43)) {
  throw new Error(`c43 merge mismatch: ${[...after.hits.c43]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'c1172,c291') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted c${START}-${CLOSE} (${LINES.length + 1} nodes), c896->c${START}, merge c43; states=${before.hits.c896.size}; ends=${ends.join(',')}`);
