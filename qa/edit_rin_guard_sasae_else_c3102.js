// W2 質的改善：凛編 c1422 guard else 経路の回収台詞
// 「あの日、研究室に残ってくれた。作業を、支えてくれた。
// あの支えが、今も、続いてるの」への履行欠落解消。
// 支えが続いていることを支え続けなければならない義務にも、
// 支えが途切れた日を裏切りにもせず、続いてる今日は今日の彼女のまま
// 受け取る選び直し c3102 以降をこの経路だけに挿入し、c1232 へ接続。
// 診断（2026-12-27 05:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なし）と W2 のみで、U 項目は
// すべて完了済みのため W2 を選択。前ラン次回候補の c1422 else 経路
// c1432-c1439 は回収台詞を言い切ったまま c1232 へ直行していた。
// 分岐直前の c2024-c2053 は正面を奪わず半分ずつ守る・支える軸、
// then 経路 c3084-c3101 は二人で守れることを条件・固定にしない軸、
// c1354 guard else 経路 c2879-c2900 は支えられたのに話せなかったことを
// 修理・失敗にしない軸であるのに対し、ここでは「今も、続いてるの」の
// 扱い——続いていることを支え続けなければならない義務や、途切れた日を
// 裏切りにしない——という軸が別であることを現行テキストで確認して
// 対象にした（「支え続けなきゃ」「支え続ける」「義務じゃない」
// 「途切れたら」「裏切りじゃない」「続いてるのは」「今の私なの」
// 「支えが続く」「ずっと支えます」「支えなければ」「途切れる日」
// 「今日の支え」は凛編に未使用）。
// 対応：c1439 の jump を c1232 から新規場面へ付け替え、この経路だけに
// 挿入した（c1422 の branch 自体は不変。then 経路は従来どおり
// c3101 から c1232 へ合流）。新規場面では悠太が「これからもずっと
// 支えます」と受け取り、凛が「支え続けなきゃいけないの？」と小さく
// 衝突する。悠太は続いてるなら支え続けなければと思ったのは俺だと認め、
// 凛の「続いてるのは今の私なの」へ「支えが続く日も、途切れる日も、
// 義務にせず、裏切りにもせず隣にいます」と選び直す。凛は「うん、それで
// いいの」と受ける。地の文で支えが続いていることを義務にも途切れを
// 裏切りにもせず c1232 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に c1439 へ到達する状態が
// guard=0 のみ・c1232 へ到達する状態が両経路であること、
// 変更後に新規場面へ到達する状態が同条件のみ・c1232 へ両経路が
// 到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'rin');
if (!g) throw new Error('rin not found');

const LINES = [
  ['', '「あの日、研究室に残ってくれた。作業を、支えてくれた。あの支えが、今も、続いてるの」——凛さんはそう言った。支えた日と、続いている今が、並んでいた。'],
  ['悠太', 'これからも'], ['悠太', 'ずっと支えます'],
  ['凛', '支え続けなきゃ', 'serious'], ['凛', 'いけないの？', 'serious'],
  ['悠太', '続いてるなら'], ['悠太', '支え続けなければ'],
  ['悠太', 'と思ったのは俺です'],
  ['凛', '続いてるのは', 'sad'], ['凛', '今の私なの', 'sad'],
  ['悠太', '支えが続く日も'], ['悠太', '途切れる日も'],
  ['悠太', '義務にせず'], ['悠太', '裏切りにもせず'],
  ['悠太', '隣にいます'],
];
const TAIL = [
  ['凛', 'うん、それで', 'smile'], ['凛', 'いいの', 'smile'],
];
const START = 3102;

const br = g.scenes.find(x => x.id === 'c1422');
if (!br || !br.branch || br.branch.flag !== 'guard' || br.branch.min !== 1 ||
    br.branch.then !== 'c1423' || br.branch.else !== 'c1432') {
  throw new Error(`c1422 branch mismatch: ${JSON.stringify(br)}`);
}
const tail = g.scenes.find(x => x.id === 'c1439');
if (!tail || tail.name !== '凛' || tail.text !== '続いてるの。' || tail.jump !== 'c1232') {
  throw new Error(`c1439 mismatch: ${JSON.stringify(tail)}`);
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
const predsBefore = predsOf('c1232').slice().sort();
if (predsBefore.join(',') !== 'c1439,c3101') {
  throw new Error(`c1232 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^c(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= c${START}: ${n.id}`);
}
const checks = [
  ['c1434', '残ってくれた'], ['c1436', '支えてくれた'],
  ['c1431', '守れるの'], ['c1232', '照合表は半分ずつ'],
  ['c2053', '続いてるの'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['支え続けなきゃ', '支え続ける', '義務じゃない', '途切れたら', '裏切りじゃない', '続いてるのは', '今の私なの', '支えが続く', 'ずっと支えます', '支えなければ', '途切れる日', '今日の支え']) {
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
  const hits = { ['c' + START]: new Set(), c1439: new Set(), c1232: new Set() };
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
const isTarget = s => s === 'guard=0';
const before = explore();
if (before.hits.c1439.size === 0 || ![...before.hits.c1439].every(isTarget)) {
  throw new Error(`c1439 states before mismatch: ${[...before.hits.c1439]}`);
}
if (![...before.hits.c1232].some(isTarget) || ![...before.hits.c1232].some(s => !isTarget(s))) {
  throw new Error(`c1232 states before mismatch: ${[...before.hits.c1232]}`);
}

g.scenes.find(x => x.id === 'c1439').jump = 'c' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'c' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'c' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'c' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: '支えが続いていることを支え続けなければならない義務にも、支えが途切れた日を裏切りにもせず、彼女が自分の言葉で「それでいいの」と言えるよう、続いてる今日は今日の彼女のまま、途切れる日もその日のまま隣にいるための手だった。凛さんはペンを取った。', jump: 'c1232' });
const after = explore();
const startHits = after.hits['c' + START];
if (startHits.size === 0 || ![...startHits].every(isTarget)) {
  throw new Error(`c${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.c1232].some(isTarget) || ![...after.hits.c1232].some(s => !isTarget(s))) {
  throw new Error(`c1232 merge mismatch: ${[...after.hits.c1232]}`);
}
if ([...after.endsReached].sort().join(',') !== 'c1172,c291') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('c1232').slice().sort();
const expected = predsBefore.filter(id => id !== 'c1439').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`c1232 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted c${START}-${CLOSE} (${ALL.length + 1} nodes), c1439->c${START}, merge c1232; c1439 states=${[...before.hits.c1439].join(' ')}; ends=${[...after.endsReached].join(',')}`);
