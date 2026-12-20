// W2 質的改善：優奈編 選択肢 d203「明日、園田さんに渡そうと
// 提案する」（plan=0）経路の、提案の言葉と「隣にいて」の履行
// 欠落解消。明日を押す言葉にも置いていく言葉にもしない選び直し
// d2678-d2712 を挿入し、合流 d2221 へ接続
// 診断（2026-12-20 22:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）
// と W2（質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を
// 選んだ。前ランの次回候補（優奈 d203 の短い側「明日、園田さんに
// 渡そうと提案する」15ノード側、合流 d2221 の照合）を実施した。
// 選択直前の d1812-d1833 で優奈は「明日は、私が決めた日。だから、
// 隣にいて」（d1829-d1832）と条件を出し、悠太は「明日と言うなら、
// 急ぐ口実にせず言います」（d2595-d2597）と約束してから d203 へ
// 進む。ところが plan=0 経路では悠太が提案の言葉を自分の口で言う
// 場面がなく、優奈の「明日、渡します。決めました。もう、直すだけの
// 日々は終わりです。逃げません」（d204-d643）と「祖母の二の舞は、
// わたしで終わらせます」（d475-d1446）の決意表明の間、悠太は内心で
// 「決めた、って顔だ。もう止まらない」（d204b-d814）と彼女の決意を
// 止まらない勢いとして眺めるだけだった。「隣にいて」の履行——今夜
// どう隣に残り、明日をどう待つのか——も、提案の言葉そのものも
// 示されないまま d2221「俺はまだ自分の言葉で答えていなかった」へ
// 直行していた。plan=1 経路には「園田さんはいつもの席。自然に渡す
// のが一番ですね」（d206-d1128）と榊の見守りという明日の具体形が
// あるのに対し、plan=0 経路は決意の言葉の連打のみで、悠太の
// 「明日渡そうと言えば、半世紀が終わる気がします」（d2573-d2578）
// という急ぎの誘惑が、彼女の決意を眺める安堵の形で成立してしまう
// 構造だった。下流の plan=0 回顧（d1579-d1584「明日渡そうと言って
// くれたから、今日ここに立ててるの。もう、逃げない」）は悠太が
// 明日渡そうと言ったことを根拠にするが、経路上の悠太の発話は
// 皆無で、言った根拠が示されないままだった。既存の選び直しとの
// 切り分け：選択直前の d2609 が「彼女の決めた日を急ぐ口実にも
// 待つ条件にもしない」という提案するか作戦を練るかの判断の軸、
// 合流後の d2254 が作戦／明日を保証・手柄にしない軸、d1991 が
// 背中を押す／見守るを彼女の言葉の歩幅の軸であるのに対し、ここでは
// 明日と言う言葉の中身そのもの——明日渡そうと言うことを、止まらない
// 背中を押す言葉にすることでも、言ったきり今夜を閉じて明日を彼女
// 一人に残す言葉にすることでもなく、自分の言葉で言って隣で明日を
// 待つこと——という明日と言うことの帰属の軸が別であることを現行
// テキストで確認して対象にした（「明日、渡そう、は」「まだ言えて」
// 「いませんでした」「決めた、のに」「止まらない、と」「見てるだけ」
// 「見れば、」「明日は進むと」「言える気がして」「終わると」
// 「思えました」「決めた日よ」「押す言葉にも、」「置いていく」
// 「言葉にも」「隣で、明日を」「明日、渡そう。」「押す言葉に」
// 「置いても」「押すか、」「置いていくか。」「私の明日ね」
// 「隣で、待ってね」「押す言葉にも」「置いていく言葉にも」
// 「止まらない背中」「彼女一人に残す」「修理台の隣に残った」
// 「詩集を閉じ」「表紙にそっと手を置いた」「まだ答えていなかった」
// 「背中を押すだけ」「今夜を閉じれば」は優奈編に未使用。「明日は、
// 私が決めた日」「もう止まらない」は選択直前と plan=0 経路の言葉への
// 意図的な回収として再使用する）。対応：d1446 の jump を d2221 から
// 新規場面へ付け替え、plan=0 経路だけに挿入した（plan=1 経路は
// d899 から従来どおり d2221 へ合流）。新規場面では詩集の表紙に手を
// 置いたままの優奈の前で、悠太が「明日、渡そう、はまだ言えていません
// でした」と言い直しにかかるが、優奈は「決めた、のに。止まらない、と
// 見てるだけ？」と小さく衝突する。悠太は「止まらない、と見れば、
// 明日は進むと言える気がして。言えば、終わると思えました」と逃げの
// 正体を認め、優奈は「明日は、私が決めた日よ。押す言葉にも、
// 置いていく言葉にもしないで。隣で、明日を待って」と本音を口にする。
// 悠太は「明日、渡そう。押す言葉にしません。置いてもいきません。
// 隣で、明日を待ちます」と向き合い方を選び直し、優奈は「押すか、
// 置いていくか。どちらも、私の明日ね。隣で、待ってね」と受ける。
// 地の文「明日渡そうと言うことを、止まらない背中を押す言葉にも、
// 言ったきり今夜を閉じて明日を彼女一人に残す言葉にもせず、彼女が
// 自分の言葉で『明日は、私が決めた日』と言える明日が俺の『終わると』
// の安堵にならず、『止まらない』と見てるだけの眺めにもされず、明日が
// 彼女の決めた日のままであるよう、明日を押す言葉にも置いていく言葉
// にもしないための手だった。今夜、俺は修理台の隣に残った。優奈さんは
// 詩集を閉じ、表紙にそっと手を置いた。彼女の『終わらせます』に、俺は
// まだ答えていなかった」で d2221 へ接続した。d2221 の「まだ自分の
// 言葉で答えていなかった」は提案を言った上で手柄にしない答えが残る
// 形として、下流回顧の「明日渡そうと言ってくれた」は自分の言葉で
// 言って隣で待った行為として地続きになった。選択肢・フラグ・既存
// セーブ互換は不変、台詞は9字以内、ノードID不変、全員成人・合意あり
// 維持。edit スクリプトのフラグ付き状態探索で、変更前に d1446 へ
// 到達する状態が plan=0 のみ・d2221 へ到達する状態が plan 0/1 で
// あること、変更後に新規場面へ到達する状態が plan=0 のみ・d2221 へ
// 両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const SCENE = [
  ['d2678', '', '修理台の前で、優奈さんは詩集の表紙に手を置いたままだった。「もう止まらない」と見ていれば、明日と言う言葉は彼女の背中を押すだけになる。言ったきり今夜を閉じれば、明日は彼女一人に残る。', 'd2679'],
  ['d2679', '悠太', '明日、渡そう、は', 'd2680'],
  ['d2680', '悠太', 'まだ言えて', 'd2681'],
  ['d2681', '悠太', 'いませんでした', 'd2682'],
  ['d2682', '優奈', '決めた、のに', 'd2683', { face: 'sad', char: true }],
  ['d2683', '優奈', '止まらない、と', 'd2684', { face: 'sad', char: true }],
  ['d2684', '優奈', '見てるだけ？', 'd2685', { face: 'sad', char: true }],
  ['d2685', '悠太', '止まらない、と', 'd2686'],
  ['d2686', '悠太', '見れば、', 'd2687'],
  ['d2687', '悠太', '明日は進むと', 'd2688'],
  ['d2688', '悠太', '言える気がして', 'd2689'],
  ['d2689', '悠太', '言えば、', 'd2690'],
  ['d2690', '悠太', '終わると', 'd2691'],
  ['d2691', '悠太', '思えました', 'd2692'],
  ['d2692', '優奈', '明日は、私が', 'd2693', { face: 'serious', char: true }],
  ['d2693', '優奈', '決めた日よ', 'd2694', { face: 'serious', char: true }],
  ['d2694', '優奈', '押す言葉にも、', 'd2695', { face: 'serious', char: true }],
  ['d2695', '優奈', '置いていく', 'd2696', { face: 'serious', char: true }],
  ['d2696', '優奈', '言葉にも', 'd2697', { face: 'serious', char: true }],
  ['d2697', '優奈', 'しないで', 'd2698', { face: 'serious', char: true }],
  ['d2698', '優奈', '隣で、明日を', 'd2699', { face: 'serious', char: true }],
  ['d2699', '優奈', '待って', 'd2700', { face: 'serious', char: true }],
  ['d2700', '悠太', '明日、渡そう。', 'd2701'],
  ['d2701', '悠太', '押す言葉に', 'd2702'],
  ['d2702', '悠太', 'しません', 'd2703'],
  ['d2703', '悠太', '置いても', 'd2704'],
  ['d2704', '悠太', 'いきません', 'd2705'],
  ['d2705', '悠太', '隣で、明日を', 'd2706'],
  ['d2706', '悠太', '待ちます', 'd2707'],
  ['d2707', '優奈', '押すか、', 'd2708', { face: 'smile', char: true }],
  ['d2708', '優奈', '置いていくか。', 'd2709', { face: 'smile', char: true }],
  ['d2709', '優奈', 'どちらも、', 'd2710', { face: 'smile', char: true }],
  ['d2710', '優奈', '私の明日ね', 'd2711', { face: 'smile', char: true }],
  ['d2711', '優奈', '隣で、待ってね', 'd2712', { face: 'smile', char: true }],
];

