// W2 質的改善：優奈編 invite=1 回収（d1557 branch then、d1558-d1564）の
// 「明日は三人で届けられるの。一人じゃ、言えなかった。」への履行欠落
// 解消。三人で届けられることを三人そろわなければ言えない条件にも、
// 一人じゃ言えなかったことを明日の声の資格の欠如の証明にもせず、
// 言えなかった日はその日のまま、明日の声は彼女の声のままである
// 選び直し d2998-d3017 を invite=1 経路だけに挿入し、合流 d178 へ接続。
// 診断（2026-12-23 01:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）と W2
// （質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を選んだ。
// 前ランの次回候補・優奈編 d1557 invite=1 回収を照合した。回収直前の
// d2195-d2220 で悠太は誘ったことも明日と言ったことも手柄にせず明日の
// 隣で待つと選び直し、d2220 は手柄にせず今夜を閉じもしないための手
// として閉じる。だが invite=1 経路では優奈が「明日は三人で届けられる
// の。一人じゃ、言えなかった。」（d1561-d1564）と言い切ったまま
// d178「配達を翌日に控えた夕方、館長室に全員が集まった」へ直行して
// いた。「一人じゃ、言えなかった」はあの日の事実のはずが、その場で
// 言い直されなければ、明日の声は三人そろわなければ出ないという条件
// や、彼女は一人では言えない人だという証明として閉じてしまう。
// 既存の選び直しとの切り分け：d2195-d2220 が誘いと明日の言葉を手柄に
// しない軸、d2713-d2737 が三人で届ける決定の所有（決めるのは優奈）の
// 軸、d2956-d2976 が三人の日を今夜の二人で閉じず榊さんの場所を消さ
// ない軸であるのに対し、ここでは回収台詞の中身そのもの——三人で
// 届けられることを言える条件にせず、言えなかった日を明日の声の資格
// の欠如にせず、声は彼女の声のままであること——という声の帰属の軸が
// 別であることを現行テキストで確認して対象にした（「言えない人」
// 「三人そろわなければ」「声の資格」「決めつけません」「私の声なの」
// 「三人の隣で」は優奈編に未使用）。
// 対応：d1564 の jump を d178 から新規場面へ付け替え、invite=1 経路
// だけに挿入した（d1557 の branch 自体は不変。invite=0 経路は
// d1565-d1571 から従来どおり d178 へ合流）。新規場面では悠太が
// 「一人じゃ、言えなかったんですね」と受け取り直し、優奈が
// 「言えなかったのは、あの日なの」と小さく衝突する。悠太は三人なら
// 言えると決めていたと認め、優奈の「明日は、明日なの。私の声なの」
// へ「三人の隣で待ちます。言えない人と決めつけません」と選び直す。
// 優奈は「じゃあ、明日は三人で届けるの。声は、私の声なの」と受ける。
// 地の文で三人で届けることを一人では言えない証明にも条件にもしない
// ための手として d178 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で、変更前に d1564 へ到達する
// 状態が invite=1 のみ・d178 へ到達する状態が invite 0/1 であること、
// 変更後に新規場面へ到達する状態が invite=1 のみ・d178 へ両経路が
// 到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const SCENE = [
  ['d2998', '', '「明日は三人で届けられるの。一人じゃ、言えなかった」——優奈さんはそう言った。でもあの日言えなかったことと、明日の声が三人そろわなければ出ないことは、同じではないはずだった。', 'd2999'],
  ['d2999', '悠太', '一人じゃ、', 'd3000'],
  ['d3000', '悠太', '言えなかった', 'd3001'],
  ['d3001', '悠太', 'んですね', 'd3002'],
  ['d3002', '優奈', '言えなかったの', 'd3003', { face: 'sad', char: true }],
  ['d3003', '優奈', 'は、あの日なの', 'd3004', { face: 'sad', char: true }],
  ['d3004', '悠太', '三人なら', 'd3005'],
  ['d3005', '悠太', '言えると', 'd3006'],
  ['d3006', '悠太', '決めてました', 'd3007'],
  ['d3007', '優奈', '明日は、明日なの', 'd3008', { face: 'serious', char: true }],
  ['d3008', '優奈', '私の声なの', 'd3009', { face: 'serious', char: true }],
  ['d3009', '悠太', '三人の隣で', 'd3010'],
  ['d3010', '悠太', '待ちます', 'd3011'],
  ['d3011', '悠太', '言えない人と', 'd3012'],
  ['d3012', '悠太', '決めつけません', 'd3013'],
  ['d3013', '優奈', 'じゃあ、明日は', 'd3014', { face: 'smile', char: true }],
  ['d3014', '優奈', '三人で届けるの', 'd3015', { face: 'smile', char: true }],
  ['d3015', '優奈', '声は、私の', 'd3016', { face: 'smile', char: true }],
  ['d3016', '優奈', '声なの', 'd3017', { face: 'smile', char: true }],
];

