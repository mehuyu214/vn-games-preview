// W2 質的改善：凛編 c1261 guard then 経路の回収台詞
// 「あの日、廊下で真壁先生を追った。探りを、かわした。
// 守る側に回った。だから今も、隣にいてほしいの」への履行欠落解消。
// 守る側に回ったことを隣にいる資格にせず、守れなかった・
// 回れなかった日を隣を失う理由にもせず、回る日も回れない日も
// 彼女の「隣にいてほしい」のまま受け取る選び直し c3196 以降を
// この経路だけに挿入し、c1659 へ接続。
// 診断（2026-12-27 18:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なし）と W2 のみで、U 項目は
// すべて完了済みのため W2 を選択。全作品の回収分岐を再照合し、
// c1261 then 経路 c1262-c1268 が回収台詞を言い切ったまま合流点
// c1659 へ直行していた。分岐直前の c2126-c2163 は守った・支えた
// ことを勝ちの証拠／手柄の分け前にしない軸、合流直後の
// c1659-c1685 は謝罪を奪わず英雄にも正しさの後ろにも隠れない軸
// であるのに対し、ここでは「守る側」の扱い——守る側に回ったから
// 隣にいていい資格を得たのではなく、守れない日は隣を失うのでは
// ない——という資格の軸が別であることを現行テキストで確認した。
// 対応：c1268 の jump を c1659 から新規場面へ付け替え、この経路
// だけに挿入した（c1261 の branch 自体は不変。else 経路は c1275
// から従来どおり c1659 へ合流）。新規場面では悠太が「守る側
// ですか」と受け取り、凛が「回ったから隣にいていいの？」と小さく
// 衝突する。悠太は守る側が隣にいる資格だと思ったと認め、凛の
// 「守れなかったら隣は終わり？」へ「回る日も回れない日も、
// 隣にいる資格にしません。いてほしいはそのままです」と選び直し、
// 凛は「うん、守れても守れなくても、隣にいてほしいの」と受ける。
// 地の文で資格・終わりにせず c1659 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に c1268 へ到達する状態が
// guard=1 のみ・c1659 へ到達する状態が両経路であること、
// 変更後に新規場面へ到達する状態が同条件のみ・c1659 へ両経路が
// 到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'rin');
if (!g) throw new Error('rin not found');

const LINES = [
  ['', '「あの日、廊下で真壁先生を追った。探りを、かわした。守る側に回った。だから今も、隣にいてほしいの」——凛さんはそう言った。追った廊下と、かわした探りと、隣が、並んでいた。'],
  ['悠太', '守る側ですか'],
  ['凛', '回ったから', 'serious'], ['凛', '隣にいていいの？', 'serious'],
  ['悠太', '守る側が'], ['悠太', '隣にいる'],
  ['悠太', '資格だと'], ['悠太', '思いました'],
  ['凛', '守れなかったら', 'sad'], ['凛', '隣は終わり？', 'sad'],
  ['悠太', '回る日も'], ['悠太', '回れない日も'],
  ['悠太', '隣にいる'], ['悠太', '資格にしません'],
  ['悠太', 'いてほしいは'], ['悠太', 'そのままです'],
];
const TAIL = [
  ['凛', 'うん、守れても', 'smile'], ['凛', '守れなくても', 'smile'],
  ['凛', '隣にいて', 'smile'], ['凛', 'ほしいの', 'smile'],
];
const START = 3196;

const br = g.scenes.find(x => x.id === 'c1261');
if (!br || !br.branch || br.branch.flag !== 'guard' || br.branch.min !== 1 ||
    br.branch.then !== 'c1262' || br.branch.else !== 'c1269') {
  throw new Error(`c1261 branch mismatch: ${JSON.stringify(br)}`);
}
const tail = g.scenes.find(x => x.id === 'c1268');
if (!tail || tail.name !== '凛' || tail.text !== 'ほしいの' || tail.jump !== 'c1659') {
  throw new Error(`c1268 mismatch: ${JSON.stringify(tail)}`);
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
const predsBefore = predsOf('c1659').slice().sort();
if (predsBefore.join(',') !== 'c1268,c1275') {
  throw new Error(`c1659 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^c(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= c${START}: ${n.id}`);
}
const checks = [
  ['c1262', '廊下で'], ['c1265', '守る側に回った'],
  ['c1659', '謝罪を俺の見せ場'],
  ['c2163', '勝ちの証拠にせず'],
  ['c1275', 'ほしいの'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['守る側ですか', '回ったから', '隣にいていい', '資格だと', '守れなかったら', '隣は終わり', '回る日も', '回れない日も', '資格にしません', 'いてほしいは', '守れても', '守れなくても']) {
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
  const hits = { ['c' + START]: new Set(), c1268: new Set(), c1659: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`guard=${f.guard || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const isTarget = s => parseInt(s.split('=')[1], 10) >= 1;
const before = explore();
if (before.hits.c1268.size === 0 || ![...before.hits.c1268].every(isTarget)) {
  throw new Error(`c1268 states before mismatch: ${[...before.hits.c1268]}`);
}
if (![...before.hits.c1659].some(isTarget) || ![...before.hits.c1659].some(s => !isTarget(s))) {
  throw new Error(`c1659 states before mismatch: ${[...before.hits.c1659]}`);
}

g.scenes.find(x => x.id === 'c1268').jump = 'c' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'c' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'c' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'c' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: '廊下で真壁先生を追い探りをかわして守る側に回ったことを、隣にいる資格にも、守れなかった日を隣が終わる理由にもせず、彼女が自分の言葉で「守れても守れなくても、隣にいてほしいの」と言えるよう、回る日も回れない日も彼女の「いてほしい」のまま受け取るための手だった。凛さんは静かに息を吐いた。', jump: 'c1659' });
const after = explore();
const startHits = after.hits['c' + START];
if (startHits.size === 0 || ![...startHits].every(isTarget)) {
  throw new Error(`c${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.c1659].some(isTarget) || ![...after.hits.c1659].some(s => !isTarget(s))) {
  throw new Error(`c1659 merge mismatch: ${[...after.hits.c1659]}`);
}
if ([...after.endsReached].sort().join(',') !== 'c1172,c291') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('c1659').slice().sort();
const expected = predsBefore.filter(id => id !== 'c1268').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`c1659 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted c${START}-${CLOSE} (${ALL.length + 1} nodes), c1268->c${START}, merge c1659; c1268 states=${[...before.hits.c1268].join(' ')}; ends=${[...after.endsReached].join(',')}`);
