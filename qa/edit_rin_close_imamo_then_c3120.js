// W2 質的改善：凛編 c1440 close then 経路の回収台詞
// 「あの夜、肩を貸してくれた。三十分、眠れたの。
// 人に頼れたのは初めてだった。今も、頼っていいのね」への履行欠落解消。
// あの夜頼っていいと言えたことを今夜も頼っていい許可証にも、
// あの夜の「いい」を持ち越して今夜聞かずに済ませる理由にもせず、
// 今夜の分は今夜聞く選び直し c3120 以降をこの経路だけに挿入し、
// c1223 へ接続。
// 診断（2026-12-27 06:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なし）と W2 のみで、U 項目は
// すべて完了済みのため W2 を選択。前ラン次回候補の c1440 then 経路
// c1441-c1448 は回収台詞を言い切ったまま c1223 へ直行していた。
// 分岐直前の c1974-c2011 は頼る重さを分担の言葉で消さず甘えと
// 思われる怖さも楽にしない軸、c1370 close then 経路 c2901-c2924 は
// 眠れた三十分を言葉の代わり・頼れた証明にしない軸であるのに対し、
// ここでは「今も、頼っていいのね」の扱い——あの夜の「いい」が今夜も
// 自動で続く許可証ではないこと、今夜の分は今夜聞くこと——という軸が
// 別であることを現行テキストで確認して対象にした（「許可証」「持ち越」
// 「今夜の分」「あの夜のいい」「今夜聞きます」「ずっと頼って」
// 「許可が続いて」「今夜なの」「思いたかった」は凛編に未使用）。
// 対応：c1448 の jump を c1223 から新規場面へ付け替え、この経路だけに
// 挿入した（c1440 の branch 自体は不変。else 経路は従来どおり
// c1456 から c1223 へ合流）。新規場面では悠太が「あの夜からずっと
// 頼っていいんですよ」と受け取り、凛が「あの夜のいいはあの夜なの」と
// 小さく衝突する。悠太は許可が続いてると思いたかったのは俺だと認め、
// 凛の「今夜の分は今夜なの」へ「あの夜のいいを持ち越さず、今夜の
// いいは今夜聞きます」と選び直し、凛は「うん、それでいいの」と受ける。
// 地の文であの夜の「いい」を許可証にも持ち越しにもせず c1223 へ
// 接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に c1448 へ到達する状態が
// close=1 のみ・c1223 へ到達する状態が両経路であること、
// 変更後に新規場面へ到達する状態が同条件のみ・c1223 へ両経路が
// 到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'rin');
if (!g) throw new Error('rin not found');

const LINES = [
  ['', '「あの夜、肩を貸してくれた。三十分、眠れたの。人に頼れたのは初めてだった。今も、頼っていいのね」——凛さんはそう言った。あの夜の初めてと、今夜の確認が、並んでいた。'],
  ['悠太', 'あの夜から'], ['悠太', 'ずっと頼って'], ['悠太', 'いいんですよ'],
  ['凛', 'あの夜の', 'serious'], ['凛', 'いいは', 'serious'], ['凛', 'あの夜なの', 'serious'],
  ['悠太', '許可が'], ['悠太', '続いてると'],
  ['悠太', '思いたかったのは'], ['悠太', '俺です'],
  ['凛', '今夜の分は', 'sad'], ['凛', '今夜なの', 'sad'],
  ['悠太', 'あの夜のいいを'], ['悠太', '持ち越さず'],
  ['悠太', '今夜のいいは'], ['悠太', '今夜聞きます'],
];
const TAIL = [
  ['凛', 'うん、それで', 'smile'], ['凛', 'いいの', 'smile'],
];
const START = 3120;

const br = g.scenes.find(x => x.id === 'c1440');
if (!br || !br.branch || br.branch.flag !== 'close' || br.branch.min !== 1 ||
    br.branch.then !== 'c1441' || br.branch.else !== 'c1449') {
  throw new Error(`c1440 branch mismatch: ${JSON.stringify(br)}`);
}
const tail = g.scenes.find(x => x.id === 'c1448');
if (!tail || tail.name !== '凛' || tail.text !== 'いいのね。' || tail.jump !== 'c1223') {
  throw new Error(`c1448 mismatch: ${JSON.stringify(tail)}`);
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
if (predsBefore.join(',') !== 'c1448,c1456') {
  throw new Error(`c1223 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^c(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= c${START}: ${n.id}`);
}
const checks = [
  ['c1442', '貸してくれた'], ['c1444', '眠れたの'],
  ['c1446', '初めてだった'], ['c1456', 'できるの'],
  ['c1223', '悠太は'], ['c2011', '頼る重さを'],
  ['c2924', '眠れた三十分を'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['許可証', '持ち越', '今夜の分', 'あの夜のいい', '今夜聞きます', 'ずっと頼って', '許可が続いて', '今夜なの', '思いたかった']) {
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
  const hits = { ['c' + START]: new Set(), c1448: new Set(), c1223: new Set() };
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
const isTarget = s => s === 'close=1';
const before = explore();
if (before.hits.c1448.size === 0 || ![...before.hits.c1448].every(isTarget)) {
  throw new Error(`c1448 states before mismatch: ${[...before.hits.c1448]}`);
}
if (![...before.hits.c1223].some(isTarget) || ![...before.hits.c1223].some(s => !isTarget(s))) {
  throw new Error(`c1223 states before mismatch: ${[...before.hits.c1223]}`);
}

g.scenes.find(x => x.id === 'c1448').jump = 'c' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'c' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'c' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'c' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: 'あの夜頼っていいと言えたことを今夜も頼っていい許可証にも、あの夜の「いい」を持ち越して今夜聞かずに済ませる理由にもせず、彼女が自分の言葉で「それでいいの」と言えるよう、今夜の分は今夜聞くための手だった。凛さんは照合表へ目を戻した。', jump: 'c1223' });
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
const expected = predsBefore.filter(id => id !== 'c1448').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`c1223 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted c${START}-${CLOSE} (${ALL.length + 1} nodes), c1448->c${START}, merge c1223; c1448 states=${[...before.hits.c1448].join(' ')}; ends=${[...after.endsReached].join(',')}`);
