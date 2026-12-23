// W2/UI演出：U8演出レイヤーの実データ適用。
// 診断（2026-12-23 19:46 ラン）：残る未完了は A3b（Android SDK待ち）と
// W2 のみ。U項目は完了済みだが、KKの「UIが直っていない」指摘を踏まえ
// 演出レイヤーの実データ適用状況を全作品で監査したところ、
// (1) 美咲編の背景転換15件中 b36／b109 の2件だけロケーションカード
//     （loc/loctime）が欠落（他作品は全件付与済み）、
// (2) カットイン帯（cutin）はエンジン実装済み（U8）なのに全作品・
//     全ノードで未使用、という適用漏れを確認した。
// 前ラン次回候補の優奈編 d1689 handed 回収 then 経路は、直前の
// d2146-d2183（渡せる今を最初の日の証明にしない軸）と直後の
// d2866-d2887（渡せることを栞が受け取る義務にしない軸）で既に
// 両側から回収済みのため、重複挿入は行わない。
// 対応：b36／b109 へ loc「コンビニ・バックヤード」loctime「深夜」を
// 付与（b172 の既存表記に合わせる）。各作品の非R18・山場のヒロイン
// 台詞1ノードへ cutin（そのノードの face と同じ表情キー）を付与：
// 桜 a826「一番好きなの」(love)／美咲 b2569「隣にいて」(smile)／
// 凛 c690「、あなたが好き。」(love)／優奈 d1249「隣にいてください。」
// (serious)／セレナ e343「好きだったの。」(love)。
// テキスト・ノードID・選択肢・フラグ・既存セーブ互換は不変。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));

const LOC = [
  ['misaki', 'b36', 'バックヤード。段ボールの山の前で'],
  ['misaki', 'b109', 'バックヤードの最下段。五年分の落とし物台帳は'],
];
const CUTIN = [
  ['sakura', 'a826', 'さくら', '一番好きなの', 'love'],
  ['misaki', 'b2569', '美咲', '隣にいて', 'smile'],
  ['rin', 'c690', '凛', '、あなたが好き。', 'love'],
  ['yuna', 'd1249', '優奈', '隣にいてください。', 'serious'],
  ['serena', 'e343', 'セレナ', '好きだったの。', 'love'],
];

for (const g of GAMES) {
  for (const n of g.scenes) {
    if (n.cutin) throw new Error(`unexpected existing cutin: ${g.id} ${n.id}`);
  }
  const bgNoLoc = g.scenes.filter(n => n.bg && !n.loc).map(n => n.id);
  const expect = g.id === 'misaki' ? 'b36,b109' : '';
  if (bgNoLoc.join(',') !== expect) {
    throw new Error(`${g.id} bg-without-loc mismatch: ${bgNoLoc}`);
  }
}
for (const [gid, id, frag] of LOC) {
  const g = GAMES.find(x => x.id === gid);
  const n = g.scenes.find(x => x.id === id);
  if (!n || n.bg !== 'store' || n.loc || !(n.text || '').startsWith(frag)) {
    throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
  }
  n.loc = 'コンビニ・バックヤード';
  n.loctime = '深夜';
}
for (const [gid, id, name, text, face] of CUTIN) {
  const g = GAMES.find(x => x.id === gid);
  const n = g.scenes.find(x => x.id === id);
  if (!n || n.name !== name || n.text !== text || n.face !== face || n.r18) {
    throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
  }
  n.cutin = face;
}
const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log('OK: loc added b36,b109; cutin added a826,b2569,c690,d1249,e343');
