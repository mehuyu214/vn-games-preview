// W2 質的改善：桜編 a1069 todo then 経路の回収台詞
// 「あの日、藤堂さんを追ってくれた。真意を、聞いてくれたの。
// あの人の怯えも、知れたの。だから、今日を迎えられたの」への
// 履行欠落解消。今日を迎えられたことを明日も迎えられなければ
// ならない約束にも、迎えられない日を今日の否定にもせず、
// 迎えられた今日は今日の彼女のまま受け取る選び直し a2787 以降を
// この経路だけに挿入し、a226 へ接続。
// 診断（2026-12-27 10:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なし）と W2 のみで、U 項目は
// すべて完了済みのため W2 を選択。全作品の回収分岐を再照合した結果、
// 桜編 a1069 の両経路は回収台詞を言い切ったまま a226 へ直行しており、
// 対応済みの回収型が入っていない経路として対象にした。
// 分岐直前の a1511 は個展・謝罪をあの日が正しかった証明にせず
// 「よかった」の安心で今日を閉じない軸であるのに対し、ここでは
// 「今日を迎えられたの」の扱い——迎えられた今日を明日への約束にも、
// 迎えられない日を今日の否定にもしない——という軸が別であることを
// 現行テキストで確認した（「迎えられたなら」「明日も迎え」
// 「迎えられなきゃ」「迎えられない日」「今日の私なの」
// 「約束にしません」「迎えられた日も」「今日は今日」は桜編に未使用）。
// 対応：a1077 の jump を a226 から新規場面へ付け替え、この経路だけに
// 挿入した（a1069 の branch 自体は不変。else 経路は従来どおり
// a1083 から a226 へ合流）。新規場面では悠太が「迎えられたなら
// 明日も大丈夫ですね」と受け取り、さくらが「明日も迎えられなきゃ
// いけないの？」と小さく衝突する。悠太は迎えられた今日を明日の
// 約束にしたかったのは俺だと認め、さくらの「迎えられたのは
// 今日の私なの」へ「迎えられた日も、迎えられない日も、
// 約束にしません。今日は今日のまま受け取ります」と選び直し、
// さくらは「うん、それでいいの」と受ける。地の文で迎えられた今日を
// 約束にも証明にもせず a226 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に a1077 へ到達する状態が
// todo>=1 のみ・a226 へ到達する状態が両経路であること、
// 変更後に新規場面へ到達する状態が同条件のみ・a226 へ両経路が
// 到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'sakura');
if (!g) throw new Error('sakura not found');

const LINES = [
  ['', '「あの日、藤堂さんを追ってくれた。真意を、聞いてくれたの。あの人の怯えも、知れたの。だから、今日を迎えられたの」——さくらはそう言った。怯えを知れた日と、今日を迎えられた今日が、並んでいた。'],
  ['悠太', '迎えられたなら'], ['悠太', '明日も大丈夫'],
  ['悠太', 'ですね'],
  ['さくら', '明日も迎え', 'serious'], ['さくら', 'られなきゃ', 'serious'],
  ['さくら', 'いけないの？', 'serious'],
  ['悠太', '迎えられた今日を'], ['悠太', '明日の約束に'],
  ['悠太', 'したかったのは'], ['悠太', '俺です'],
  ['さくら', '迎えられたのは', 'sad'], ['さくら', '今日の私', 'sad'],
  ['さくら', 'なの', 'sad'],
  ['悠太', '迎えられた日も'], ['悠太', '迎えられない日も'],
  ['悠太', '約束にしません'], ['悠太', '今日は今日の'],
  ['悠太', 'まま受け取ります'],
];
const TAIL = [
  ['さくら', 'うん、それで', 'smile'], ['さくら', 'いいの', 'smile'],
];
const START = 2787;

const br = g.scenes.find(x => x.id === 'a1069');
if (!br || !br.branch || br.branch.flag !== 'todo' || br.branch.min !== 1 ||
    br.branch.then !== 'a1070' || br.branch.else !== 'a1078') {
  throw new Error(`a1069 branch mismatch: ${JSON.stringify(br)}`);
}
const tail = g.scenes.find(x => x.id === 'a1077');
if (!tail || tail.name !== 'さくら' || tail.text !== '迎えられたの。' || tail.jump !== 'a226') {
  throw new Error(`a1077 mismatch: ${JSON.stringify(tail)}`);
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
const predsBefore = predsOf('a226').slice().sort();
if (predsBefore.join(',') !== 'a1077,a1083') {
  throw new Error(`a226 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^a(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= a${START}: ${n.id}`);
}
const checks = [
  ['a1070', '藤堂さんを'], ['a1076', 'だから、今日を'],
  ['a226', 'よかった'], ['a1511', '正しかった証明にせず'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['迎えられたなら', '明日も迎え', '迎えられなきゃ', '迎えられない日', '今日の私なの', '約束にしません', '迎えられた日も', '今日は今日']) {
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
  const hits = { ['a' + START]: new Set(), a1077: new Set(), a226: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`todo=${f.todo || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const isTarget = s => parseInt(s.split('=')[1], 10) >= 1;
const before = explore();
if (before.hits.a1077.size === 0 || ![...before.hits.a1077].every(isTarget)) {
  throw new Error(`a1077 states before mismatch: ${[...before.hits.a1077]}`);
}
if (![...before.hits.a226].some(isTarget) || ![...before.hits.a226].some(s => !isTarget(s))) {
  throw new Error(`a226 states before mismatch: ${[...before.hits.a226]}`);
}

g.scenes.find(x => x.id === 'a1077').jump = 'a' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'a' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'a' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'a' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: '今日を迎えられたことを明日も迎えられなければならない約束にも、迎えられない日を今日の否定にも、怯えを知れた日を迎えられたことの証明にもせず、彼女が自分の言葉で「それでいいの」と言えるよう、迎えられた今日は今日の彼女のまま受け取るための手だった。さくらは静かに息を吐いた。', jump: 'a226' });
const after = explore();
const startHits = after.hits['a' + START];
if (startHits.size === 0 || ![...startHits].every(isTarget)) {
  throw new Error(`a${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.a226].some(isTarget) || ![...after.hits.a226].some(s => !isTarget(s))) {
  throw new Error(`a226 merge mismatch: ${[...after.hits.a226]}`);
}
if ([...after.endsReached].sort().join(',') !== 'a297,a527') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('a226').slice().sort();
const expected = predsBefore.filter(id => id !== 'a1077').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`a226 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted a${START}-${CLOSE} (${ALL.length + 1} nodes), a1077->a${START}, merge a226; a1077 states=${[...before.hits.a1077].join(' ')}; ends=${[...after.endsReached].join(',')}`);
