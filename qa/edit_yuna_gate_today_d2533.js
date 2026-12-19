// W2 質的改善：優奈編判定ゲート直前（courage回収の両尾 d1591／d1597
// 「今日、届けたいの。」「まだ準備が要るの。」の直後・判定ゲート
// d235 の直前）に、届けたいと言ってもらえたら今日告白がもらえると
// 決めたい気持ちと準備が要るなら今日は片付けだけで終わりにする
// 逃げへのすれ違いと、今日を彼女の言葉の約束にしない選び直し
// d2533-d2571 の挿入
// 診断（2026-12-19 20:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）
// と W2（質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を
// 選んだ。前ランで凛編判定ゲート c228／c229 が対応済みとなり、
// 次回候補として挙がっていた残る判定ゲート直前の薄い場面
// （優奈編 d235、セレナ編 e235、美咲編 b213-b217）を照合した。
// 優奈編 d235（courage 判定）は、直前の選び直し d2494 が祖母の
// 届いた結果で今日を決めない軸であり、GOOD 側 d2025 が彼女の
// 告白を半世紀の物語の結末にしない軸であり、NORMAL 側 d1991 が
// 押す／見守るを祖母の続きにも本の後ろの隠れ場所にもしない軸で
// あり、d2532 が別れ際のありがとうを今日の精算にしない軸である
// のに対し、ここでは彼女自身の「今日」という言葉そのものを
// 今日告白がもらえる約束として先取りするかどうかという今日の
// 帰属の軸が別であることを現行テキストで確認して対象にした
// （「先取り」「今日の約束」「言葉の約束」は優奈編に未使用）。
// 現在場面では courage 回収の両尾 d1591／d1597「今日、届けたいの。」
// 「まだ準備が要るの。」から判定ゲート d235 へ直行し、GOOD は
// d236「閉館後。片付けを終えた書庫で、優奈さんが俺の袖を小さく
// 掴んだ」、NORMAL は d271「閉館後。片付けを終えた書庫で、優奈さんは
// 修理台の本を一冊ずつ棚に戻した」へ跳んでいた。だが現在場面で
// 「今日、届けたいの」は彼女が自分の言葉で言った今日の言葉であり、
// 届けたいと言ってもらえたなら今日告白がもらえると決めて彼女の
// 「今日」を今日の約束にせず、準備が要るなら今日は片付けだけで
// 終わりにして閉館後の言葉を受け取る場面を避けもせず、彼女が
// 自分の言葉で今日を決められるよう今日を彼女の言葉の約束にしない
// ための手だったと選び直した場面を経ていないため、「今日、
// 届けたいの」「まだ準備が要るの」という彼女自身の今日の言葉の
// 帰属が薄く、閉館後の書庫で彼女が袖を掴む場面も本を棚に戻す
// 場面も、今日を約束にしない者同士の続きとしての接続が弱かった。
// 対応：courage 回収の両尾 d1591／d1597 の直後・判定ゲート d235 の
// 直前に同じカウンターの続きとして挿入した。悠太は「届けたいと
// 言ってもらえたら、今日、告白がもらえると決めたいです。でも、
// それは今日を約束として先取りしたいだけかもしれません」と先取り
// したい気持ちを口にするが、優奈は「今日という日を、今日の約束に
// しないで」と小さく衝突する。悠太は「準備が要るなら今日は片付けで
// 終わりにすれば楽です」と逃げの正体を認め、優奈は「届けたい日も、
// 準備が要る日も今日なの。でも約束にされたら、今日が告白の約束に
// なるの」と本音を口にする。悠太は「聞くなら、約束にせず今日の
// 言葉で聞きます。待つなら、片付けで流さず隣で待ちます」と
// 向き合い方を選び直し、優奈は「約束か、今日の言葉か。どちらも、
// 私の今日ね」と受けて、悠太「はい。今日は優奈さんの言葉です」と
// 返し、地の文「あの決断が背中を押したことも、作戦を練ろうと言った
// ことも、彼女が自分の言葉で『私の言葉も、今日、届けたいの』
// 『私の言葉は、まだ準備が要るの』と言える今日の約束にせず、準備が
// 要るなら今日は片付けだけで終わりにして閉館後の言葉を受け取る
// 場面を避けもせず、彼女が自分の言葉で今日を決められるよう、今日を
// 彼女の言葉の約束にしないための手だった。優奈さんはカウンターの
// 向こうで、小さく息を吐いた」で判定ゲート d235 へ接続した。二つの
// 回収型が先取りしたい気持ちと片付けで流す逃げを引っ込めた後の
// 彼女自身の今日の言葉として読めるようになり、GOOD の書庫で彼女が
// 袖を掴んで「今日中に、言います」と言う場面も NORMAL の書庫で
// 言葉が喉の奥に閉じられたままになる場面も、今日を約束にしない者
// 同士の続きとして地続きになった。判定条件・既存セーブ互換は
// 不変、台詞は9字以内、ノードID不変、全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で挿入点の両尾への到達状態で
// courage の両型とも到達可能であることを検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const SCENE = [
  ['d2533', '', '「私の言葉も、今日、届けたいの」「私の言葉は、まだ準備が要るの」——優奈さんはそう言った。届けたいと言ってもらえたなら、今日、告白がもらえると決めたくなった。それは、彼女の「今日」を今日の約束として先取りすることだ。逆に準備が要るなら今日は片付けだけで終わりにすれば、閉館後の言葉を受け取る場面を避けてしまう。どちらも、彼女が自分の言葉で今日を決めるためのものではない。', 'd2534'],
  ['d2534', '悠太', '届けたいと', 'd2535'],
  ['d2535', '悠太', '言ってもらえたら', 'd2536'],
  ['d2536', '悠太', '今日、告白が', 'd2537'],
  ['d2537', '悠太', 'もらえると', 'd2538'],
  ['d2538', '悠太', '決めたいです', 'd2539'],
  ['d2539', '悠太', 'でも、それは', 'd2540'],
  ['d2540', '悠太', '今日を約束として', 'd2541'],
  ['d2541', '悠太', '先取りしたいだけ', 'd2542'],
  ['d2542', '悠太', 'かもしれません', 'd2543'],
  ['d2543', '優奈', '今日という日を、', 'd2544'],
  ['d2544', '優奈', '今日の約束に', 'd2545'],
  ['d2545', '優奈', 'しないで', 'd2546'],
  ['d2546', '悠太', '準備が要るなら', 'd2547'],
  ['d2547', '悠太', '今日は片付けで', 'd2548'],
  ['d2548', '悠太', '終わりにすれば', 'd2549'],
  ['d2549', '悠太', '楽です', 'd2550'],
  ['d2550', '優奈', '届けたい日も、', 'd2551'],
  ['d2551', '優奈', '準備が要る日も', 'd2552'],
  ['d2552', '優奈', '今日なの', 'd2553'],
  ['d2553', '優奈', 'でも約束に', 'd2554'],
  ['d2554', '優奈', 'されたら、', 'd2555'],
  ['d2555', '優奈', '今日が告白の', 'd2556'],
  ['d2556', '優奈', '約束になるの', 'd2557'],
  ['d2557', '悠太', '聞くなら、', 'd2558'],
  ['d2558', '悠太', '約束にせず', 'd2559'],
  ['d2559', '悠太', '今日の言葉で', 'd2560'],
  ['d2560', '悠太', '聞きます', 'd2561'],
  ['d2561', '悠太', '待つなら、', 'd2562'],
  ['d2562', '悠太', '片付けで流さず', 'd2563'],
  ['d2563', '悠太', '隣で待ちます', 'd2564'],
  ['d2564', '優奈', '約束か、', 'd2565'],
  ['d2565', '優奈', '今日の言葉か', 'd2566'],
  ['d2566', '優奈', 'どちらも、', 'd2567'],
  ['d2567', '優奈', '私の今日ね', 'd2568'],
  ['d2568', '悠太', 'はい。今日は', 'd2569'],
  ['d2569', '悠太', '優奈さんの', 'd2570'],
  ['d2570', '悠太', '言葉です', 'd2571'],
];

