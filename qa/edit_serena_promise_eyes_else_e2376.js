// W2 質的改善：セレナ編 e982 promise 回収 else 経路（promise<1、e991-e998）の
// 「昨夜は、よろしくお願いします、でしたわね。でも今日の先生の目は、
// 嘘がありません。信じられますわ」への履行欠落解消。
// 今日の目に嘘が無いことを信じられる資格の証明にも、目が揺れる日を
// 信じることへの反証にもせず、揺れる日も信じることは彼女のままである
// 選び直し e2376-e2392 を else 経路だけに挿入し、e240 へ接続。
// 診断（2026-12-24 14:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）と W2
// （質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を選んだ。
// 前ランの次回候補（桜 a916／a942／a959／a973、セレナ e905／e918／e936／
// e951／e982）を再照合した。桜 a916 は直前 a1699-a1736 と合流後
// a1306-a1336、セレナ e905／e918／e936／e951 は合流後の選び直し、
// e982 then 経路は直前 e1605-e1640 が約束を判定の支えとして請求しない
// 軸を担うが、else 経路の「先生の目は、嘘がありません。信じられますわ」
// 自体への受け取りは現在場面に無かった。目に嘘が無いことが信じられる
// 資格の証明になり、目が揺れる日が信じることへの反証になる帰属が、
// その場で言い直されていなかった。
// 既存の選び直しとの切り分け：e1605 以降が約束の請求化の拒否、
// e2262 が無難な返事を後で読まれる手にしない軸であるのに対し、ここでは
// 揺れる日の所有——目が揺れる日があっても信じることは彼女のままで
// 言えること——という軸が別であることを現行テキストで確認して対象に
// した（「目が揺れ」「揺れる日」「信じることは」「目を証拠」
// 「信じられる日」「揺れても」はセレナ編に未使用）。
// 対応：e998 の jump を e240 から新規場面へ付け替え、else 経路だけに
// 挿入した（e982 の branch 自体は不変。then 経路は従来どおり
// e990 から e240 へ合流）。
// 新規場面では悠太が「目を証拠だと決めたいです」と受け取り直し、
// セレナが「目は嘘がありませんわ」と小さく衝突する。悠太は
// 保証がほしい気持ちを認め、セレナの「目が揺れる日も信じますわ」へ
// 「揺れる日を消す信じ方ではありません」と選び直す。セレナは
// 「じゃあ、揺れる日も信じることは私ですわね」と受ける。
// 地の文で目に嘘が無いことを信じられる資格の証明にも今信じられることを
// その支払いの証明にもせず信じることが彼女のままであるよう
// e240「この鍵は、先生の」へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で、変更前に e998 へ到達する
// 状態が promise<1 のみ・e240 へ到達する状態が promise 両型であること、
// 変更後に新規場面へ到達する状態が promise<1 のみ・e240 へ両経路が
// 到達すること・両ED（e455／e560）到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'serena');
if (!g) throw new Error('serena not found');

const SCENE = [
  ['e2376', '', '「でも今日の先生の目は、嘘がありません。信じられますわ」——セレナはそう言った。でも目に嘘が無いことと、目が揺れる日が無いことは、同じではなかった。', 'e2377'],
  ['e2377', '悠太', '目を証拠だと', 'e2378'],
  ['e2378', '悠太', '決めたいです', 'e2379'],
  ['e2379', 'セレナ', '目は嘘が', 'e2380', { face: 'serious', char: true }],
  ['e2380', 'セレナ', 'ありませんわ', 'e2381', { face: 'serious', char: true }],
  ['e2381', '悠太', '保証がほしいと', 'e2382'],
  ['e2382', '悠太', '思っています', 'e2383'],
  ['e2383', 'セレナ', '目が揺れる日も', 'e2384', { face: 'serious', char: true }],
  ['e2384', 'セレナ', '信じますわ', 'e2385', { face: 'serious', char: true }],
  ['e2385', '悠太', '揺れる日を消す', 'e2386'],
  ['e2386', '悠太', '信じ方では', 'e2387'],
  ['e2387', '悠太', 'ありません', 'e2388'],
  ['e2388', 'セレナ', 'じゃあ、', 'e2389', { face: 'smile', char: true }],
  ['e2389', 'セレナ', '揺れる日も', 'e2390', { face: 'smile', char: true }],
  ['e2390', 'セレナ', '信じることは', 'e2391', { face: 'smile', char: true }],
  ['e2391', 'セレナ', '私ですわね', 'e2392', { face: 'smile', char: true }],
];

const branchNode = g.scenes.find(x => x.id === 'e982');
if (!branchNode || JSON.stringify(branchNode.branch) !==
    JSON.stringify({ flag: 'promise', min: 1, then: 'e983', else: 'e991' })) {
  throw new Error(`e982 branch mismatch: ${JSON.stringify(branchNode)}`);
}
const tail = g.scenes.find(x => x.id === 'e998');
if (!tail || tail.name !== 'セレナ' || tail.text !== '信じられますわ。' || tail.jump !== 'e240') {
  throw new Error(`e998 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('e240').slice().sort().join(',') !== 'e990,e998') {
  throw new Error(`e240 predecessors mismatch: ${JSON.stringify(predsOf('e240'))}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^e(\d+)$/);
  if (m && +m[1] >= 2376) throw new Error(`unexpected id >= e2376: ${n.id}`);
}
const checks = [
  ['e990', '支えましたわ'],
  ['e996', '先生の目は'],
  ['e997', '嘘がありません'],
  ['e240', 'この鍵は'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['目が揺れ', '揺れる日', '信じることは', '目を証拠', '信じられる日', '揺れても']) {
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
  const hits = { e2376: new Set(), e998: new Set(), e240: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`promise=${f.promise || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
if (before.hits.e998.size === 0 || ![...before.hits.e998].every(s => +s.split('=')[1] < 1)) {
  throw new Error(`e998 states before mismatch: ${[...before.hits.e998]}`);
}
if (![...before.hits.e240].some(s => +s.split('=')[1] >= 1) ||
    ![...before.hits.e240].some(s => +s.split('=')[1] < 1)) {
  throw new Error(`e240 states before mismatch: ${[...before.hits.e240]}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'e998').jump = 'e2376';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'e2392', name: '', text: '今日の先生の目は嘘がありませんと言ったことを、「信じられますわ」で目が信じられる資格の証明にせず、目を証拠だと決めたい気持ちを彼女の揺れる日で帳消しにもせず、彼女が自分の言葉で「揺れる日も信じることは私ですわね」と言える信じることが彼女のままであるよう、目に嘘が無いことを信じられる資格の証明にも、今信じられることを揺れる日を消した支払いの証明にもしないための手だった。セレナは鍵を、両手で差し出した。', jump: 'e240' });
const after = explore();
if (![...after.hits.e2376].every(s => +s.split('=')[1] < 1) || after.hits.e2376.size === 0) {
  throw new Error(`e2376 states mismatch: ${[...after.hits.e2376]}`);
}
if (![...after.hits.e240].some(s => +s.split('=')[1] >= 1) ||
    ![...after.hits.e240].some(s => +s.split('=')[1] < 1)) {
  throw new Error(`e240 merge mismatch: ${[...after.hits.e240]}`);
}
if ([...after.endsReached].sort().join(',') !== 'e455,e560') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('e240').slice().sort().join(',') !== 'e2392,e990') {
  throw new Error(`e240 predecessors after edit mismatch: ${JSON.stringify(predsOf('e240'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted e2376-e2392 (${SCENE.length + 1} nodes), e998->e2376, merge e240; ends=${[...after.endsReached].join(',')}`);
