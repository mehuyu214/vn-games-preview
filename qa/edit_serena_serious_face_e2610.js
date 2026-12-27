// W2 質的改善：セレナ編 e1119 serious then 経路の回収台詞
// 「あの日、本気ですと言った顔、忘れてないよ。本物になったね。」
// への履行欠落解消。
// アランが覚えているあの日の顔を、今日も同じ顔でいなければ
// ならない型にも、悠太が作り直して見せなければならない顔にも
// せず、あの日の顔のままでなく今日の顔でいる選び直し e2610
// 以降をこの経路だけに挿入し、e239 へ接続。
// 診断（2026-12-28 04:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なしのため実施不可）と W2 のみで、
// U 項目はすべて完了済みのため W2 を選択。全5作品の分岐経路を
// 合流点までの長さで再走査したところ、構造上の多段判定を除く最薄は
// セレナ編 e1119 serious の両経路（then 5ノード／else 4ノード）で、
// then 経路 e1120-e1124 はアランの回収台詞のみで合流点 e239 へ
// 直行していた。分岐直前の e1997 はアランの記憶を判定の証明に
// しない軸、合流直後の e1873 以降はベルタの同意を判定の支えの
// 証拠にしない軸であるのに対し、ここでは「言った顔」の扱い——
// 覚えられている顔を今日も再現しなければならない型になるのでは
// ない——という顔の帰属の軸が別であることを現行テキストで
// 確認した（新規フレーズはセレナ編に未使用であることを機械確認）。
// 対応：e1124 の jump を e239 から新規場面へ付け替え、この経路
// だけに挿入した（e1119 の branch 自体は不変。else 経路は e1128
// から従来どおり e239 へ合流）。新規場面では悠太が覚えられている
// あの日の顔を作ろうとして固くなり、セレナが「先生、顔が固い
// ですわ」と小さく衝突する。悠太は同じ顔でいなければと思ったと
// 認め、セレナの「あの日の顔のままでなくてよいのですわ」へ
// 「今日の顔で、ここにいます」と選び直し、アランは「それでいい、
// 今日の顔だね」と受ける。
// 地の文であの日の顔を型にせず e239 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に e1124 へ到達する状態が
// serious=1 のみ・e239 へ到達する状態が両経路であること、
// 変更後に新規場面へ到達する状態が同条件のみ・e239 へ両経路が
// 到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'serena');
if (!g) throw new Error('serena not found');

const LINES = [
  ['', '「あの日、本気ですと言った顔、忘れてないよ。本物になったね。」——アランさんはそう言った。あの日の顔と、今日の俺と、セレナが、並んでいた。'],
  ['セレナ', '先生、顔が', 'serious'], ['セレナ', '固いですわ', 'serious'],
  ['悠太', 'あの日の顔を'], ['悠太', '作ろうと'],
  ['悠太', 'していました'],
  ['セレナ', 'あの日の', 'sad'], ['セレナ', '顔のままで', 'sad'],
  ['セレナ', 'なくて', 'sad'], ['セレナ', 'よいのですわ', 'sad'],
  ['悠太', '今日の顔で、'], ['悠太', 'ここにいます'],
];
const TAIL = [
  ['アラン', 'それでいい、'],
  ['アラン', '今日の顔だね'],
  ['セレナ', 'ええ、', 'smile'], ['セレナ', '今日の顔ですわ', 'smile'],
];
const START = 2610;

const br = g.scenes.find(x => x.id === 'e1119');
if (!br || !br.branch || br.branch.flag !== 'serious' || br.branch.min !== 1 ||
    br.branch.then !== 'e1120' || br.branch.else !== 'e1125') {
  throw new Error(`e1119 branch mismatch: ${JSON.stringify(br)}`);
}
const tail = g.scenes.find(x => x.id === 'e1124');
if (!tail || tail.name !== 'アラン' || tail.text !== '本物になったね。' || tail.jump !== 'e239') {
  throw new Error(`e1124 mismatch: ${JSON.stringify(tail)}`);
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
const predsBefore = predsOf('e239').slice().sort();
if (predsBefore.join(',') !== 'e1124,e1128') {
  throw new Error(`e239 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^e(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= e${START}: ${n.id}`);
}
const checks = [
  ['e1120', 'あの日、'], ['e1122', '言った顔、'],
  ['e1997', 'アランの「本物」を本物の証明にしない'],
  ['e239', '判定、私と同意見。'],
  ['e1873', '同意を支えの証拠にすれば'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['今日の顔', '型にしない', '固いですわ', '作ろうと', '顔のままでなく', '今日の顔で']) {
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
  const hits = { ['e' + START]: new Set(), e1124: new Set(), e239: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`serious=${f.serious || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const isTarget = s => parseInt(s.split('=')[1], 10) >= 1;
const before = explore();
if (before.hits.e1124.size === 0 || ![...before.hits.e1124].every(isTarget)) {
  throw new Error(`e1124 states before mismatch: ${[...before.hits.e1124]}`);
}
if (![...before.hits.e239].some(isTarget) || ![...before.hits.e239].some(s => !isTarget(s))) {
  throw new Error(`e239 states before mismatch: ${[...before.hits.e239]}`);
}

g.scenes.find(x => x.id === 'e1124').jump = 'e' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'e' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'e' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'e' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: '本気ですと言ったあの日の顔も、アランさんが忘れていないと言った今日も、あの日の顔を今日も同じ顔でいなければならない型にも、作り直して見せなければならない顔にもせず、彼女が自分の言葉で「あの日の顔のままでなくてよいのですわ」と言えるよう、あの日の顔のままでなく今日の顔でここにいるための手だった。アランさんは小さく笑い、ベルタさんへ目を向けた。', jump: 'e239' });
const after = explore();
const startHits = after.hits['e' + START];
if (startHits.size === 0 || ![...startHits].every(isTarget)) {
  throw new Error(`e${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.e239].some(isTarget) || ![...after.hits.e239].some(s => !isTarget(s))) {
  throw new Error(`e239 merge mismatch: ${[...after.hits.e239]}`);
}
if ([...after.endsReached].sort().join(',') !== 'e455,e560') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('e239').slice().sort();
const expected = predsBefore.filter(id => id !== 'e1124').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`e239 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted e${START}-${CLOSE} (${ALL.length + 1} nodes), e1124->e${START}, merge e239; e1124 states=${[...before.hits.e1124].join(' ')}; ends=${[...after.endsReached].join(',')}`);
