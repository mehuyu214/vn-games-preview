// W2 質的改善：桜編 GOOD todo回収直前（a590→todo回収 a1069 の
// 直前）に、個展が元通りになることや正式な謝罪をあの日追ったこと
// や側に残ったことが正しかった証明にしたい気持ちと「よかった」の
// 安心で今日を閉じる逃げへのすれ違いと、追う／残るの選び直し
// a1481-a1510 を挿入する
// 診断（2026-12-17 11:46 ラン、現行テキスト照合）：前ラン候補
// 「桜編 a1039（saw）／a1069（todo）、凛編 c1370（close）／
// c1383（open）／c1396（record）、セレナ編 e1088（honest）／
// e1105（accept）、美咲編 b1560（ask）」に対応し、各候補の回収
// 直前場面を照合した。桜編 a1039 は直前場面 a1103-a1127 自体が
// 母になっても写真を続けることへの衝突と訂正であり、凛編 c1370 は
// 直前に結論保留の選び直し c1522-c1530 があるため、次に薄かった
// 桜編 GOOD の todo 回収 a1069 を対象にした。判定ゲート a207
// （trust 2以上）で GOOD に入り、フィルムの現像と藤堂への提示を
// 経て、藤堂が「個展の件、会場には私から。全て元通りに。謝罪も、
// 正式に」（a223-a593）と宣言し、さくらの「フィルムは、
// どうしますか」（a224-a666）に「……皆さんで、決めてください。
// 私はもう、怯えるのをやめます」（a225-a590）と答えた直後に
// todo 回収 a1069 へ直行していた。回収は型により「あの日、
// 藤堂さんを追ってくれた。真意を、聞いてくれたの。あの人の
// 怯えも、知れたの。だから、今日を迎えられたの。」
// （a1070-a1077、todo=1）／「あの日、側に残ってくれた。隣が
// 俺の場所だって言ってくれた。だから、今日も隣にいられるの。」
// （a1078-a1083、todo=0）であり、合流直後にミキの「よかった……
// ほんと、よかったね」（a226-a520）と笑いの場面、フィルム選択直前
// の選び直し a1277-a1305 が続く。だが現在場面で悠太は藤堂の決意を
// 受けたまま一言も発しておらず、藤堂さんを追って真意を聞くことも
// 側に残って隣が俺の場所だと言うことも個展が元通りになることや
// 正式な謝罪をあの日が正しかった証明にせず「よかった」の安心で
// 今日を閉じもせず彼女が自分の言葉で「今日を迎えられたの」
// 「今日も隣にいられるの」と言えるよう藤堂の怯えも彼女の居場所も
// 道具にしないための手だったと選び直した場面を経ていないため、
// 「だから、今日を迎えられたの」「だから、今日も隣にいられるの」
// という彼女自身の言葉の帰属が薄かった。フィルム選択直前の
// 選び直し（a1277-a1305、宝を軽くせず抱え込まず祖父の真実を託す
// 軸）と press 回収直前の選び直し（a1393-a1420、個展を手柄の証明
// にしない軸）とは別に、ここでは藤堂の決意を受け取る側が謝罪や
// 元通りの個展をあの日の正しさの証明の請求にも安心の締めにも
// 逃げない姿勢そのものを軸にした。
// 対応：a590 の直後・todo 回収 a1069 の直前に同じ店内の続きとして
// 挿入した。悠太は「追ってよかった、残ってよかったと言いたい
// です。でも、それは今日の謝罪であの日を証明したいだけかも
// しれません」と証明にしたい気持ちを口にするが、さくらは
// 「私の今日を、あなたの手柄にしないで」と小さく衝突する。
// 悠太は「よかった、と言えば済みます。安心で閉じます」と逃げの
// 正体を認め、さくらは「追った日も、残った日もあの日なの。
// でも手柄にされたら藤堂さんの怯えが道具になるの」と本音を口に
// する。悠太は「追うなら、真意を聞き手柄にしません。残るなら、
// 隣を貸さず隣にいます」と向き合い方を選び直し、さくらは
// 「追うか、残るか。どちらも今日へ」と受けて、地の文
// 「藤堂さんを追って真意を聞くことも、側に残って隣が俺の場所だと
// 言うことも、個展が元通りになることや正式な謝罪をあの日が
// 正しかった証明にせず、「よかった」の安心で今日を閉じもせず、
// 彼女が自分の言葉で「今日を迎えられたの」「今日も隣にいられる
// の」と言えるよう、藤堂の怯えも彼女の居場所も道具にしないための
// 手だった。さくらは藤堂から、静かに目を離さなかった」で todo
// 回収 a1069 へ接続した。二つの回収型が証明にしたい気持ちと安心で
// 閉じる逃げを引っ込めた後の彼女自身の言葉として読めるように
// なり、合流後のミキの「よかった……」も丸く収まった今日の確認
// ではなく藤堂の怯えも彼女の居場所も道具にしない者同士の前で
// 交わされる言葉として地続きになった。
// edit スクリプトのフラグ付き状態探索で挿入点 a590 への全到達
// 状態が GOOD 判定通過後（a208 通過・a277 未通過）のみであり、
// todo が 0／1 の両型とも到達可能であることを検証済み。
// 判定条件・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'sakura');
if (!g) throw new Error('sakura not found');