// 判定ゲート：d235 courage 3以上で d236、他は d271
const gg = g.scenes.find(x => x.id === 'd235');
if (!gg || JSON.stringify(gg.branch) !== JSON.stringify({ flag: 'courage', min: 3, then: 'd236', else: 'd271' })) {
  throw new Error(`d235 branch mismatch: ${JSON.stringify(gg && gg.branch)}`);
}
// courage 回収ゲート：d1585 courage 3以上で d1586、他は d1592
const rg = g.scenes.find(x => x.id === 'd1585');
if (!rg || JSON.stringify(rg.branch) !== JSON.stringify({ flag: 'courage', min: 3, then: 'd1586', else: 'd1592' })) {
  throw new Error(`d1585 branch mismatch: ${JSON.stringify(rg && rg.branch)}`);
}
const courageSide = g.scenes.find(x => x.id === 'd1586');
if (!courageSide || courageSide.name !== '優奈' || courageSide.text !== 'あの決断が、') {
  throw new Error(`d1586 mismatch: ${JSON.stringify(courageSide)}`);
}
const courageTail = g.scenes.find(x => x.id === 'd1591');
if (!courageTail || courageTail.name !== '優奈' || courageTail.text !== '今日、届けたいの。' || courageTail.jump !== 'd235') {
  throw new Error(`d1591 mismatch: ${JSON.stringify(courageTail)}`);
}
const planSide = g.scenes.find(x => x.id === 'd1592');
if (!planSide || planSide.name !== '優奈' || planSide.text !== '作戦を練ろうと') {
  throw new Error(`d1592 mismatch: ${JSON.stringify(planSide)}`);
}
const planTail = g.scenes.find(x => x.id === 'd1597');
if (!planTail || planTail.name !== '優奈' || planTail.text !== 'まだ準備が要るの。' || planTail.jump !== 'd235') {
  throw new Error(`d1597 mismatch: ${JSON.stringify(planTail)}`);
}
const a0 = g.scenes.find(x => x.id === 'd2494');
if (!a0 || a0.jump !== 'd1585' || !(a0.text || '').includes('祖母の届いた結果で彼女の今日を決めないための手だった')) {
  throw new Error(`d2494 mismatch: ${JSON.stringify(a0)}`);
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
if (predsOf('d235').sort().join(',') !== 'd1591,d1597') {
  throw new Error(`d235 predecessors mismatch: ${JSON.stringify(predsOf('d235'))}`);
}
// 新規ID帯：d2532 が優奈編末尾、d2533 以降は未使用
const last = g.scenes.find(x => x.id === 'd2532');
if (!last) throw new Error('d2532 missing');
for (const n of g.scenes) {
  const m = n.id.match(/^d(\d+)$/);
  if (m && +m[1] >= 2533) throw new Error(`unexpected id >= d2533: ${n.id}`);
}
// 前提：回収二型、既存の選び直し軸
const checks = [
  ['d1590', '私の言葉も、'],
  ['d1596', '私の言葉は、'],
  ['d2494', '祖母の届いた結果で彼女の今日を決めないための手だった'],
  ['d2025', '彼女の言葉を半世紀の物語の結末にせず'],
  ['d1991', '祖母の続きにせず本の後ろに隠れず'],
  ['d2532', '別れ際のありがとうを今日の精算にしないための手だった'],
  ['d236', '祖母の勇気の残り半分を'],
  ['d271', '今日も喉の奥で'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：courage の設定箇所は選択肢 d29／d60／d158／d203 のみ
let courageSetters = 0;
const setterNodes = new Set();
for (const n of g.scenes) {
  if (n.set && ('courage' in n.set)) throw new Error(`unexpected node setter: ${n.id}`);
  if (!n.choice) continue;
  for (const c of n.choice) {
    if (c.set && 'courage' in c.set) {
      courageSetters++;
      setterNodes.add(n.id);
    }
  }
}
if (courageSetters !== 4 || [...setterNodes].sort().join(',') !== 'd158,d203,d29,d60') {
  throw new Error(`courage setters mismatch: count=${courageSetters} nodes=${[...setterNodes]}`);
}
// 前提：現行テキストに新規フレーズは 0 件（「言ってもらえたら」
// 「もらえると」「しないで」「楽です」「されたら、」「聞くなら、」
// 「待つなら、」「どちらも、」「はい。今日は」「優奈さんの」
// 「言葉です」「準備が要るなら」「今日なの」は既存選び直し・回収に
// ある汎用断片のため対象外）
for (const ph of ['先取り', '今日の約束', '言葉の約束', '約束にしない', '届けたいと', '今日、告白が', '決めたいです', '今日を約束として', '先取りしたいだけ', '今日という日を、', '今日の約束に', '今日は片付けで', '終わりにすれば', '届けたい日も、', '準備が要る日も', 'でも約束に', '今日が告白の', '約束になるの', '約束にせず', '片付けで流さず', '約束か、', '今日の言葉か', '私の今日ね', '今日の約束として先取り', '閉館後の言葉を受け取る', '彼女が自分の言葉で今日を決め', '今日を彼女の言葉の約束にしないための手だった', '今日の約束にせず', '片付けだけで終わりにして', '今日を決めるためのものではない']) {
  if (g.scenes.some(n => (n.text || '').includes(ph))) throw new Error(`unexpected existing text: ${ph}`);
}
// フラグ付き状態探索（end ノードで停止）：挿入点の両尾への到達
// 状態で courage の両型とも到達可能であること
const byId = {};
g.scenes.forEach((n, i) => { byId[n.id] = { n, i }; });
function nxts(n, flags) {
  if (n.end) return [];
  if (n.choice) return n.choice.map(c => [c.jump, { ...flags, ...(c.set || {}) }]);
  if (n.branch) return [[(flags[n.branch.flag] || 0) >= n.branch.min ? n.branch.then : n.branch.else, flags]];
  if (n.jump) return [[n.jump, flags]];
  const i = byId[n.id].i;
  return g.scenes[i + 1] ? [[g.scenes[i + 1].id, flags]] : [];
}
const seen = new Set();
const q = [[g.scenes[0].id, {}]];
let hits = 0;
const combos = new Set();
const endsReached = new Set();
while (q.length) {
  const [id, f] = q.shift();
  const key = id + '|' + JSON.stringify(f);
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'd1591' || id === 'd1597') {
    hits++;
    combos.add(`${id}:courage${f.courage || 0}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  if (entry.n.end) endsReached.add(id);
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
}
if (!hits) throw new Error('anchors d1591/d1597 unreachable');
if ([...combos].sort().join(',') !== 'd1591:courage3,d1597:courage0,d1597:courage1,d1597:courage2') throw new Error(`courage combos mismatch: ${[...combos]}`);
if ([...endsReached].sort().join(',') !== 'd270,d282') throw new Error(`ends mismatch: ${[...endsReached]}`);
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'd1591').jump = 'd2533';
g.scenes.find(x => x.id === 'd1597').jump = 'd2533';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'd2571', name: '', text: 'あの決断が背中を押したことも、作戦を練ろうと言ったことも、彼女が自分の言葉で「私の言葉も、今日、届けたいの」「私の言葉は、まだ準備が要るの」と言える今日の約束にせず、準備が要るなら今日は片付けだけで終わりにして閉館後の言葉を受け取る場面を避けもせず、彼女が自分の言葉で今日を決められるよう、今日を彼女の言葉の約束にしないための手だった。優奈さんはカウンターの向こうで、小さく息を吐いた。', jump: 'd235' });

fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n');
console.log(`inserted d2533-d2571 (${SCENE.length + 1} nodes), anchor hits=${hits}`);
