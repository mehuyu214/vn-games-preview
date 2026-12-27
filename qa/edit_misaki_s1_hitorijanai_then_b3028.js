// W2 質的改善：美咲編 b1588 s1 then 経路の回収台詞
// 「あの日、バックヤードへ来てくれた。一人じゃ、なかった。
// だから今、言えるんだ」への履行欠落解消。一人じゃなかったことを
// 今言えるのは俺がそばにいるからという条件にも、一人で言える日を
// あの日の否定にもせず、今言える言葉は今日の彼女のまま受け取る
// 選び直し b3028 以降をこの経路だけに挿入し、b2143 へ接続。
// 診断（2026-12-27 12:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なし）と W2 のみで、U 項目は
// すべて完了済みのため W2 を選択。全作品の回収分岐を再照合した結果、
// b1588 then 経路 b1589-b1595 は回収台詞を言い切ったまま合流点
// b2143 へ直行していた。分岐直前の b2255 は過去の助けを言える理由・
// 守った成果にしない軸、合流直後の b2143 は傘の提案を届けられる
// 成果にしない軸であるのに対し、ここでは「一人じゃなかった」の扱い
// ——一人じゃなかったことを、そばにいなければ言えない条件にも、
// 一人で言える日をあの日の否定にもしない——という軸が別であることを
// 現行テキストで確認した（「ずっとそばに」「そばにいなきゃ」
// 「一人で言える日」「言えるのは私」「条件にしません」
// 「あの日の否定」「今日の私なの」は美咲編に未使用）。
// 対応：b1595 の jump を b2143 から新規場面へ付け替え、この経路だけに
// 挿入した（b1588 の branch 自体は不変。else 経路は従来どおり
// b1601 から b2143 へ合流）。新規場面では悠太が「一人じゃなかった
// ならずっとそばにいます」と受け取り、美咲が「そばにいなきゃ
// 言えないの？」と小さく衝突する。悠太はいなければ言えないと
// 思ったのは俺だと認め、美咲の「言えるのは私、今日の私なの」へ
// 「一人じゃなかった日も、一人で言える日も、条件にしません。
// 言える言葉は今日のままです」と選び直し、美咲は「うん、それで
// いいの」と受ける。地の文で一人じゃなかったことを条件にも証明にも
// 否定にもせず b2143 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に b1595 へ到達する状態が
// s1=1 のみ・b2143 へ到達する状態が両経路であること、
// 変更後に新規場面へ到達する状態が同条件のみ・b2143 へ両経路が
// 到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'misaki');
if (!g) throw new Error('misaki not found');

const LINES = [
  ['', '「あの日、バックヤードへ来てくれた。一人じゃ、なかった。だから今、言えるんだ」——美咲はそう言った。一人じゃなかった日と、今言える言葉が、並んでいた。'],
  ['悠太', '一人じゃ'], ['悠太', 'なかったなら'],
  ['悠太', 'ずっとそばに'], ['悠太', 'います'],
  ['美咲', 'そばにいなきゃ', 'serious'], ['美咲', '言えないの？', 'serious'],
  ['悠太', 'いなければと'], ['悠太', '言えないと'],
  ['悠太', '思ったのは'], ['悠太', '俺です'],
  ['美咲', '言えるのは私', 'sad'], ['美咲', '今日の私', 'sad'],
  ['美咲', 'なの', 'sad'],
  ['悠太', '一人じゃ'], ['悠太', 'なかった日も'],
  ['悠太', '一人で'], ['悠太', '言える日も'],
  ['悠太', '条件にしません'], ['悠太', '言える言葉は'],
  ['悠太', '今日のままです'],
];
const TAIL = [
  ['美咲', 'うん、それで', 'smile'], ['美咲', 'いいの', 'smile'],
];
const START = 3028;

const br = g.scenes.find(x => x.id === 'b1588');
if (!br || !br.branch || br.branch.flag !== 's1' || br.branch.min !== 1 ||
    br.branch.then !== 'b1589' || br.branch.else !== 'b1596') {
  throw new Error(`b1588 branch mismatch: ${JSON.stringify(br)}`);
}
const tail = g.scenes.find(x => x.id === 'b1595');
if (!tail || tail.name !== '美咲' || tail.text !== '言えるんだ。' || tail.jump !== 'b2143') {
  throw new Error(`b1595 mismatch: ${JSON.stringify(tail)}`);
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
const predsBefore = predsOf('b2143').slice().sort();
if (predsBefore.join(',') !== 'b1595,b1601') {
  throw new Error(`b2143 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^b(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= b${START}: ${n.id}`);
}
const checks = [
  ['b1589', 'あの日、'], ['b1593', 'なかった。'],
  ['b2143', '言えるんだ'], ['b2255', '過去の助けを言える理由にしない'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['ずっとそばに', 'そばにいなきゃ', '一人で言える日', '言えるのは私', '条件にしません', 'あの日の否定', '今日の私なの']) {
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
  const hits = { ['b' + START]: new Set(), b1595: new Set(), b2143: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`s1=${f.s1 || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const isTarget = s => parseInt(s.split('=')[1], 10) >= 1;
const before = explore();
if (before.hits.b1595.size === 0 || ![...before.hits.b1595].every(isTarget)) {
  throw new Error(`b1595 states before mismatch: ${[...before.hits.b1595]}`);
}
if (![...before.hits.b2143].some(isTarget) || ![...before.hits.b2143].some(s => !isTarget(s))) {
  throw new Error(`b2143 states before mismatch: ${[...before.hits.b2143]}`);
}

g.scenes.find(x => x.id === 'b1595').jump = 'b' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'b' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'b' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'b' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: '一人じゃなかったことを今言えるのは俺がそばにいるからという条件にも、一人で言える日をあの日の否定にも、バックヤードへ来た日を言えることの証明にもせず、彼女が自分の言葉で「それでいいの」と言えるよう、今言える言葉は今日の彼女のまま受け取るための手だった。美咲は静かに息を吐いた。', jump: 'b2143' });
const after = explore();
const startHits = after.hits['b' + START];
if (startHits.size === 0 || ![...startHits].every(isTarget)) {
  throw new Error(`b${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.b2143].some(isTarget) || ![...after.hits.b2143].some(s => !isTarget(s))) {
  throw new Error(`b2143 merge mismatch: ${[...after.hits.b2143]}`);
}
if ([...after.endsReached].sort().join(',') !== 'b260,b293') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('b2143').slice().sort();
const expected = predsBefore.filter(id => id !== 'b1595').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`b2143 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted b${START}-${CLOSE} (${ALL.length + 1} nodes), b1595->b${START}, merge b2143; b1595 states=${[...before.hits.b1595].join(' ')}; ends=${[...after.endsReached].join(',')}`);
