// W2 質的改善：凛編 c1306 stand then 経路の回収台詞
// 「あの日、隣に立って、一緒に頭を下げてくれた。だから今夜も、
// 隣で聞いてほしいの。」への履行欠落解消。
// 一緒に頭を下げたことを代わりに謝ったことにも、彼女の謝罪が
// 半分になったことにもせず、謝るのは彼女のまま、今夜の
// 「聞いてほしい」を彼女の言葉のまま受け取る選び直し c3241 以降を
// この経路だけに挿入し、c2275 へ接続。
// 診断（2026-12-27 20:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なし）と W2 のみで、U 項目は
// すべて完了済みのため W2 を選択。全作品の回収分岐を再照合し、
// c1306 then 経路 c1307-c1313 が回収台詞を言い切ったまま合流点
// c2275 へ直行していた。分岐直前の c2164-c2200 は隣に立ったことを
// 当然の場所／取り返しにせず数値に逃げない軸、合流直後の
// c2275 以降は聞いてほしいを今夜の答えで測らず祝いで流さない軸
// であるのに対し、ここでは「一緒に頭を下げた」ことの扱い——
// 下げたことが代わりに謝ったことになり、彼女の謝罪が半分になる
// のではない——という謝罪の所有の軸が別であることを現行テキストで
// 確認した（新規フレーズは凛編に未使用）。
// 対応：c1313 の jump を c2275 から新規場面へ付け替え、この経路
// だけに挿入した（c1306 の branch 自体は不変。else 経路は c1320
// から従来どおり c2275 へ合流）。新規場面では悠太が「一緒に頭を
// 下げたんですね」と受け取り、凛が「下げたから謝ったことに
// なるの？」と小さく衝突する。悠太は謝罪を半分引き受けたと
// 思ったと認め、凛の「謝るのは私だったよ」へ「下げた日も
// 下げない日も、代わりに謝ったことにしません。聞いてほしいは
// そのままです」と選び直し、凛は「うん、謝るのは私で、隣で
// 聞いてほしいの」と受ける。地の文で代わりに謝ったことにも
// 謝罪が半分になったことにもせず c2275 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に c1313 へ到達する状態が
// stand>=1 のみ・c2275 へ到達する状態が両経路であること、
// 変更後に新規場面へ到達する状態が同条件のみ・c2275 へ両経路が
// 到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'rin');
if (!g) throw new Error('rin not found');

const LINES = [
  ['', '「あの日、隣に立って、一緒に頭を下げてくれた。だから今夜も、隣で聞いてほしいの。」——凛さんはそう言った。隣と、頭を下げたことと、今夜が、並んでいた。'],
  ['悠太', '一緒に'], ['悠太', '頭を下げた'], ['悠太', 'んですね'],
  ['凛', '下げたから', 'serious'], ['凛', '謝ったことに', 'serious'],
  ['凛', 'なるの？', 'serious'],
  ['悠太', '謝罪を半分'], ['悠太', '引き受けたと'],
  ['悠太', '思いました'],
  ['凛', '謝るのは', 'sad'], ['凛', '私だったよ', 'sad'],
  ['悠太', '下げた日も'], ['悠太', '下げない日も'],
  ['悠太', '代わりに'], ['悠太', '謝ったことに'],
  ['悠太', 'しません'],
  ['悠太', '聞いてほしいは'], ['悠太', 'そのままです'],
];
const TAIL = [
  ['凛', 'うん、謝るのは', 'smile'], ['凛', '私で、', 'smile'],
  ['凛', '隣で聞いて', 'smile'], ['凛', 'ほしいの', 'smile'],
];
const START = 3241;

const br = g.scenes.find(x => x.id === 'c1306');
if (!br || !br.branch || br.branch.flag !== 'stand' || br.branch.min !== 1 ||
    br.branch.then !== 'c1307' || br.branch.else !== 'c1314') {
  throw new Error(`c1306 branch mismatch: ${JSON.stringify(br)}`);
}
const tail = g.scenes.find(x => x.id === 'c1313');
if (!tail || tail.name !== '凛' || tail.text !== 'ほしいの。' || tail.jump !== 'c2275') {
  throw new Error(`c1313 mismatch: ${JSON.stringify(tail)}`);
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
const predsBefore = predsOf('c2275').slice().sort();
if (predsBefore.join(',') !== 'c1313,c1320') {
  throw new Error(`c2275 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^c(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= c${START}: ${n.id}`);
}
const checks = [
  ['c1307', 'あの日、隣に'], ['c1310', 'くれた。'],
  ['c2275', '隣で聞いてほしいの'],
  ['c2200', '当然の場所や取り返しにせず'],
  ['c2164', '当然の場所にすれば'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['下げたから', '謝ったことに', '引き受けた', '謝るのは', '私だった', '下げた日も', '下げない日も', '代わりに謝', '半分になった', '謝罪が半分', '聞いてほしいは']) {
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
  const hits = { ['c' + START]: new Set(), c1313: new Set(), c2275: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`stand=${f.stand || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const isTarget = s => parseInt(s.split('=')[1], 10) >= 1;
const before = explore();
if (before.hits.c1313.size === 0 || ![...before.hits.c1313].every(isTarget)) {
  throw new Error(`c1313 states before mismatch: ${[...before.hits.c1313]}`);
}
if (![...before.hits.c2275].some(isTarget) || ![...before.hits.c2275].some(s => !isTarget(s))) {
  throw new Error(`c2275 states before mismatch: ${[...before.hits.c2275]}`);
}

g.scenes.find(x => x.id === 'c1313').jump = 'c' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'c' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'c' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'c' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: '隣に立って一緒に頭を下げたことを、代わりに謝ったことにも、彼女の謝罪が半分になったことにもせず、彼女が自分の言葉で「謝るのは私で、隣で聞いてほしいの」と言えるよう、今夜の聞いてほしいを彼女の言葉のまま受け取るための手だった。凛さんは会場のざわめきの中で、静かに息を吐いた。', jump: 'c2275' });
const after = explore();
const startHits = after.hits['c' + START];
if (startHits.size === 0 || ![...startHits].every(isTarget)) {
  throw new Error(`c${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.c2275].some(isTarget) || ![...after.hits.c2275].some(s => !isTarget(s))) {
  throw new Error(`c2275 merge mismatch: ${[...after.hits.c2275]}`);
}
if ([...after.endsReached].sort().join(',') !== 'c1172,c291') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('c2275').slice().sort();
const expected = predsBefore.filter(id => id !== 'c1313').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`c2275 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted c${START}-${CLOSE} (${ALL.length + 1} nodes), c1313->c${START}, merge c2275; c1313 states=${[...before.hits.c1313].join(' ')}; ends=${[...after.endsReached].join(',')}`);
