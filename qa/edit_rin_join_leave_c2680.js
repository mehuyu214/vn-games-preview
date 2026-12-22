// W2 質的改善：凛編 選択肢 c49「今夜は帰ります。明日考えます」
// （join=0）経路の、選択直前の「帰るなら、必ず戻ります」「戻る、
// 約束ね」への履行欠落解消。帰ることを逃げにも寂しい顔を口実に
// 居座ることにもせず、自分の足で戻ると選び直す c2680-c2700 を
// join=0 経路だけに挿入し、合流 c61 へ接続。
// 診断（2026-12-22 15:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）
// と W2（質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を
// 選んだ。前ランの次回候補（凛編 c49 join=0 経路、排他29ノード。
// join=1 経路には c2391-c2435 の選び直しあり）を照合した。
// 選択直前に悠太は「帰るなら、必ず戻ります」（c1599-c1600）と
// 約束し、凛は「戻る、約束ね」（c1601）と受け、c1605「手伝う
// ことも、帰ることも、凛さんを一人で戦わせないための手だった」で
// c49 へ進む。ところが join=0 経路では凛が「正解よ。近づかないのが
// 一番安全。賢い選択だわ、悠太、偉いわ」と帰ることを安全な逃げと
// して閉じ、悠太が「なんでそんな寂しそうな顔をするんですか」
// （c56-c844）と見抜いても凛は「気のせいよ」と否定し、教授の
// 走り書きへの気づき（c58）のあと「明日の集合は8時ちょうどよ、
// 遅れるな」（c60-c635）だけで c61「翌朝」へ直行していた。
// 「必ず戻ります」の履行——寂しい顔を見たことを居座る口実にも
// 同情の請求にもせず、帰ることを賢い逃げにもせず、自分の足で
// 戻ると選び直す場面——は描かれず、下流回顧 c1328-c1333「あの夜、
// 帰ると言ったのに、研究室へ戻って来てくれた」の根拠も戻ってきた
// 事実のみだった。既存の選び直しとの切り分け：選択直前の c1605 が
// 手伝う／帰るを一人で戦わせない手とする軸、join=1 経路の c2435 が
// 手伝うことを照合を取ることにも記録を雑にすることにもしない軸、
// 下流 c2090 が戻ってきたことを勝ちにも証拠にもしない軸であるのに
// 対し、ここでは「帰る」の中身そのもの——帰ることを逃げにすること
// でも、寂しい顔を口実に居座ることでもなく、自分の足で戻る約束と
// して選び直すこと——という帰ることの帰属の軸が別であることを
// 現行テキストで確認して対象にした（新規フレーズは凛編に未使用、
// 「必ず戻ります」「遅れるな」は約束と送り出しへの意図的な回収
// として再使用する）。
// 対応：c635 の jump を c61 から新規場面へ付け替え、join=0 経路
// だけに挿入した（c49 の選択肢自体は不変。join=1 経路は c2435 から
// 従来どおり c61 へ合流）。新規場面では悠太が「寂しい顔、見ました」
// と口にし、凛が「見てないことにしなさい」と小さく衝突する。悠太は
// 見たことを居座る理由にすれば楽だと認め、凛の「帰るなら、帰り
// なさい。戻るなら、自分の足で」へ「逃げにも、口実にもしません。
// 必ず、戻ります」と選び直す。凛は「それなら、待ってるわ。8時、
// 遅れるな」と受ける。地の文で帰ることを逃げにも口実にもしない
// ための手として c61 へ接続した。合流後の翌朝と下流の「戻って
// 来てくれた」は、寂しい顔に引き戻された結果ではなく自分の足で
// 戻る約束の根拠として地続きになった。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、ノードID
// 不変、全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で、変更前に c635 へ到達する
// 状態が join=0 のみ・c61 へ到達する状態が join 0/1 であること、
// 変更後に新規場面へ到達する状態が join=0 のみ・c61 へ両経路が
// 到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'rin');
if (!g) throw new Error('rin not found');

