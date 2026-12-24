// W2 質的改善：凛編 c1291 open 回収 then 経路（open>=1、c1292-c1298）の
// 「真壁先生に先に開示したこと、正直、怖かった。でも、逃げなかった。
// その分、発表は正面から行ける。ありがとう、悠太」への履行欠落解消。
// 開示したことを怖さが消えた証明にも、ありがとうを怖さの清算・代金にも
// せず、怖いままでも正面は私である選び直し c2701 以降を then 経路だけに
// 挿入し、c171 へ接続。
// 診断（2026-12-25 03:46 ラン）：残る未完了は A3b（Android SDK待ち）と
// W2 のみで、U 項目はすべて完了済みのため W2 を選んだ。前ラン次回候補
// （凛 c1291 open、セレナ e1035／e1088 honest）を再照合し、c1291 then
// 経路は回収台詞から発表前日リハーサル c171 へ直行し、「怖かった」
// 「ありがとう」自体への現在場面の受け取りが無かった。
// 既存の選び直しとの切り分け：分岐直前 c1902-c1936 が開示／言わずに
// 来たことを正面・戦い方の保証や証拠にしない軸、c2600-c2617 が開示を
// 悠太の先手・正直さの手柄にせず開示は凛の決断である軸であるのに対し、
// ここでは怖さそのものの所有——怖くなくなったから正面なのではなく、
// 怖いままでも正面であり、ありがとうは怖さの清算ではない——という軸が
// 別であることを現行テキストで確認して対象にした（「怖いまま」
// 「怖さが残」「清算」「代金」「怖くない日」「私の怖さ」「怖い日も」
// 「怖くなくな」「消えた証明」「ありがとうを」は凛編に未使用）。
// 対応：c1298 の jump を c171 から新規場面へ付け替え、then 経路だけに
// 挿入した（c1291 の branch 自体は不変。else 経路は c1305 から
// 従来どおり c171 へ合流）。
// 新規場面では悠太が「怖くなくなったから正面だと言いたいです」と
// 受け取り直し、凛が「私の怖さを消えたことにしないで」と小さく衝突する。
// 悠太はありがとうで怖さの清算にして終われる逃げを認め、凛の
// 「怖かった日も逃げなかった日も私のこと」へ「正面なら、怖いままでも
// 正面です。ありがとうは清算にしません」と選び直す。凛は「怖い日も
// 正面は私ね」と受ける。地の文で開示を怖さが消えた証明にもありがとうを
// 清算にもせず c171 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に c1298 へ到達する状態が open>=1 のみ・
// c171 へ到達する状態が open 両型であること、変更後に新規場面へ到達する
// 状態が open>=1 のみ・c171 へ両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'rin');
if (!g) throw new Error('rin not found');

const LINES = [
  ['', '「真壁先生に先に開示したこと、正直、怖かった。でも、逃げなかった。その分、発表は正面から行ける。ありがとう、悠太」——凛さんはそう言った。でも怖かったことと、正面から行けることは、怖さが消えたことでつながるものではなかった。'],
  ['悠太', '怖くなくなった'],
  ['悠太', 'から正面だと'],
  ['悠太', '言いたいです'],
  ['悠太', 'でも、それは'],
  ['悠太', '怖さを消えた'],
  ['悠太', 'ことにしたいだけ'],
  ['悠太', 'かもしれません'],
  ['凛', '私の怖さを', 'sad'],
  ['凛', '消えたことに', 'sad'],
  ['凛', 'しないで', 'sad'],
  ['悠太', 'ありがとうと'],
  ['悠太', '言われれば'],
  ['悠太', '怖さの清算で'],
  ['悠太', '終われます'],
  ['凛', '怖かった日も', 'serious'],
  ['凛', '逃げなかった日も', 'serious'],
  ['凛', '私のこと', 'serious'],
  ['凛', 'でも清算に', 'serious'],
  ['凛', 'されたら、', 'serious'],
  ['凛', 'ありがとうが', 'serious'],
  ['凛', '代金になるの', 'serious'],
  ['悠太', '正面なら、'],
  ['悠太', '怖いままでも'],
  ['悠太', '正面です'],
  ['悠太', 'ありがとうは'],
  ['悠太', '清算にしません'],
];
const TAIL = [
  ['凛', 'じゃあ、怖い', 'smile'],
  ['凛', '日も正面は', 'smile'],
  ['凛', '私ね', 'smile'],
];
const START = 2701;

