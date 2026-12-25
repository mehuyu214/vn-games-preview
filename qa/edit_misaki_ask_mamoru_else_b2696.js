// W2 質的改善：美咲編 b1720 ask 回収 else 経路（ask<1、b1730-b1738）の
// 「あの雨の夜、何も聞かずにいてくれたね。沈黙を守ってくれたから、
// 今日は自分の言葉で言えたよ。沈黙、もう重くないよ」への履行欠落解消。
// あの夜守ったことを言えた理由・守りの成果にすることも、重くないことを
// 守りの成果として受け取ることもせず、守られた夜も言えた今日も彼女のままの
// 選び直し b2696 以降を else 経路だけに挿入し、b270 へ接続。
// 診断（2026-12-25 13:46 ラン）：残る未完了は A3b（Android SDK待ち）と
// W2 のみで、U 項目はすべて完了済みのため W2 を選んだ。前ラン次回候補の
// b1720 else 経路は回収台詞から合流点 b270「ねえ。今夜は、帰さないよ」へ
// 直行し、「守ってくれたから言えた」自体への現在場面の受け取りが無かった。
// then 経路 b2673-b2695 は聞いた日を沈黙を軽くした証明にしない軸、
// NORMAL 側 b1684 ask else の b2651-b2672 は守られたことを言えるはずの
// 条件にも言えなかったことを守りへの裏切りにもしない軸であるのに対し、
// ここでは言えた現在——守った夜は言えた理由ではなく、重くないことは
// 守りの成果ではなく、守られた夜も言えた今日も彼女である——という
// 守ったことと言えたことの帰属の軸が別であることを現行テキストで
// 確認して対象にした（「言えた理由」「守りを成果」「私の言葉で言えた」は
// 美咲編に未使用）。
// 対応：b1738 の jump を b270 から新規場面へ付け替え、else 経路だけに
// 挿入した（b1720 の branch 自体は不変。then 経路は b2695 から従来どおり
// b270 へ合流）。
// 新規場面では悠太が「守ったから言えたんだと言いたいです」と受け取り直し、
// 美咲が「守ってくれた夜も、言えた理由じゃないよ」と小さく衝突する。
// 悠太は守りを成果だと思いたかった逃げを認め、美咲の
// 「守られた夜も、言えた今日も私だよ」へ
// 「守った夜を言えた理由にしません」と選び直す。
// 美咲は「じゃあ、重くないまま、私の言葉で言えたね」と受ける。
// 地の文で守ったことを言えた理由にも重くないことを守りの成果にも
// せず b270 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に b1738 へ到達する状態が ask<1 のみ・
// b270 へ到達する状態が ask 両型であること、変更後に新規場面へ到達する
// 状態が ask<1 のみ・b270 へ両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'misaki');
if (!g) throw new Error('misaki not found');

const LINES = [
  ['', '「あの雨の夜、何も聞かずにいてくれたね。沈黙を守ってくれたから、今日は自分の言葉で言えたよ。沈黙、もう重くないよ」——美咲はそう言った。でも「言えたよ」は、守ったことが言えた理由だという意味ではなかった。'],
  ['悠太', 'でも、守ったから'],
  ['悠太', '言えたんだと'],
  ['悠太', '言いたいです'],
  ['美咲', '守ってくれた夜も、', 'shy'],
  ['美咲', '言えた理由じゃ', 'shy'],
  ['美咲', 'ないよ', 'shy'],
  ['悠太', '守りを成果だと'],
  ['悠太', '思いたかっただけ'],
  ['悠太', 'かもしれません'],
  ['美咲', '守られた夜も、', 'shy'],
  ['美咲', '言えた今日も', 'shy'],
  ['美咲', '私だよ', 'shy'],
  ['悠太', '守った夜を'],
  ['悠太', '言えた理由に'],
  ['悠太', 'しません'],
  ['悠太', '沈黙は、重くない'],
  ['悠太', 'ままにします'],
];
const TAIL = [
  ['美咲', 'じゃあ、重くない', 'shy'],
  ['美咲', 'まま、私の言葉で', 'shy'],
  ['美咲', '言えたね', 'shy'],
];
const START = 2696;

const branchNode = g.scenes.find(x => x.id === 'b1720');
if (!branchNode || JSON.stringify(branchNode.branch) !==
    JSON.stringify({ flag: 'ask', min: 1, then: 'b1721', else: 'b1730' })) {
  throw new Error(`b1720 branch mismatch: ${JSON.stringify(branchNode)}`);
}
const tail = g.scenes.find(x => x.id === 'b1738');
if (!tail || tail.name !== '美咲' || tail.text !== '重くないよ。' || tail.jump !== 'b270') {
  throw new Error(`b1738 mismatch: ${JSON.stringify(tail)}`);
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
const predsBefore = predsOf('b270').slice().sort();
if (predsBefore.join(',') !== 'b1738,b2695') {
  throw new Error(`b270 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^b(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= b${START}: ${n.id}`);
}
const checks = [
  ['b1732', 'いてくれたね'],
  ['b1734', 'くれたから'],
  ['b1736', '言葉で言えたよ'],
  ['b270', 'ねえ。今夜は'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['言えた理由', '守りを成果', '私の言葉で言えた']) {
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
  const hits = { ['b' + START]: new Set(), b1738: new Set(), b270: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`ask=${f.ask || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
if (before.hits.b1738.size === 0 || ![...before.hits.b1738].every(s => +s.split('=')[1] < 1)) {
  throw new Error(`b1738 states before mismatch: ${[...before.hits.b1738]}`);
}
if (![...before.hits.b270].some(s => +s.split('=')[1] >= 1) ||
    ![...before.hits.b270].some(s => +s.split('=')[1] < 1)) {
  throw new Error(`b270 states before mismatch: ${[...before.hits.b270]}`);
}

g.scenes.find(x => x.id === 'b1738').jump = 'b' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'b' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'b' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'b' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: 'あの雨の夜に何も聞かず沈黙を守ったことを、「今日は自分の言葉で言えたよ。沈黙、もう重くないよ」で言えた理由にも、重くないことを守りの成果にも、守られた夜を言えた今日で帳消しにする材料にもせず、彼女が自分の言葉で「じゃあ、重くないまま、私の言葉で言えたね」と言えるよう、守られた夜も言えた今日も彼女のままにするための手だった。美咲はまっすぐ俺を見て、小さく笑った。', jump: 'b270' });
const after = explore();
const startHits = after.hits['b' + START];
if (![...startHits].every(s => +s.split('=')[1] < 1) || startHits.size === 0) {
  throw new Error(`b${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.b270].some(s => +s.split('=')[1] >= 1) ||
    ![...after.hits.b270].some(s => +s.split('=')[1] < 1)) {
  throw new Error(`b270 merge mismatch: ${[...after.hits.b270]}`);
}
if ([...after.endsReached].sort().join(',') !== 'b260,b293') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('b270').slice().sort();
const expected = predsBefore.filter(id => id !== 'b1738').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`b270 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted b${START}-${CLOSE} (${ALL.length + 1} nodes), b1738->b${START}, merge b270; ends=${[...after.endsReached].join(',')}`);