const SCENE = [
  ['a1481', '', '「怯えるのをやめます」——藤堂の決意の前で、今日は丸く収まりそうだった。だが個展が元通りになることも、謝罪が正式になることも、あの日追ったことや側に残ったことが正しかった証明の代わりにはならない。今日を迎えられたことを自分の手柄にすれば、藤堂の怯えも、さくらの居場所も、証明のための道具になってしまう。', 'a1482'],
  ['a1482', '悠太', '追ってよかった、', 'a1483'],
  ['a1483', '悠太', '残ってよかったと', 'a1484'],
  ['a1484', '悠太', '言いたいです', 'a1485'],
  ['a1485', '悠太', 'でも、それは', 'a1486'],
  ['a1486', '悠太', '今日の謝罪で', 'a1487'],
  ['a1487', '悠太', 'あの日を証明', 'a1488'],
  ['a1488', '悠太', 'したいだけかも', 'a1489'],
  ['a1489', '悠太', 'しれません', 'a1490'],
  ['a1490', 'さくら', '私の今日を、', 'a1491', { face: 'serious', char: true }],
  ['a1491', 'さくら', 'あなたの手柄に', 'a1492', { face: 'serious', char: true }],
  ['a1492', 'さくら', 'しないで', 'a1493', { face: 'serious', char: true }],
  ['a1493', '悠太', 'よかった、と', 'a1494'],
  ['a1494', '悠太', '言えば済みます', 'a1495'],
  ['a1495', '悠太', '安心で閉じます', 'a1496'],
  ['a1496', 'さくら', '追った日も、', 'a1497', { face: 'sad', char: true }],
  ['a1497', 'さくら', '残った日も', 'a1498', { face: 'sad', char: true }],
  ['a1498', 'さくら', 'あの日なの', 'a1499', { face: 'sad', char: true }],
  ['a1499', 'さくら', 'でも手柄に', 'a1500', { face: 'sad', char: true }],
  ['a1500', 'さくら', 'されたら', 'a1501', { face: 'sad', char: true }],
  ['a1501', 'さくら', '藤堂さんの怯えが', 'a1502', { face: 'sad', char: true }],
  ['a1502', 'さくら', '道具になるの', 'a1503', { face: 'sad', char: true }],
  ['a1503', '悠太', '追うなら、', 'a1504'],
  ['a1504', '悠太', '真意を聞き', 'a1505'],
  ['a1505', '悠太', '手柄にしません', 'a1506'],
  ['a1506', '悠太', '残るなら、', 'a1507'],
  ['a1507', '悠太', '隣を貸さず', 'a1508'],
  ['a1508', '悠太', '隣にいます', 'a1509'],
  ['a1509', 'さくら', '追うか、残るか', 'a1510', { face: 'smile', char: true }],
  ['a1510', 'さくら', 'どちらも今日へ', 'a1511', { face: 'smile', char: true }],
  ['a1511', '', '藤堂さんを追って真意を聞くことも、側に残って隣が俺の場所だと言うことも、個展が元通りになることや正式な謝罪をあの日が正しかった証明にせず、「よかった」の安心で今日を閉じもせず、彼女が自分の言葉で「今日を迎えられたの」「今日も隣にいられるの」と言えるよう、藤堂の怯えも彼女の居場所も道具にしないための手だった。さくらは藤堂から、静かに目を離さなかった。', 'a1069'],
];