const SCENE = [
  ['c2680', '', '「遅れるな」——ドアに手をかけた俺は、振り返った。帰るなら、必ず戻ります。そう言ったのは俺だった。でも彼女の寂しい顔を見た今、戻る理由はいくらでも作れた。', 'c2681'],
  ['c2681', '悠太', '寂しい顔、', 'c2682'],
  ['c2682', '悠太', '見ました', 'c2683'],
  ['c2683', '凛', '見てないことに', 'c2684', { face: 'sad', char: true }],
  ['c2684', '凛', 'しなさい', 'c2685', { face: 'sad', char: true }],
  ['c2685', '悠太', '見たことを、', 'c2686'],
  ['c2686', '悠太', '居座る理由に', 'c2687'],
  ['c2687', '悠太', 'すれば、楽です', 'c2688'],
  ['c2688', '凛', '帰るなら、', 'c2689', { face: 'serious', char: true }],
  ['c2689', '凛', '帰りなさい', 'c2690', { face: 'serious', char: true }],
  ['c2690', '凛', '戻るなら、', 'c2691', { face: 'serious', char: true }],
  ['c2691', '凛', '自分の足で', 'c2692', { face: 'serious', char: true }],
  ['c2692', '悠太', '逃げにも、', 'c2693'],
  ['c2693', '悠太', '口実にも', 'c2694'],
  ['c2694', '悠太', 'しません', 'c2695'],
  ['c2695', '悠太', '必ず、', 'c2696'],
  ['c2696', '悠太', '戻ります', 'c2697'],
  ['c2697', '凛', 'それなら、', 'c2698', { face: 'smile', char: true }],
  ['c2698', '凛', '待ってるわ', 'c2699', { face: 'smile', char: true }],
  ['c2699', '凛', '8時、遅れるな', 'c2700', { face: 'smile', char: true }],
];

const choiceNode = g.scenes.find(x => x.id === 'c49');
const expectedChoice = [
  { text: '「俺も、夜の再実験を手伝います」', jump: 'c50', set: { join: 1 } },
  { text: '「今夜は帰ります。明日考えます」', jump: 'c54', set: { join: 0 } },
];
if (!choiceNode || JSON.stringify(choiceNode.choice) !== JSON.stringify(expectedChoice)) {
  throw new Error(`c49 choice mismatch: ${JSON.stringify(choiceNode && choiceNode.choice)}`);
}
const tail = g.scenes.find(x => x.id === 'c635');
if (!tail || tail.name !== '凛' || tail.text !== '遅れるな。' || tail.jump !== 'c61') {
  throw new Error(`c635 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('c61').slice().sort().join(',') !== 'c2435,c635') {
  throw new Error(`c61 predecessors mismatch: ${JSON.stringify(predsOf('c61'))}`);
}
if (predsOf('c635').join(',') !== 'c825') {
  throw new Error(`c635 predecessors mismatch: ${JSON.stringify(predsOf('c635'))}`);
}
if (!g.scenes.find(x => x.id === 'c2679')) throw new Error('c2679 missing');
for (const n of g.scenes) {
  const m = n.id.match(/^c(\d+)$/);
  if (m && +m[1] >= 2680) throw new Error(`unexpected id >= c2680: ${n.id}`);
}
const checks = [
  ['c1600', '必ず戻ります'],
  ['c1601', '戻る、約束ね'],
  ['c1605', '一人で戦わせないための手だった'],
  ['c486', '顔をするんですか'],
  ['c2435', '照合を取ることにも記録を雑にすることにもしないための手だった'],
  ['c1328', 'あの夜、帰ると'],
  ['c61', '翌朝。'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['見てないことに', '自分の足で', '口実にも', '待ってるわ', '居座る理由に', '寂しい顔、', '逃げにも', '同情の請求', 'ドアが閉まった']) {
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
  const hits = { c2680: new Set(), c635: new Set(), c61: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`join=${f.join || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
if (before.hits.c635.size === 0 || ![...before.hits.c635].every(s => s === 'join=0')) {
  throw new Error(`c635 states before mismatch: ${[...before.hits.c635]}`);
}
if (!before.hits.c61.has('join=0') || !before.hits.c61.has('join=1')) {
  throw new Error(`c61 states before mismatch: ${[...before.hits.c61]}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'c635').jump = 'c2680';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'c2700', name: '', text: '今夜帰ることを、賢い選択という逃げにすることも、彼女の寂しい顔を見たことを居座る口実にすることもせず、彼女が自分の言葉で「戻るなら、自分の足で」「それなら、待ってるわ」と言える約束を同情の請求にされず、下流の「帰ると言ったのに、研究室へ戻って来てくれた」が寂しい顔に引き戻された結果にもされず、帰ることが自分の足で戻る約束として彼女の言葉で受け取られるよう、帰ることを逃げにも口実にもしないための手だった。研究室のドアが閉まった。', jump: 'c61' });

const after = explore();
if (![...after.hits.c2680].every(s => s === 'join=0') || after.hits.c2680.size === 0) {
  throw new Error(`c2680 states mismatch: ${[...after.hits.c2680]}`);
}
if (!after.hits.c61.has('join=0') || !after.hits.c61.has('join=1')) {
  throw new Error(`c61 merge mismatch: ${[...after.hits.c61]}`);
}
if ([...after.endsReached].sort().join(',') !== 'c1172,c291') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('c61').slice().sort().join(',') !== 'c2435,c2700') {
  throw new Error(`c61 predecessors after edit mismatch: ${JSON.stringify(predsOf('c61'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted c2680-c2700 (${SCENE.length + 1} nodes), c635->c2680, merge c61; ends=${[...after.endsReached].join(',')}`);
