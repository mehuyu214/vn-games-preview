// W2 質的改善：凛編 c1276 close 回収 then 経路（close>=1、c1277-c1283）の
// 「あの夜、肩を貸してくれた。三十分、眠れた。人に頼れたのは初めてだった。
// だから今夜、話したいの」への履行欠落解消。
// 頼れたことをこれからも頼る約束・頼っていい場所の証明にすることも、
// 眠れた三十分を悠太の肩の成果にすることもせず、頼ると決めたのは彼女で
// 肩はその隣にあったままの選び直し c2780 以降を then 経路だけに挿入し、
// c2164 へ接続。
// 診断（2026-12-25 15:46 ラン）：残る未完了は A3b（Android SDK待ち）と
// W2 のみで、U 項目はすべて完了済みのため W2 を選んだ。前ランの次回候補
// （凛 c1276 close then 経路）を照合し、回収台詞から合流点 c2164 へ直行し
// 「人に頼れたのは初めてだった」自体への現在場面の受け取りが無いことを
// 現行テキストで確認した。分岐直前の汎用選び直し（c1973）は肩を貸す／
// コーヒーを淹れることを手柄にせず話す勇気を支え方の成果にしない軸、
// else 経路の c2760 以降はおかげを話せる資格・返す借りにしない軸、
// 合流後の c2164 以降は隣に立ったことを今夜の当然の場所や取り返しに
// しない軸であるのに対し、ここでは頼れた今夜——頼れたことはこれからも
// 頼る約束でも頼っていい場所の証明でもなく、頼ると決めたのは彼女自身で
// 肩はその隣にあった——という頼ることの帰属の軸が別であることを確認して
// 対象にした（「頼れたまま」「三十分のまま」「頼る約束」「私が決めたの」
// は凛編に未使用）。
// 対応：c1283 の jump を c2164 から新規場面へ付け替え、then 経路だけに
// 挿入した（c1276 の branch 自体は不変。else 経路は c2760 以降を経て
// 従来どおり c2164 へ合流）。
// 新規場面では悠太が「頼ってくれたなら、これからもと言いたいです」と
// 受け取り直し、凛が「三十分を、頼る約束にしないで」と小さく衝突する。
// 悠太は選ばれた場所でいたかった逃げを認め、凛の
// 「頼ると決めたのは私よ。肩はその隣にあったの」へ
// 「頼るかどうかは凛さんのままにします」と選び直す。
// 凛は「じゃあ、頼れたまま、今夜は話すわ」と受ける。
// 地の文で頼れたことを頼る約束にも頼っていい場所の証明にもせず
// c2164 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に c1283 へ到達する状態が close>=1 のみ・
// c2164 へ到達する状態が close 両型であること、変更後に新規場面へ到達する
// 状態が close>=1 のみ・c2164 へ両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'rin');
if (!g) throw new Error('rin not found');

const LINES = [
  ['', '「あの夜、肩を貸してくれた。三十分、眠れた。人に頼れたのは初めてだった。だから今夜、話したいの」——凛はそう言った。でも「初めてだった」は、これからも頼るという約束ではなかった。'],
  ['悠太', '頼ってくれたなら、'],
  ['悠太', 'これからもと'],
  ['悠太', '言いたいです'],
  ['凛', '三十分を、頼る', 'sad'],
  ['凛', '約束にしないで', 'sad'],
  ['悠太', '選ばれた場所で'],
  ['悠太', 'いたかっただけ'],
  ['悠太', 'かもしれません'],
  ['凛', '頼ると決めたのは', 'serious'],
  ['凛', '私よ。肩はその', 'serious'],
  ['凛', '隣にあったの', 'serious'],
  ['悠太', '頼るかどうかは'],
  ['悠太', '凛さんのままに'],
  ['悠太', 'します'],
];
const TAIL = [
  ['凛', 'じゃあ、頼れた', 'serious'],
  ['凛', 'まま、今夜は', 'serious'],
  ['凛', '話すわ', 'serious'],
];
const START = 2780;

const branchNode = g.scenes.find(x => x.id === 'c1276');
if (!branchNode || JSON.stringify(branchNode.branch) !==
    JSON.stringify({ flag: 'close', min: 1, then: 'c1277', else: 'c1284' })) {
  throw new Error(`c1276 branch mismatch: ${JSON.stringify(branchNode)}`);
}
const tail = g.scenes.find(x => x.id === 'c1283');
if (!tail || tail.name !== '凛' || tail.text !== '話したいの' || tail.jump !== 'c2164') {
  throw new Error(`c1283 mismatch: ${JSON.stringify(tail)}`);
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
const predsBefore = predsOf('c2164').slice().sort();
if (predsBefore.join(',') !== 'c1283,c2779') {
  throw new Error(`c2164 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^c(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= c${START}: ${n.id}`);
}
const checks = [
  ['c1279', '三十分、眠れた'],
  ['c1281', '初めてだった'],
  ['c2164', '凛はまっすぐ俺を見ていた'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['頼れたまま', '三十分のまま', '頼る約束', '私が決めたの']) {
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
  const hits = { ['c' + START]: new Set(), c1283: new Set(), c2164: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`close=${f.close || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
if (before.hits.c1283.size === 0 || ![...before.hits.c1283].every(s => +s.split('=')[1] >= 1)) {
  throw new Error(`c1283 states before mismatch: ${[...before.hits.c1283]}`);
}
if (![...before.hits.c2164].some(s => +s.split('=')[1] >= 1) ||
    ![...before.hits.c2164].some(s => +s.split('=')[1] < 1)) {
  throw new Error(`c2164 states before mismatch: ${[...before.hits.c2164]}`);
}

g.scenes.find(x => x.id === 'c1283').jump = 'c' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'c' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'c' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'c' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: 'あの夜肩を貸して三十分眠れたことを、「人に頼れたのは初めてだった。だから今夜、話したいの」でこれからも頼る約束にも、頼っていい場所であることの証明にも、眠れた三十分を俺の肩の成果として数える材料にもせず、彼女が自分の言葉で「じゃあ、頼れたまま、今夜は話すわ」と言えるよう、頼ると決めたのは彼女であり肩はその隣にあったままにするための手だった。凛はまっすぐ俺を見て、小さく息を吐いた。', jump: 'c2164' });
const after = explore();
const startHits = after.hits['c' + START];
if (![...startHits].every(s => +s.split('=')[1] >= 1) || startHits.size === 0) {
  throw new Error(`c${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.c2164].some(s => +s.split('=')[1] >= 1) ||
    ![...after.hits.c2164].some(s => +s.split('=')[1] < 1)) {
  throw new Error(`c2164 merge mismatch: ${[...after.hits.c2164]}`);
}
if ([...after.endsReached].sort().join(',') !== 'c1172,c291') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('c2164').slice().sort();
const expected = predsBefore.filter(id => id !== 'c1283').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`c2164 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted c${START}-${CLOSE} (${ALL.length + 1} nodes), c1283->c${START}, merge c2164; ends=${[...after.endsReached].join(',')}`);