// 判定ゲート：trust 2以上で GOOD a208、他は NORMAL a277
const gate = g.scenes.find(x => x.id === 'a207');
if (!gate || JSON.stringify(gate.branch) !== JSON.stringify({ flag: 'trust', min: 2, then: 'a208', else: 'a277' })) {
  throw new Error(`a207 branch mismatch: ${JSON.stringify(gate && gate.branch)}`);
}
// todo 回収ゲート：a1069 todo 1以上で a1070、他は a1078、二型とも a226 へ合流
const pg = g.scenes.find(x => x.id === 'a1069');
if (!pg || JSON.stringify(pg.branch) !== JSON.stringify({ flag: 'todo', min: 1, then: 'a1070', else: 'a1078' })) {
  throw new Error(`a1069 branch mismatch: ${JSON.stringify(pg && pg.branch)}`);
}
for (const tail of ['a1077', 'a1083']) {
  const n = g.scenes.find(x => x.id === tail);
  if (!n || n.jump !== 'a226') throw new Error(`${tail} mismatch: ${JSON.stringify(n)}`);
}
// 挿入点：a590（藤堂「のをやめます」→a1069）、a1069 の前任はこの1件のみ
const anchor = g.scenes.find(x => x.id === 'a590');
if (!anchor || anchor.jump !== 'a1069' || anchor.choice || anchor.branch || anchor.end ||
    anchor.name !== '藤堂' || anchor.text !== 'のをやめます') {
  throw new Error(`a590 mismatch: ${JSON.stringify(anchor)}`);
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
if (predsOf('a1069').join(',') !== 'a590') {
  throw new Error(`a1069 predecessors mismatch: ${JSON.stringify(predsOf('a1069'))}`);
}
// 前提：前後の台詞、回収二型、合流後の台詞
const checks = [
  ['a593', '謝罪も、正式に'], ['a358', '私はもう、怯える'], ['a590', 'のをやめます'],
  ['a1070', 'あの日、藤堂さんを'], ['a1074', 'あの人の怯えも、'], ['a1077', '迎えられたの。'],
  ['a1078', 'あの日、側に'], ['a1080', '隣が俺の場所だって'], ['a1083', '隣にいられるの。'],
  ['a226', 'よかった……'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：todo の設定箇所は a174 のみで追う=1／残る=0
const a174 = g.scenes.find(x => x.id === 'a174');
if (!a174 || !a174.choice || a174.choice[0].set.todo !== 1 || a174.choice[1].set.todo !== 0) {
  throw new Error(`a174 set mismatch: ${JSON.stringify(a174 && a174.choice)}`);
}
for (const n of g.scenes) {
  if (!n.choice) continue;
  for (const c of n.choice) {
    if (c.set && 'todo' in c.set && n.id !== 'a174') throw new Error(`unexpected todo setter: ${n.id}`);
  }
}
// 前提：現行テキストに新規フレーズは 0 件
for (const ph of ['証明の代わりにはならない', '道具になってしまう', '追ってよかった、', '残ってよかったと', '今日の謝罪で', 'あの日を証明', '私の今日を、', 'あなたの手柄に', 'よかった、と', '言えば済みます', '安心で閉じます', '追った日も、', '残った日も', 'でも手柄に', '藤堂さんの怯えが', '道具になるの', '真意を聞き', '手柄にしません', '隣を貸さず', '追うか、残るか', 'どちらも今日へ', '道具にしないための手だった', '静かに目を離さなかった']) {
  if (g.scenes.some(n => (n.text || '').includes(ph))) throw new Error(`unexpected existing text: ${ph}`);
}
// フラグ付き状態探索（end ノードで停止）：挿入点 a590 への
// 全到達状態が GOOD 判定通過後（a208 通過・a277 未通過）のみであり、
// todo が 0／1 の両型とも到達可能であること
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
const q = [[g.scenes[0].id, {}, false, false]];
let hits = 0;
const todoSeen = new Set();
while (q.length) {
  const [id, f, good, normal] = q.shift();
  const isGood = good || id === 'a208';
  const isNormal = normal || id === 'a277';
  const key = id + '|' + JSON.stringify(f) + '|' + isGood + '|' + isNormal;
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'a590') {
    hits++;
    todoSeen.add(f.todo || 0);
    if (!isGood || isNormal) throw new Error(`a590 reached off GOOD route: ${JSON.stringify(f)} good=${isGood} normal=${isNormal}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood, isNormal]);
}
if (!hits) throw new Error('anchor unreachable: a590');
if (!todoSeen.has(0) || !todoSeen.has(1)) throw new Error(`todo variants unreachable at a590: ${[...todoSeen]}`);
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'a590').jump = 'a1481';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log(`OK: a590 -> a1481..a1511 -> a1069 (${SCENE.length} new nodes, anchor hits ${hits}, todo ${[...todoSeen].sort().join('/')})`);