// 前提：選択肢 d203 の分岐と set
const choiceNode = g.scenes.find(x => x.id === 'd203');
const expectedChoice = [
  { text: '「明日、園田さんに渡そう」と提案する', jump: 'd204', set: { courage: 3, plan: 0 } },
  { text: '「まず作戦を練ろう」と言う', jump: 'd205', set: { plan: 1 } },
];
if (!choiceNode || JSON.stringify(choiceNode.choice) !== JSON.stringify(expectedChoice)) {
  throw new Error(`d203 choice mismatch: ${JSON.stringify(choiceNode && choiceNode.choice)}`);
}
const tail = g.scenes.find(x => x.id === 'd1446');
if (!tail || tail.name !== '優奈' || tail.text !== '終わらせます' || tail.jump !== 'd2221') {
  throw new Error(`d1446 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('d2221').slice().sort().join(',') !== 'd1446,d899') {
  throw new Error(`d2221 predecessors mismatch: ${JSON.stringify(predsOf('d2221'))}`);
}
// 新規ID帯：d2677 が優奈編末尾、d2678 以降は未使用
if (!g.scenes.find(x => x.id === 'd2677')) throw new Error('d2677 missing');
for (const n of g.scenes) {
  const m = n.id.match(/^d(\d+)$/);
  if (m && +m[1] >= 2678) throw new Error(`unexpected id >= d2678: ${n.id}`);
}
// 前提：選択直前の条件と約束、選択直前の軸、plan=0 経路の決意連打と
// 内心の眺め、plan=1 経路の具体形、下流 plan=0 回顧、既存の選び直し軸
const checks = [
  ['d1829', '明日は、'],
  ['d1830', '私が決めた日'],
  ['d1832', '隣にいて'],
  ['d2575', '言えば、'],
  ['d2595', '明日と言うなら、'],
  ['d2597', '言います'],
  ['d2609', '彼女の決めた日を急ぐ口実にも待つ条件にもしないための手だった'],
  ['d204', '明日……はい、'],
  ['d949', '明日、渡します。'],
  ['d814', 'もう止まらない）'],
  ['d206', '園田さんは'],
  ['d2221', '俺はまだ自分の言葉で答えていなかった'],
  ['d2254', '明日を作戦の手柄にしないための手だった'],
  ['d1579', '明日渡そうと'],
  ['d1581', 'から、今日ここに'],
  ['d1584', '逃げない。'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：現行テキストに新規フレーズは 0 件
for (const ph of ['明日、渡そう、は', 'まだ言えて', 'いませんでした', '決めた、のに', '止まらない、と', '見てるだけ', '見れば、', '明日は進むと', '言える気がして', '終わると', '思えました', '決めた日よ', '押す言葉にも、', '置いていく', '言葉にも', '隣で、明日を', '明日、渡そう。', '押す言葉に', '置いても', '押すか、', '置いていくか。', '私の明日ね', '隣で、待ってね', '押す言葉にも', '置いていく言葉にも', '止まらない背中', '彼女一人に残す', '修理台の隣に残った', '詩集を閉じ', '表紙にそっと手を置いた', 'まだ答えていなかった', '背中を押すだけ', '今夜を閉じれば']) {
  if (g.scenes.some(n => (n.text || '').includes(ph))) throw new Error(`unexpected existing text: ${ph}`);
}
// フラグ付き状態探索（end ノードで停止）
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
  const hits = { d2678: new Set(), d1446: new Set(), d2221: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`courage=${f.courage || 0},handed=${f.handed || 0},together=${f.together || 0},ledger=${f.ledger || 0},invite=${f.invite || 0},plan=${f.plan || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
if (before.hits.d1446.size === 0 || ![...before.hits.d1446].every(s => s.includes('plan=0'))) {
  throw new Error(`d1446 states before mismatch: ${[...before.hits.d1446]}`);
}
const d2221planBefore = new Set([...before.hits.d2221].map(c => c.split(',')[5]));
if (!d2221planBefore.has('plan=0') || !d2221planBefore.has('plan=1')) {
  throw new Error(`d2221 states before mismatch: ${[...before.hits.d2221]}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'd1446').jump = 'd2678';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'd2712', name: '', text: '明日渡そうと言うことを、止まらない背中を押す言葉にも、言ったきり今夜を閉じて明日を彼女一人に残す言葉にもせず、彼女が自分の言葉で「明日は、私が決めた日」と言える明日が俺の「終わると」の安堵にならず、「止まらない」と見てるだけの眺めにもされず、明日が彼女の決めた日のままであるよう、明日を押す言葉にも置いていく言葉にもしないための手だった。今夜、俺は修理台の隣に残った。優奈さんは詩集を閉じ、表紙にそっと手を置いた。彼女の「終わらせます」に、俺はまだ答えていなかった。', jump: 'd2221' });

// 変更後の検証：新規場面は plan=0 のみ、d2221 は両経路、両ED到達
const after = explore();
if (after.hits.d2678.size !== before.hits.d1446.size || ![...after.hits.d2678].every(s => s.includes('plan=0'))) {
  throw new Error(`d2678 states mismatch: ${[...after.hits.d2678]} vs d1446 before ${[...before.hits.d1446]}`);
}
const d2221planAfter = new Set([...after.hits.d2221].map(c => c.split(',')[5]));
if (!d2221planAfter.has('plan=0') || !d2221planAfter.has('plan=1')) {
  throw new Error(`d2221 merge mismatch: ${[...after.hits.d2221]}`);
}
if ([...after.endsReached].sort().join(',') !== 'd270,d282') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('d2221').slice().sort().join(',') !== 'd2712,d899') {
  throw new Error(`d2221 predecessors after edit mismatch: ${JSON.stringify(predsOf('d2221'))}`);
}
if (predsOf('d2678').join(',') !== 'd1446') {
  throw new Error(`d2678 predecessors mismatch: ${JSON.stringify(predsOf('d2678'))}`);
}

fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n');
console.log(`inserted d2678-d2712 (${SCENE.length + 1} nodes), d2678 states=${after.hits.d2678.size}, d2221 states=${after.hits.d2221.size}`);
