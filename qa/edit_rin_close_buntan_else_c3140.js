// W2 質的改善：凛編 c1440 close else 経路の回収台詞
// 「あの夜、熱いコーヒーを淹れてくれた。起きていられた。
// 支えられていたの。今は、分担できるの」への履行欠落解消。
// 分担できることを頼る重さが消えた証明にも、分担しなければ
// 頼れない条件にも、分担できない日を一人で抱える後退にもせず、
// 分担できる今は今の彼女のまま受け取る選び直し c3140 以降を
// この経路だけに挿入し、c1223 へ接続。
// 診断（2026-12-27 07:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なし）と W2 のみで、U 項目は
// すべて完了済みのため W2 を選択。前ラン次回候補の c1440 else 経路
// c1449-c1456 は回収台詞を言い切ったまま c1223 へ直行していた。
// 分岐直前の c1974-c2011 は頼る重さを分担の言葉で消さず甘えと
// 思われる怖さも楽にしない軸、then 経路 c3120-c3139 はあの夜の
// 「いい」を許可証・持ち越しにしない軸、c1370 close else 経路
// c2925-c2952 は起きていられたことを言葉にしたことにしない軸で
// あるのに対し、ここでは「今は、分担できるの」の扱い——分担できる
// ことを重さが消えた証明にも、分担しなければ頼れない条件にも
// しない——という軸が別であることを現行テキストで確認して対象に
// した（「分担できるなら」「分担しなきゃ」「重さは消えた」
// 「分担できるのは」「今の私のまま」「分担できる日も」
// 「できない日も」「頼る条件に」は凛編に未使用）。
// 対応：c1456 の jump を c1223 から新規場面へ付け替え、この経路だけに
// 挿入した（c1440 の branch 自体は不変。then 経路は従来どおり
// c3139 から c1223 へ合流）。新規場面では悠太が「分担できるなら
// 頼れますね」と受け取り、凛が「分担しなきゃ頼れないの？」と小さく
// 衝突する。悠太は分担なら重さは消えたと思ったのは俺だと認め、
// 凛の「分担できるのは今の私のままなの」へ「分担できる日も、
// できない日も、頼る条件にしません」と選び直し、凛は「うん、
// それでいいの」と受ける。地の文で分担できることを証明にも条件にも
// 後退にもせず c1223 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に c1456 へ到達する状態が
// close=0 のみ・c1223 へ到達する状態が両経路であること、
// 変更後に新規場面へ到達する状態が同条件のみ・c1223 へ両経路が
// 到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'rin');
if (!g) throw new Error('rin not found');

const LINES = [
  ['', '「あの夜、熱いコーヒーを淹れてくれた。起きていられた。支えられていたの。今は、分担できるの」——凛さんはそう言った。支えられていた夜と、分担できる今が、並んでいた。'],
  ['悠太', '分担できるなら'], ['悠太', '頼れますね'],
  ['凛', '分担しなきゃ', 'serious'], ['凛', '頼れないの？', 'serious'],
  ['悠太', '分担なら'], ['悠太', '重さは消えたと'],
  ['悠太', '思ったのは'], ['悠太', '俺です'],
  ['凛', '分担できるのは', 'sad'], ['凛', '今の私の', 'sad'], ['凛', 'ままなの', 'sad'],
  ['悠太', '分担できる日も'], ['悠太', 'できない日も'],
  ['悠太', '頼る条件に'], ['悠太', 'しません'],
];
const TAIL = [
  ['凛', 'うん、それで', 'smile'], ['凛', 'いいの', 'smile'],
];
const START = 3140;

const br = g.scenes.find(x => x.id === 'c1440');
if (!br || !br.branch || br.branch.flag !== 'close' || br.branch.min !== 1 ||
    br.branch.then !== 'c1441' || br.branch.else !== 'c1449') {
  throw new Error(`c1440 branch mismatch: ${JSON.stringify(br)}`);
}
const tail = g.scenes.find(x => x.id === 'c1456');
if (!tail || tail.name !== '凛' || tail.text !== 'できるの。' || tail.jump !== 'c1223') {
  throw new Error(`c1456 mismatch: ${JSON.stringify(tail)}`);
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
const predsBefore = predsOf('c1223').slice().sort();
if (predsBefore.join(',') !== 'c1456,c3139') {
  throw new Error(`c1223 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^c(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= c${START}: ${n.id}`);
}
const checks = [
  ['c1451', '淹れてくれた'], ['c1453', '支えられて'],
  ['c1455', '今は、分担'], ['c1223', '悠太は'],
  ['c2011', '頼る重さを'], ['c3139', '許可証'],
  ['c2952', '起きていられたこと'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['分担できるなら', '分担しなきゃ', '重さは消えた', '分担できるのは', '今の私のまま', '分担できる日も', 'できない日も', '頼る条件に']) {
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
  const hits = { ['c' + START]: new Set(), c1456: new Set(), c1223: new Set() };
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
const isTarget = s => s === 'close=0';
const before = explore();
if (before.hits.c1456.size === 0 || ![...before.hits.c1456].every(isTarget)) {
  throw new Error(`c1456 states before mismatch: ${[...before.hits.c1456]}`);
}
if (![...before.hits.c1223].some(isTarget) || ![...before.hits.c1223].some(s => !isTarget(s))) {
  throw new Error(`c1223 states before mismatch: ${[...before.hits.c1223]}`);
}

g.scenes.find(x => x.id === 'c1456').jump = 'c' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'c' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'c' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'c' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: '分担できることを頼る重さが消えた証明にも、分担しなければ頼れない条件にも、分担できない日を一人で抱える後退にもせず、彼女が自分の言葉で「それでいいの」と言えるよう、分担できる今は今の彼女のまま受け取るための手だった。凛さんは照合表へ目を戻した。', jump: 'c1223' });
const after = explore();
const startHits = after.hits['c' + START];
if (startHits.size === 0 || ![...startHits].every(isTarget)) {
  throw new Error(`c${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.c1223].some(isTarget) || ![...after.hits.c1223].some(s => !isTarget(s))) {
  throw new Error(`c1223 merge mismatch: ${[...after.hits.c1223]}`);
}
if ([...after.endsReached].sort().join(',') !== 'c1172,c291') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('c1223').slice().sort();
const expected = predsBefore.filter(id => id !== 'c1456').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`c1223 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted c${START}-${CLOSE} (${ALL.length + 1} nodes), c1456->c${START}, merge c1223; c1456 states=${[...before.hits.c1456].join(' ')}; ends=${[...after.endsReached].join(',')}`);
