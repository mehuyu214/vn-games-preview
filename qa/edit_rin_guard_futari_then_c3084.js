// W2 質的改善：凛編 c1422 guard then 経路の回収台詞
// 「あの日、廊下で真壁先生を追ってくれた。探りを、かわしてくれた。
// 守る側に、回ってくれた。今は二人で、守れるの」への履行欠落解消。
// 二人で守れることを、二人でなければ守れない条件にも、
// 守る側と守られる側を固定することにも、守れない日を後退にもせず、
// 守れる今日は今日の彼女のまま受け取る選び直し c3084 以降を
// この経路だけに挿入し、c1232 へ接続。
// 診断（2026-12-27 04:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なし）と W2 のみで、U 項目は
// すべて完了済みのため W2 を選択。前ラン次回候補の c1422 then 経路
// c1423-c1431 は回収台詞を言い切ったまま c1232 へ直行していた。
// 分岐直前の c2024-c2053 は正面を奪わず半分ずつ守る・支える軸、
// c1354 guard then 経路 c2860-c2878 は守られたのに話せなかったことを
// 埋め合わせにも守りが届かなかった証拠にもしない軸であるのに対し、
// ここでは「今は二人で、守れるの」の扱い——二人で守れることを
// 二人でなければ守れない条件や、守る側・守られる側の固定にせず、
// 守れない日を後退にもしない——という軸が別であることを
// 現行テキストで確認して対象にした（「二人じゃなきゃ」「今日の私なの」
// 「守る側を」「決めずに」「二人で守れる日も」「守れない日も」
// 「これからは二人で」「守りましょう」「二人なら大丈夫」「守れるのは」
// は凛編に未使用）。
// 対応：c1431 の jump を c1232 から新規場面へ付け替え、この経路だけに
// 挿入した（c1422 の branch 自体は不変。else 経路は従来どおり
// c1439 から c1232 へ合流）。新規場面では悠太が「これからは二人で
// 守りましょう」と受け取り、凛が「二人じゃなきゃ守れないの？」と
// 小さく衝突する。悠太は二人なら大丈夫と決めたかったのは俺だと認め、
// 凛の「守れるのは今日の私なの」へ「二人で守れる日も、守れない日も、
// 守る側を決めずに隣にいます」と選び直す。凛は「うん、それでいいの」
// と受ける。地の文で二人で守れることを条件にも固定にも後退にもせず
// c1232 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に c1431 へ到達する状態が
// guard=1 のみ・c1232 へ到達する状態が両経路であること、
// 変更後に新規場面へ到達する状態が同条件のみ・c1232 へ両経路が
// 到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'rin');
if (!g) throw new Error('rin not found');

const LINES = [
  ['', '「あの日、廊下で真壁先生を追ってくれた。探りを、かわしてくれた。守る側に、回ってくれた。今は二人で、守れるの」——凛さんはそう言った。守ってくれた日と、守れる今が、並んでいた。'],
  ['悠太', 'これからは二人で'], ['悠太', '守りましょう'],
  ['凛', '二人じゃなきゃ', 'serious'], ['凛', '守れないの？', 'serious'],
  ['悠太', '二人なら大丈夫と'], ['悠太', '決めたかった'],
  ['悠太', 'のは俺です'],
  ['凛', '守れるのは', 'sad'], ['凛', '今日の私なの', 'sad'],
  ['悠太', '二人で守れる日も'], ['悠太', '守れない日も'],
  ['悠太', '守る側を'], ['悠太', '決めずに'],
  ['悠太', '隣にいます'],
];
const TAIL = [
  ['凛', 'うん、それで', 'smile'], ['凛', 'いいの', 'smile'],
];
const START = 3084;

const br = g.scenes.find(x => x.id === 'c1422');
if (!br || !br.branch || br.branch.flag !== 'guard' || br.branch.min !== 1 ||
    br.branch.then !== 'c1423' || br.branch.else !== 'c1432') {
  throw new Error(`c1422 branch mismatch: ${JSON.stringify(br)}`);
}
const tail = g.scenes.find(x => x.id === 'c1431');
if (!tail || tail.name !== '凛' || tail.text !== '守れるの。' || tail.jump !== 'c1232') {
  throw new Error(`c1431 mismatch: ${JSON.stringify(tail)}`);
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
if (predsBefore.join(',') !== 'c1431,c1439') {
  throw new Error(`c1232 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^c(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= c${START}: ${n.id}`);
}
const checks = [
  ['c1425', '追ってくれた'], ['c1429', '回ってくれた'],
  ['c1439', '続いてるの'], ['c1232', '照合表は半分ずつ'],
  ['c2053', '今は二人で'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['二人じゃなきゃ', '今日の私なの', '守る側を', '決めずに', '二人で守れる日も', '守れない日も', 'これからは二人で', '守りましょう', '二人なら大丈夫', '守れるのは']) {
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
  const hits = { ['c' + START]: new Set(), c1431: new Set(), c1232: new Set() };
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
const isTarget = s => s === 'guard=1';
const before = explore();
if (before.hits.c1431.size === 0 || ![...before.hits.c1431].every(isTarget)) {
  throw new Error(`c1431 states before mismatch: ${[...before.hits.c1431]}`);
}
if (![...before.hits.c1232].some(isTarget) || ![...before.hits.c1232].some(s => !isTarget(s))) {
  throw new Error(`c1232 states before mismatch: ${[...before.hits.c1232]}`);
}

g.scenes.find(x => x.id === 'c1431').jump = 'c' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'c' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'c' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'c' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: '二人で守れることを二人でなければ守れない条件にも、守る側と守られる側を固定することにも、守れない日を後退にもせず、彼女が自分の言葉で「それでいいの」と言えるよう、守れる今日は今日の彼女のまま、守れない日もその日のまま隣にいるための手だった。凛さんはペンを取った。', jump: 'c1232' });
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
const expected = predsBefore.filter(id => id !== 'c1431').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`c1232 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted c${START}-${CLOSE} (${ALL.length + 1} nodes), c1431->c${START}, merge c1232; c1431 states=${[...before.hits.c1431].join(' ')}; ends=${[...after.endsReached].join(',')}`);
