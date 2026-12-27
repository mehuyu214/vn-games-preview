// W2 質的改善：凛編 c1321 join then 経路の回収台詞
// 「あの夜、手伝うと言ってくれた。一人で抱えずに済んだの。
// だから今日も、二人で進むわ。」への履行欠落解消。
// 一人で抱えずに済んだことを、今日も二人で進まなければならない
// 形にも、一人で進みたい日をあの夜の否定にもせず、今日二人で
// 進むのは今日の彼女が進みたいからであるまま受け取る選び直し
// c3288 以降をこの経路だけに挿入し、c1531 へ接続。
// 診断（2026-12-27 22:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なし）と W2 のみで、U 項目は
// すべて完了済みのため W2 を選択。前ラン候補の c1321 then 経路
// c1322-c1327 が回収台詞を言い切ったまま合流点 c1531 へ直行して
// いた。分岐直前の c2054-c2090 は手伝うと言ったこと／戻ってきた
// ことを俺の勝ちや証拠にせず言葉だけの「私たち」にしない軸、
// 合流直後の c1531 以降は真壁を追って彼女を置いていくことと
// 守るのは追うだけではないという軸であるのに対し、ここでは
// 「一人で抱えずに済んだ」ことの扱い——済んだあの夜を今日も
// 二人で進む形に固定しない——という今日の進み方の帰属の軸が
// 別であることを現行テキストで確認した（新規フレーズは凛編に
// 未使用であることを機械確認）。
// 対応：c1327 の jump を c1531 から新規場面へ付け替え、この経路
// だけに挿入した（c1321 の branch 自体は不変。else 経路は c1333
// から従来どおり c1531 へ合流）。新規場面では悠太が「一人で
// 抱えずに済んだんですね」と受け取り、凛が「済んだら、今日も
// 二人で進まなきゃだめなの？」と小さく衝突する。悠太はあの夜の
// 済んだを今日の形にしたかったと認め、凛の「一人で進みたい日も
// あるわ」へ「一人で進む日もあの夜の否定にしません。今日二人で
// 進むのは今日の凛さんが進みたいからです」と選び直し、凛は
// 「うん、今日は二人で進みたいの」と受ける。地の文で一人で
// 抱えずに済んだことを今日の形にせず c1531 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に c1327 へ到達する状態が
// join=1 のみ・c1531 へ到達する状態が両経路であること、
// 変更後に新規場面へ到達する状態が同条件のみ・c1531 へ両経路が
// 到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'rin');
if (!g) throw new Error('rin not found');

const LINES = [
  ['', '「あの夜、手伝うと言ってくれた。一人で抱えずに済んだの。だから今日も、二人で進むわ。」——凛さんはそう言った。あの夜と、済んだことと、今日が、並んでいた。'],
  ['悠太', '一人で抱えずに'], ['悠太', '済んだんですね'],
  ['凛', '済んだら、', 'serious'], ['凛', '今日も二人で', 'serious'],
  ['凛', '進まなきゃ', 'serious'], ['凛', 'だめなの？', 'serious'],
  ['悠太', 'あの夜の済んだを'], ['悠太', '今日の形に'],
  ['悠太', 'したかったんです'],
  ['凛', '一人で進みたい', 'sad'], ['凛', '日もあるわ', 'sad'],
  ['悠太', '一人で進む日も'], ['悠太', 'あの夜の否定に'],
  ['悠太', 'しません'],
  ['悠太', '今日二人で進むのは'], ['悠太', '今日の凛さんが'],
  ['悠太', '進みたいからです'],
];
const TAIL = [
  ['凛', 'うん、今日は', 'smile'], ['凛', '二人で進みたいの', 'smile'],
];
const START = 3288;

const br = g.scenes.find(x => x.id === 'c1321');
if (!br || !br.branch || br.branch.flag !== 'join' || br.branch.min !== 1 ||
    br.branch.then !== 'c1322' || br.branch.else !== 'c1328') {
  throw new Error(`c1321 branch mismatch: ${JSON.stringify(br)}`);
}
const tail = g.scenes.find(x => x.id === 'c1327');
if (!tail || tail.name !== '凛' || tail.text !== '二人で進むわ。' || tail.jump !== 'c1531') {
  throw new Error(`c1327 mismatch: ${JSON.stringify(tail)}`);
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
const predsBefore = predsOf('c1531').slice().sort();
if (predsBefore.join(',') !== 'c1327,c1333') {
  throw new Error(`c1531 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^c(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= c${START}: ${n.id}`);
}
const checks = [
  ['c1322', 'あの夜、手伝うと'], ['c1324', '一人で抱えずに'],
  ['c1531', '真壁の笑顔の圧が'],
  ['c2090', '言葉だけの「私たち」にしない'],
  ['c2054', '俺の勝ちや証拠になってしまう'],
  ['c1540', '二人で進むって、'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['一人で進', '進みたい', '今日の形', '済んだら', '進まなきゃ', 'あの夜の否定', '今日は二人', '進む日も', 'したかったんです', '済んだんですね']) {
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
  const hits = { ['c' + START]: new Set(), c1327: new Set(), c1531: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`join=${f.join || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const isTarget = s => parseInt(s.split('=')[1], 10) >= 1;
const before = explore();
if (before.hits.c1327.size === 0 || ![...before.hits.c1327].every(isTarget)) {
  throw new Error(`c1327 states before mismatch: ${[...before.hits.c1327]}`);
}
if (![...before.hits.c1531].some(isTarget) || ![...before.hits.c1531].some(s => !isTarget(s))) {
  throw new Error(`c1531 states before mismatch: ${[...before.hits.c1531]}`);
}

g.scenes.find(x => x.id === 'c1327').jump = 'c' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'c' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'c' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'c' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: 'あの夜手伝うと言ったことを、今日も二人で進まなければならない形にも、一人で進みたい日を一人で抱えずに済んだあの夜の否定にもせず、彼女が自分の言葉で「今日は二人で進みたいの」と言えるよう、済んだあの夜はあの夜のまま、今日二人で進むのは今日の彼女が進みたいからであるまま受け取るための手だった。凛さんはモニタへ目を戻し、静かに息を吐いた。', jump: 'c1531' });
const after = explore();
const startHits = after.hits['c' + START];
if (startHits.size === 0 || ![...startHits].every(isTarget)) {
  throw new Error(`c${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.c1531].some(isTarget) || ![...after.hits.c1531].some(s => !isTarget(s))) {
  throw new Error(`c1531 merge mismatch: ${[...after.hits.c1531]}`);
}
if ([...after.endsReached].sort().join(',') !== 'c1172,c291') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('c1531').slice().sort();
const expected = predsBefore.filter(id => id !== 'c1327').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`c1531 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted c${START}-${CLOSE} (${ALL.length + 1} nodes), c1327->c${START}, merge c1531; c1327 states=${[...before.hits.c1327].join(' ')}; ends=${[...after.endsReached].join(',')}`);
