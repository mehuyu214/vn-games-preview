// W2 質的改善：美咲編 b1621 s3 else 経路の回収台詞
// 「傘はそのまま返そうって言ってくれた。飾らない言葉で、
// ちゃんと伝えられるよ」への履行欠落解消。飾らないことを
// 誠実さの証明にも、言葉を整えたくなった日を嘘にも、
// そのまま返した日を正直だった証拠にもせず、飾る・整える
// どちらも彼女の言葉のまま受け取る選び直し b3113 以降を
// この経路だけに挿入し、b2294 へ接続。
// 診断（2026-12-27 16:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なし）と W2 のみで、U 項目は
// すべて完了済みのため W2 を選択。前ランの次回候補 b1621 else 経路
// b1629-b1635 は回収台詞を言い切ったまま合流点 b2294 へ直行していた。
// 分岐直前の b2181 は提案を届く・伝わる証拠／成果にしない軸、
// 合流直後の b2294 は伝わる保証・言い方を直す軸であるのに対し、
// ここでは「飾らない」の扱い——飾らないことが誠実さの証明になり、
// 整えたくなった日が嘘になるのではない——という飾らなさの帰属の
// 軸が別であることを現行テキストで確認した
// （「飾らない、ですか」「飾らないほうが」「正直なんだ」
// 「飾らないことが」「誠実さの」「整えたくなったら」「嘘になる」
// 「そのまま返す日も」「言葉を整える日も」「証明にしません」
// 「整えることを」「嘘にもしません」「整えたくなっても」
// 「そのまま聞くね」は美咲編に未使用）。
// 対応：b1635 の jump を b2294 から新規場面へ付け替え、この経路だけに
// 挿入した（b1621 の branch 自体は不変。then 経路は b1628 経由で
// 従来どおり b2294 へ合流）。新規場面では悠太が「飾らない、ですか」と
// 受け取り、美咲が「飾らないほうが正直なんだ？」と小さく衝突する。
// 悠太は飾らないことが誠実さの証明だと思ったと認め、美咲の
// 「整えたくなったら嘘になる？」へ「そのまま返す日も、言葉を
// 整える日も、飾らないことを証明にしません。整えることを
// 嘘にもしません」と選び直し、美咲は「うん、飾らなくても
// 整えたくなっても、そのまま聞くね」と受ける。地の文で証明・嘘に
// せず b2294 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に b1635 へ到達する状態が
// s3=0 のみ・b2294 へ到達する状態が両経路であること、
// 変更後に新規場面へ到達する状態が同条件のみ・b2294 へ両経路が
// 到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'misaki');
if (!g) throw new Error('misaki not found');

const LINES = [
  ['', '「傘はそのまま返そうって言ってくれた。飾らない言葉で、ちゃんと伝えられるよ」——美咲はそう言った。そのままの傘と、飾らない言葉と、ちゃんとが、並んでいた。'],
  ['悠太', '飾らない、ですか'],
  ['美咲', '飾らないほうが', 'serious'], ['美咲', '正直なんだ？', 'serious'],
  ['悠太', '飾らないことが'], ['悠太', '誠実さの'],
  ['悠太', '証明だと'], ['悠太', '思いました'],
  ['美咲', '整えたくなったら', 'sad'], ['美咲', '嘘になる？', 'sad'],
  ['悠太', 'そのまま返す日も'], ['悠太', '言葉を整える日も'],
  ['悠太', '飾らないことを'], ['悠太', '証明にしません'],
  ['悠太', '整えることを'], ['悠太', '嘘にもしません'],
];
const TAIL = [
  ['美咲', 'うん、飾ら', 'smile'], ['美咲', 'なくても', 'smile'],
  ['美咲', '整えたく', 'smile'], ['美咲', 'なっても', 'smile'],
  ['美咲', 'そのまま聞くね', 'smile'],
];
const START = 3113;

const br = g.scenes.find(x => x.id === 'b1621');
if (!br || !br.branch || br.branch.flag !== 's3' || br.branch.min !== 1 ||
    br.branch.then !== 'b1622' || br.branch.else !== 'b1629') {
  throw new Error(`b1621 branch mismatch: ${JSON.stringify(br)}`);
}
const tail = g.scenes.find(x => x.id === 'b1635');
if (!tail || tail.name !== '美咲' || tail.text !== '伝えられるよ。' || tail.jump !== 'b2294') {
  throw new Error(`b1635 mismatch: ${JSON.stringify(tail)}`);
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
const predsBefore = predsOf('b2294').slice().sort();
if (predsBefore.join(',') !== 'b1628,b1635') {
  throw new Error(`b2294 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^b(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= b${START}: ${n.id}`);
}
const checks = [
  ['b1629', '傘はそのまま'], ['b1632', '飾らない'],
  ['b2294', 'きっと伝わります'],
  ['b2181', '提案の成果にしない'],
  ['b1628', '届けられるよ。'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['飾らない、ですか', '飾らないほうが', '正直なんだ', '飾らないことが', '誠実さの', '整えたくなったら', '嘘になる', 'そのまま返す日も', '言葉を整える日も', '証明にしません', '整えることを', '嘘にもしません', '整えたくなっても', 'そのまま聞くね']) {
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
  const hits = { ['b' + START]: new Set(), b1635: new Set(), b2294: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`s3=${f.s3 || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const isTarget = s => parseInt(s.split('=')[1], 10) === 0;
const before = explore();
if (before.hits.b1635.size === 0 || ![...before.hits.b1635].every(isTarget)) {
  throw new Error(`b1635 states before mismatch: ${[...before.hits.b1635]}`);
}
if (![...before.hits.b2294].some(isTarget) || ![...before.hits.b2294].some(s => !isTarget(s))) {
  throw new Error(`b2294 states before mismatch: ${[...before.hits.b2294]}`);
}

g.scenes.find(x => x.id === 'b1635').jump = 'b' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'b' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'b' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'b' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: '飾らないことを誠実さの証明にも、言葉を整えたくなった日を嘘にも、そのまま返した日を正直だった証拠にもせず、彼女が自分の言葉で「飾らなくても整えたくなっても、そのまま聞くね」と言えるよう、飾る日も整える日も彼女の言葉のまま受け取るための手だった。美咲は静かに息を吐いた。', jump: 'b2294' });
const after = explore();
const startHits = after.hits['b' + START];
if (startHits.size === 0 || ![...startHits].every(isTarget)) {
  throw new Error(`b${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.b2294].some(isTarget) || ![...after.hits.b2294].some(s => !isTarget(s))) {
  throw new Error(`b2294 merge mismatch: ${[...after.hits.b2294]}`);
}
if ([...after.endsReached].sort().join(',') !== 'b260,b293') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('b2294').slice().sort();
const expected = predsBefore.filter(id => id !== 'b1635').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`b2294 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted b${START}-${CLOSE} (${ALL.length + 1} nodes), b1635->b${START}, merge b2294; b1635 states=${[...before.hits.b1635].join(' ')}; ends=${[...after.endsReached].join(',')}`);
