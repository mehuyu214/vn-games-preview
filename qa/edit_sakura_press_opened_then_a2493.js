// W2 質的改善：桜編 a990 press 回収 then 経路（press>=1、a991-a998）の
// 「中止の理由、追ってくれたね。平らな声を、見逃さなかった。個展は、
// 開けたよ。でも本当のことは、まだ言えないの。ごめんね、悠太」への
// 履行欠落解消。理由を追って見逃さなかったことを個展を開けた証明にも、
// 言えないことを謝る理由にもせず、開けたのは私の手である選び直し
// a2493-a2517 を then 経路だけに挿入し、a286 へ接続。
// 診断（2026-12-24 21:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）と
// W2（質的改善の継続）のみで、U 項目はすべて完了済みのため W2 を
// 選んだ。前ランの次回候補（a973・e1006 は合流直後に受け取りあり、
// e1074 は独白）を避け、全作品の回収分岐を再照合した結果、桜 a990
// press then 経路は回収台詞から藤堂の礼の場面 a286 へ直行し、
// 「個展は、開けたよ」自体への現在場面の受け取りが無かった。
// 既存の選び直しとの切り分け：分岐直前の a1480 が開けた個展を真実の
// 見返りにせず言えないことも受け取る軸、a871 press 回収 then 側の
// a2273 以降が言える日も言えない日も私の声である軸であるのに対し、
// ここでは開ける手の所有——追って見逃さなかったことではなく、
// 個展を開けたのは彼女の手である——という軸が別であることを
// 現行テキストで確認して対象にした（「開けたのは」「私が開けた」
// 「個展を開けた」「見逃さなかったのは」「開ける手は」「私の手で開」
// は桜編に未使用）。
// 対応：a998 の jump を a286 から新規場面へ付け替え、then 経路だけに
// 挿入した（a990 の branch 自体は不変。else 経路は a1006 から
// 従来どおり a286 へ合流）。
// 新規場面では悠太が「追ったから個展が開けたと思いたいです」と
// 受け取り直し、さくらが「開けたのは私だよ」と小さく衝突する。
// 悠太は見逃さなかったことも開けた理由にしたい気持ちを認め、
// さくらの「追ってくれた日も開ける手は私の手だよ」へ「追ったことは
// 開けた証明にしません。言えないことも謝る理由にしません」と
// 選び直す。さくらは「じゃあ、開けた日も言えない日も私の手でいいの」
// と受ける。地の文で見逃さなかったことを開けた理由にも言えないことを
// 謝る理由にもせず開ける手が彼女のままであるよう a286 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で、変更前に a998 へ到達する
// 状態が press>=1 のみ・a286 へ到達する状態が press 両型であること、
// 変更後に新規場面へ到達する状態が press>=1 のみ・a286 へ両経路が
// 到達すること・両ED（a297／a527）到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'sakura');
if (!g) throw new Error('sakura not found');

const LINES = [
  ['', '「中止の理由、追ってくれたね。平らな声を、見逃さなかった。個展は、開けたよ。でも本当のことは、まだ言えないの。ごめんね、悠太」——さくらはそう言った。でも理由を追ったことと、個展を開けたことは、同じではなかった。'],
  ['悠太', '追ったから'],
  ['悠太', '個展が'],
  ['悠太', '開けたと'],
  ['悠太', '思いたいです'],
  ['さくら', '開けたのは', 'serious'],
  ['さくら', '私だよ', 'serious'],
  ['悠太', '見逃さなかった'],
  ['悠太', 'ことも'],
  ['悠太', '開けた理由に'],
  ['悠太', 'したいです'],
  ['さくら', '追ってくれた日も', 'serious'],
  ['さくら', '開ける手は', 'serious'],
  ['さくら', '私の手だよ', 'serious'],
  ['悠太', '追ったことは'],
  ['悠太', '開けた証明に'],
  ['悠太', 'しません'],
  ['悠太', '言えないことも'],
  ['悠太', '謝る理由に'],
  ['悠太', 'しません'],
  ['さくら', 'じゃあ、開けた', 'smile'],
  ['さくら', '日も言えない', 'smile'],
  ['さくら', '日も私の手で', 'smile'],
  ['さくら', 'いいの', 'smile'],
];
const START = 2493;
const CLOSING_ID = 'a' + (START + LINES.length);

const branchNode = g.scenes.find(x => x.id === 'a990');
if (!branchNode || JSON.stringify(branchNode.branch) !==
    JSON.stringify({ flag: 'press', min: 1, then: 'a991', else: 'a999' })) {
  throw new Error(`a990 branch mismatch: ${JSON.stringify(branchNode)}`);
}
const tail = g.scenes.find(x => x.id === 'a998');
if (!tail || tail.name !== 'さくら' || tail.text !== 'ごめんね、悠太。' || tail.jump !== 'a286') {
  throw new Error(`a998 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('a286').slice().sort().join(',') !== 'a1006,a998') {
  throw new Error(`a286 predecessors mismatch: ${JSON.stringify(predsOf('a286'))}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^a(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= a${START}: ${n.id}`);
}
const checks = [
  ['a992', '追ってくれたね'],
  ['a994', '見逃さなかった'],
  ['a995', '個展は、開けたよ'],
  ['a286', '先日は'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['開けたのは', '私が開けた', '個展を開けた', '見逃さなかったのは', '開ける手は', '私の手で開']) {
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
  const hits = { ['a' + START]: new Set(), a998: new Set(), a286: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`press=${f.press || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
if (before.hits.a998.size === 0 || ![...before.hits.a998].every(s => +s.split('=')[1] >= 1)) {
  throw new Error(`a998 states before mismatch: ${[...before.hits.a998]}`);
}
if (![...before.hits.a286].some(s => +s.split('=')[1] >= 1) ||
    ![...before.hits.a286].some(s => +s.split('=')[1] < 1)) {
  throw new Error(`a286 states before mismatch: ${[...before.hits.a286]}`);
}
LINES.forEach(([name, text], i) => {
  const id = 'a' + (START + i);
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
});

g.scenes.find(x => x.id === 'a998').jump = 'a' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'a' + (START + i);
  const jump = 'a' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
g.scenes.push({ id: CLOSING_ID, name: '', text: '中止の理由を追って平らな声を見逃さなかったことを、「個展は、開けたよ」で個展を開けた証明にせず、追ったから開けたと思いたい気持ちを彼女の手で帳消しにもせず、彼女が自分の言葉で「開けた日も言えない日も私の手でいいの」と言える開ける手が彼女のままであるよう、見逃さなかったことを開けた理由にも、本当のことが言えないことを謝る理由にもしないための手だった。さくらは壁の写真から、静かに目を離した。', jump: 'a286' });
const after = explore();
const startHits = after.hits['a' + START];
if (![...startHits].every(s => +s.split('=')[1] >= 1) || startHits.size === 0) {
  throw new Error(`a${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.a286].some(s => +s.split('=')[1] >= 1) ||
    ![...after.hits.a286].some(s => +s.split('=')[1] < 1)) {
  throw new Error(`a286 merge mismatch: ${[...after.hits.a286]}`);
}
if ([...after.endsReached].sort().join(',') !== 'a297,a527') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('a286').slice().sort().join(',') !== 'a1006,' + CLOSING_ID) {
  throw new Error(`a286 predecessors after edit mismatch: ${JSON.stringify(predsOf('a286'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted a${START}-${CLOSING_ID} (${LINES.length + 1} nodes), a998->a${START}, merge a286; ends=${[...after.endsReached].join(',')}`);