const branchNode = g.scenes.find(x => x.id === 'c1291');
if (!branchNode || JSON.stringify(branchNode.branch) !==
    JSON.stringify({ flag: 'open', min: 1, then: 'c1292', else: 'c1299' })) {
  throw new Error(`c1291 branch mismatch: ${JSON.stringify(branchNode)}`);
}
const tail = g.scenes.find(x => x.id === 'c1298');
if (!tail || tail.name !== '凛' || tail.text !== 'ありがとう、悠太' || tail.jump !== 'c171') {
  throw new Error(`c1298 mismatch: ${JSON.stringify(tail)}`);
}
function predsOf(target) {
  const r = [];
  g.scenes.forEach((n, i) => {
    if (n.jump === target) r.push(n.id);
    if (n.choice) n.choice.forEach(c => { if (c.jump === target) r.push(n.id); });
    if (n.branch && (n.branch.then === target || n.branch.else === target)) r.push(n.id);
    if (!n.jump && !n.choice && !n.branch && !n.end &&
        g.scenes[i + 1] && g.scenes[i + 1].id === target) r.push(n.id);
  });
  return r;
}
if (predsOf('c171').slice().sort().join(',') !== 'c1298,c1305') {
  throw new Error(`c171 predecessors mismatch: ${JSON.stringify(predsOf('c171'))}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^c(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= c${START}: ${n.id}`);
}
const checks = [
  ['c1293', '開示したこと'],
  ['c1294', '怖かった'],
  ['c1295', '逃げなかった'],
  ['c1297', '正面から行ける'],
  ['c171', '発表前日'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['怖いまま', '清算', '代金', '私の怖さ', '怖い日も', '怖くなくな', 'ありがとうを']) {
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
  const hits = { ['c' + START]: new Set(), c1298: new Set(), c171: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`open=${f.open || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
if (before.hits.c1298.size === 0 || ![...before.hits.c1298].every(s => +s.split('=')[1] >= 1)) {
  throw new Error(`c1298 states before mismatch: ${[...before.hits.c1298]}`);
}
if (![...before.hits.c171].some(s => +s.split('=')[1] >= 1) ||
    ![...before.hits.c171].some(s => +s.split('=')[1] < 1)) {
  throw new Error(`c171 states before mismatch: ${[...before.hits.c171]}`);
}

g.scenes.find(x => x.id === 'c1298').jump = 'c' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'c' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'c' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'c' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: '真壁先生に先に開示したことを、「正直、怖かった。でも、逃げなかった。その分、発表は正面から行ける。ありがとう、悠太」で怖さが消えた証明にせず、ありがとうを怖さの清算や代金として帳消しにもせず、彼女が自分の言葉で「怖い日も正面は私ね」と言える怖さが残ったままであるよう、開示したことを怖くなくなった証明にも、逃げなかったことを怖さを消す支払いにも、ありがとうをその清算の証明にもしないための手だった。凛は発表資料を閉じ、明日の会場の方を見た。', jump: 'c171' });
const after = explore();
const startHits = after.hits['c' + START];
if (![...startHits].every(s => +s.split('=')[1] >= 1) || startHits.size === 0) {
  throw new Error(`c${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.c171].some(s => +s.split('=')[1] >= 1) ||
    ![...after.hits.c171].some(s => +s.split('=')[1] < 1)) {
  throw new Error(`c171 merge mismatch: ${[...after.hits.c171]}`);
}
if ([...after.endsReached].sort().join(',') !== 'c1172,c291') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('c171').slice().sort().join(',') !== 'c1305,' + CLOSE) {
  throw new Error(`c171 predecessors after edit mismatch: ${JSON.stringify(predsOf('c171'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted c${START}-${CLOSE} (${ALL.length + 1} nodes), c1298->c${START}, merge c171; ends=${[...after.endsReached].join(',')}`);