const branchNode = g.scenes.find(x => x.id === 'd1557');
if (!branchNode || JSON.stringify(branchNode.branch) !==
    JSON.stringify({ flag: 'invite', min: 1, then: 'd1558', else: 'd1565' })) {
  throw new Error(`d1557 branch mismatch: ${JSON.stringify(branchNode)}`);
}
const tail = g.scenes.find(x => x.id === 'd1564');
if (!tail || tail.name !== '優奈' || tail.text !== '言えなかった。' || tail.jump !== 'd178') {
  throw new Error(`d1564 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('d178').slice().sort().join(',') !== 'd1564,d1571') {
  throw new Error(`d178 predecessors mismatch: ${JSON.stringify(predsOf('d178'))}`);
}
if (predsOf('d1564').join(',') !== 'd1563') {
  throw new Error(`d1564 predecessors mismatch: ${JSON.stringify(predsOf('d1564'))}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^d(\d+)$/);
  if (m && +m[1] >= 2998) throw new Error(`unexpected id >= d2998: ${n.id}`);
}
const checks = [
  ['d1561', '明日は三人で'],
  ['d1562', '届けられるの。'],
  ['d2220', '手柄にせず'],
  ['d2737', '決めるのは私です'],
  ['d2976', '榊さんの場所を消さないための手だった'],
  ['d178', '配達を翌日に控えた夕方'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['言えない人', '三人そろわなければ', '声の資格', '決めつけません', '私の声なの', '三人の隣で']) {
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
  const hits = { d2998: new Set(), d1564: new Set(), d178: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`invite=${f.invite || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
if (before.hits.d1564.size === 0 || ![...before.hits.d1564].every(s => s === 'invite=1')) {
  throw new Error(`d1564 states before mismatch: ${[...before.hits.d1564]}`);
}
if (!before.hits.d178.has('invite=0') || !before.hits.d178.has('invite=1')) {
  throw new Error(`d178 states before mismatch: ${[...before.hits.d178]}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'd1564').jump = 'd2998';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'd3017', name: '', text: '榊さんを誘ったことを、「明日は三人で届けられるの」で三人そろわなければ言えない条件にしたことにも、「一人じゃ、言えなかった」であの日の言えなさを明日の声の資格の欠如にしたことにもせず、彼女が自分の言葉で「声は、私の声なの」と言える明日が三人の同席の成果にされず、「言えなかった」と後で読まれる証明にもされず、言えなかった日はその日のまま、明日の声は彼女の声のままであるよう、三人で届けることを一人では言えない証明にも条件にもしないための手だった。配達を翌日に控えた夕方の光の中で、優奈さんはまっすぐ前を見た。', jump: 'd178' });

const after = explore();
if (![...after.hits.d2998].every(s => s === 'invite=1') || after.hits.d2998.size === 0) {
  throw new Error(`d2998 states mismatch: ${[...after.hits.d2998]}`);
}
if (!after.hits.d178.has('invite=0') || !after.hits.d178.has('invite=1')) {
  throw new Error(`d178 merge mismatch: ${[...after.hits.d178]}`);
}
if ([...after.endsReached].sort().join(',') !== 'd270,d282') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('d178').slice().sort().join(',') !== 'd1571,d3017') {
  throw new Error(`d178 predecessors after edit mismatch: ${JSON.stringify(predsOf('d178'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted d2998-d3017 (${SCENE.length + 1} nodes), d1564->d2998, merge d178; ends=${[...after.endsReached].join(',')}`);
