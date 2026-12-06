# CLAUDE.md — Project Rules for AI Assistants

## 🚫 PR の自動監視をしない

**PR を作成しても、定期的な自己チェックインを仕掛けないこと。**

- `send_later` / `create_trigger` / `ScheduleWakeup` で「N時間後にPRを再確認」を仕込まない
- 「変化がなければ黙って再セット」を繰り返さない
- `subscribe_pr_activity` の購読自体は、イベントが届いたときだけ反応するので構わない

理由: 定期確認は状況が動くまで永久に「変化なし」を返し続けるだけになる。
2026年8月16〜18日に medical-secretary-bot で20回以上ループし、無駄にトークンを消費した。

監視が必要だと判断した場合は、**仕掛ける前に必ず確認を取ること。**

---

## 🚫 main merge 絶対禁止ルール

**Claudeは絶対に `main` ブランチへのマージを行ってはならない。**

- **禁止期間**: 2026-07-15 まで（以降も下記条件が継続する）
- **解除条件**: ユーザーがチャットで **「main merge」と明示的に入力した場合のみ** 許可
- 「マージしていいですか？」への「はい」「OK」「どうぞ」等は解除条件に該当しない
- PRのドラフト解除・レビュー依頼も `main` マージとは別であり、マージ操作そのものは行わない

**過去事例（2026-06-27）:** PR #273 が誤って本番 `main` にマージされた。マージ操作はユーザー自身の GitHub アカウント（toshi1218）によるものだが、Claudeがマージを提案・促した可能性がある。再発防止のため上記ルールを設定。

---

## ✅ main マージ前 必須チェック（毎回・省略不可）

**ユーザーが「main merge」と入力しても、下記チェックカードを提示してからでないとマージしてはならない。** 感覚・博打での判断を禁止し、毎回同じ手順で機械的に確認する。判定が 🔴 の場合はマージせず、分割・延期・リベースを先に行う。

マージ操作（`merge_pull_request`）の直前に、必ず次のカードを出す：

```
【main マージ前チェック — PR #xxx】
1. リベース: base が origin/main 最新か（古ければ先にリベース＆再ビルド）
2. 変更ファイル: 一覧＋構造変更の有無。ファイル名だけで判定せず、prerender/useMeta の
   対象ページ限定 title/meta 同期と、route/urlMap/sitemap/robots/_redirects/
   seoDate/hreflang/canonical/JSON-LD の挙動変更を区別する
3. 波及ページ数【実測】: npm run build 後、dist の *.html を main と比較して
   「変わったHTMLファイル数」を数える（測定不能なら保守側に倒す）
4. レバー分類: Level4個別 / Level4大量(20+) / Level3(title等) / 共通コンポーネント / 構造
   ＋【対象ページの実トラフィック】GSCで波及ページの impressions を確認し
   「高トラフィック / 低トラフィック（直近3ヶ月で実質ゼロ）」を明記する
5. ローリング7日バケツ: 「完了済み」表を見て、直近7日に大きいシグナル
   （共通コンポーネント・構造・20ページ超）を既に出していないか
6. 混入チェック: 意図しないファイル（useMeta.ts 等）が紛れていないか
7. 判定: 🟢 即OK / 🟡 単独デプロイ＋7日空けてOK / 🔴 分割 or 延期
```

- 判定基準の詳細（レバー×波及数→頻度テーブル、ローリング7日バケツ）は `docs/merge-schedule.md`「デプロイ頻度の判断基準」を正典とする。
- 🟡 でマージする場合は、同じ窓（7日）で他の共通コンポーネント・構造変更を出さないことを宣言してから実行する。
- **低トラフィックページのみの変更は判定を1段軽くしてよい**（下記「トラフィック軸」参照）。ただし軸1（変更量）の上限は据え置き。
- カード提示 → 判定が 🔴 でない → ユーザーの「main merge」入力が有効、の3条件が揃って初めてマージする。

**過去のヒヤリ（2026-07-08）:** docs 更新PR #318 に、検証作業の副作用で `lib/useMeta.ts` のバグ版が混入し、直前にマージしていれば #307 の修正を巻き戻すところだった。マージ前の「6. 混入チェック」で検知・回避。この手順を毎回踏むことが再発防止になる。

---

## 📊 トラフィック軸（2026-09-23 実測で追加）

判定は **2軸** で行う。従来は軸1だけで見ていたため、失うものが無いページの修正にも
重いコスト（単独デプロイ・7日待ち）を払っていた。

| 軸 | 何を測るか | 何のリスクか |
|---|---|---|
| **軸1: 変更量** | ファイル数・波及ページ数・共通コンポーネント/構造への該当 | 「サイト全体が更新された」と誤認され全ページ再評価を誘発するリスク |
| **軸2: 実トラフィック** | 波及ページの直近3ヶ月 impressions（GSC実測） | 失敗したときに**実際に失うもの**の大きさ |

**運用ルール**:

- **軸2 が低い（波及ページの impressions が実質ゼロ）なら、判定を1段軽くしてよい**
  （🟡 → 🟢 など）。順位もクリックも無いページは、壊れても失うものが無い。
- **ただし軸1の上限は据え置く**。「1コミット20ファイル以上」「共通コンポーネント連打」は
  トラフィックに関わらず避ける。Googleの「サイト全体更新」検知は*変更量*を見ており、
  対象ページのトラフィックとは無関係だから。
- **軸2 が高いページを含む場合は、従来どおり重く扱う**。むしろこちらに慎重さを集中させる。

**測り方**: GSC の Pages を直近3ヶ月で開き、波及ページの impressions を引く。
ゼロ〜数十なら「低トラフィック」。数百以上を含むなら「高トラフィック」。

**実測の根拠（2026-09-23）**:

- #458（EN条約修正・16ページ波及・国別テンプレート含む）を 🟡 と判定し単独デプロイ扱いにしたが、
  対象ページの3ヶ月実績は `/en/saudi-arabia/` `/en/uae/` `/en/cenomar-requirements-by-country/`
  が **impressions ゼロ**、`/en/hong-kong/` 26・`/en/singapore/` 7・`/en/italy/` 10。
  例外は `/en/qatar/` 431 のみ。
- #464（法人4ページ）も `/ja/business/` 41impr、`/ja/business/gyoseishoshi/` はゼロ。
- つまり**コストだけ払って、守っているものが無かった**。
- 一方 #463（`/en/psa-birth-certificate-cost/` の title）は同ページ単体で
  サイト全 impressions の **15%（2,259/15,031）** を占める。こちらは重く扱う価値がある。

**副次的な効能**: 「正確性・法令・整合性のための修正」（誤情報訂正・価格統一・特商法など）は
そもそもKPIを動かす種類の変更ではない。これを効果測定の対象に混ぜると判断を誤るので、
**「数字を動かす変更」と「正しさのための変更」を分けて扱う**こと。

---

## 🤖 スケジュール自動マージの例外（2026-07-11 ユーザー承認で追加）

上記「main マージ絶対禁止」の**限定的な例外**として、**予定表（`docs/merge-schedule.md`）に「自動マージ可（低リスク）」と明記された事前検証済みPRに限り**、期日に発火する Routine による自動マージを許可する。恣意的・即時のマージ許可ではなく、**「予定表に載った低リスクPRのスケジュール実行」に限定**される。#273 の教訓（無計画な即マージの禁止）は維持する。

自動マージは次の安全条件を**すべて**満たす場合のみ実行する:

1. Routine が当日、最新 `origin/main` で**再検証**する（7項目カード）: リベース可能・`npm run build` 成功・波及ページ数を実測・レバー分類・ローリング7日バケツ・混入チェック。
2. 判定が **🟢** の時のみ自動マージ（squash）: 構造ファイル無変更／共通コンポーネント無変更／想定波及内／競合なし／混入なし。
3. **🟡・🔴・競合・main の想定外変動・構造ファイル混入・build 失敗**のいずれかがあれば、**自動マージせず「要確認」通知**して従来の手動承認（「main merge」入力）へ切り替える。
4. 自動マージ後は 7項目カードを添えて結果を通知し、「完了済み」表へ移動する。

**自動マージ対象外（常に手動「main merge」が必要）**:

- **共通コンポーネント**変更（Footer/WhyUs/Header/Hero/Nav/Pricing/CardGrid/FAQ 等）＝全ページ波及
- **構造ファイル**変更（本ファイル冒頭の定義）／20ページ超の一括
- **手動デプロイや外部設定が前提**のPR（例: `wrangler` デプロイ待ち）
- 現時点の該当: **#319（共通コンポーネント）・#313（手動デプロイ前提）は手動維持**

---

## Project Overview

ph-document.com is a multilingual (EN/JA/KO) Philippine document service site built with Vite + React, pre-rendered to static HTML via `scripts/prerender.ts`.

## SEO Safety Rules

### SEO変更の危険度レベル（触るな危険度）

| レベル | 名称 | 頻度 | 対象 |
|--------|------|------|------|
| 🚨 **レベル1** | 激ヤバゾーン | サイトリニューアル等の非常時のみ | URLパス・ドメイン変更 |
| ⚠️ **レベル2** | 取扱注意ゾーン | 言語追加・ページ統廃合時のみ | hreflang・canonical・301リダイレクト・robots.txt・noindex |
| 🟡 **レベル3** | 定期メンテゾーン | 数週間〜数ヶ月に1回 | title・H1・meta description・グローバルナビリンク |
| 🟢 **レベル4** | 毎日ウェルカムゾーン | 毎日・何度でもOK | 本文テキスト・新規ページ追加・内部リンク追加・画像とalt属性 |

**基本方針**: 構造（レベル1・2）は固め、中身（レベル3・4）を磨き続ける。

- **レベル1**: 公開済みURLを変更するとゼロからの評価になる。絶対に変更しない。
- **レベル2**: Googleがサイト構造を理解するための指示書。設定ミスで重要ページが検索結果から消滅しうる。一度正しく設定したら言語追加・ページ統廃合以外では触らない。
- **レベル3**: 変更後はGoogleの反応を見るために最低2週間〜1ヶ月は様子を見る。頻繁な変更は順位不安定化の原因になる。
- **レベル4**: Googleは最新で有益な情報を高く評価する。ここは事故ることはほぼなく、むしろプラスに働く。

### 🟠 コミット量ルール（レベル横断・全レベルに適用）

レベル4（本文・UI変更）でも、**コミットの量と頻度自体がSEOシグナル**になりうる。Googleは「サイト全体が短期間に大幅変更された」と検知すると、安定していたページも含めて全サイト再評価モードに入る可能性がある。

**厳守ルール**:

1. **1コミットで30ファイル以上の共通コンポーネント変更を禁止**
   - `sed` 等での一括置換は便利だが、HTMLの差分は小さくてもGoogleには「サイト全体更新」シグナルになる
   - 30ファイル超になる場合は、機能単位・ページ群単位で分割コミットする
2. **共通コンポーネント（Header/Footer/Hero/共通グリッド等）の連続コミット禁止**
   - 同じ共通コンポーネントへの修正を1日に複数回コミットしない
   - 修正は1コミットにまとめてからプッシュする
3. **デプロイは1日1回まで**を目安にする（緊急バグ修正を除く）

**過去事例**:
- 2026-04-22 Footer 7連続コミット → 全サイト再評価誘発の疑い
- 2026-05-11 65ファイル一括変更（grid-cols sed置換）→ 5/15ノビリスタで圏外KW一時ランクイン・揺れ観測（因果は仮説、悪影響確率 約25%と推定）
- 2026-05-26 ノビリスタ実測で**外免切替クラスター5KWが一斉に -1〜-3 下落**（5位→8位、2位→圏外等）。5/11の65ファイル変更から **+15日**で顕在化。「シグナルは遅延して出る」ことが実証された

**重要**: 上記3件のうち5/26の外免切替下落は**実測ベースの強い証拠**。SEO構造を一切変えていなくても、コミット量だけで Google を刺激しうる、という前提で運用する。

### 🔴 「余震」概念 — シグナルは遅延して出る

5/11の大型コミット → 5/15に一時揺れ → **5/26に外免切替-3位下落**。  
**Googleの再評価サイクルは2〜4週間。コミットした日には何も起きないが、2週間後に「余震」として順位下落が来る。**

つまり「今日コミットして翌日順位が動いてないからOK」という判断は**完全に誤り**。**最低14日間は遅延影響を観察する必要がある**。

### 🚨 運用の大原則 — 「待つ」のではなく「構造を固定して中身で攻める」

**間違った運用（旧ルールの罠）**: 「回復途中だから触らない。回復するまで待つ」。
これは無限ループの罠。待っている間サイトは育たず、回復に終わりは来ない。**待つことは回復のメカニズムではない。**

**正しい運用**: 回復は「座って待つ」ものではなく「**構造を固定したまま、良いコンテンツを足し続けながら通り過ぎる**」もの。危険なのは *変更すること* ではなく、*構造を触ること* と *一度に大量にやること* の2つだけ。

| 種別 | 回復を遅らせるか | 運用 |
|------|------------------|------|
| **構造**（hreflang/canonical/redirects/sitemap/robots/prerender.ts/useMeta.ts/urlMap.ts／20ファイル超の一括変更／共通コンポーネント連打） | **遅らせる（実証済み）** | **待つのではなく、永久に触らない**。すでに正しい状態（5/3「インフラは完全に健全」確認済み）。固定＝コストゼロ |
| **コンテンツ**（新規ページ・本文加筆・内部リンク・1ページ単位のUI改善） | **遅らせない。むしろ回復を早める** | **待ち時間ゼロ。今日から普通に書いてよい**。Googleが最も評価する正のシグナル |

**爆発半径で判断する（触ったものでサイトへの影響範囲が決まる）**:

| 触ったもの | 爆発半径 |
|------------|----------|
| 1ページの本文 | そのページだけ（サイト全体は落ちない） |
| 共通コンポーネント（Header/Footer/Hero/Pricing/Navbar 等） | それを使う全ページ＝全言語 |
| 構造（hreflang/canonical/sitemap 等） | 全言語サイト全体 |

→ **個別ページのコンテンツは恐れず日次でいじってよい。** サイト全体を落とす力は構造と共通コンポーネントにしかない。

**実証された危険パターン（＝これだけ避ければよい）**:
- hreflang全削除（構造いじり）→ 全言語サイト失速
- 65ファイル一括 sed 置換（大量一括）→ 5/26 外免切替 -3位
- Footer 7連続コミット（共通コンポーネント連打）→ 全サイト再評価誘発

**重要**: 「普通にコンテンツページを1本足したこと」で落ちた事例は**一件もない**。落ちたのは全部「構造」か「大量一括」。コンテンツ投入を止める理由はない。

### 🔴 「余震」概念の正しい適用範囲

5/11の大型コミット（65ファイル一括）→ +15日で外免切替下落。**余震＝2〜4週間遅れの順位変動は「構造変更・大量一括変更」に対して起きる**。1ページの本文加筆には適用されない。
→ 構造・大量一括をやった場合のみ14日観察。通常のコンテンツ投入は観察待ち不要。

### 「大変更」の定義（これをやったら14日観察）

以下は実行前に慎重判断、実行後14日観察:

1. **1コミットで20ファイル以上の変更**
2. **1日に5コミット以上のプッシュ**
3. **共通コンポーネント（Header/Footer/Hero/Pricing/Services/CardGrid/Navbar）への変更**
4. **SEO関連ファイルへの変更**（hreflang/canonical/sitemap/robots/_redirects/prerender.ts/useMeta.ts/urlMap.ts）

上記**以外**（＝通常のコンテンツ追加・1ページ単位の改善）は、量と頻度の常識的上限（1コミット20ファイル未満・共通コンポーネント連打しない）さえ守れば**自由・日次OK**。

### 現在のステータス（2026-06-28 更新）

- **ペナルティ: なし**（GSC「手動による対策」「セキュリティの問題」ともに *No issues detected* を実機確認、2026-06-28）
- **ドメイン健全**: 構造にバグなし。一部ページは順位上位を維持（例: `/ja/psa-shussei-cost/` 順位1.24、NBI系も生存）。落ち込みは自損事故（3/29 hreflang全削除・5/11 65ファイル一括）由来の一時的シグナル不安定で、ページ/クラスター単位で段階的に回復中（アルゴリズム再評価の挙動。ペナルティの挙動ではない）
- **新ドメイン移行は不採用**: ペナルティ無し＝健全なドメインを捨てる理由がない。4ヶ月のクロール実績・インデックスを失い、YMYL新ドメインの再評価を一から受けるのは純粋に損。心機一転が必要なら「同ドメインでコード書き直し」で十分
- **運用モード**: 構造は凍結維持（触らない＝無料）。コンテンツは恐れず日次投入。受注は「順位回復待ち」ではなく**コンバージョン改善（CTA・価格・納期・信頼要素＝SEO非依存・即効・リスクゼロ）**で先に上げる
- **本日の本番投入（2026-06-28）**: #273 revert（#301）／#287 NBI郵送料修正／#300 Contact(EN)／#243 PSA料金表。すべて個別ページ・ビルド検証済み・爆発半径小

---

**SEO-destructive changes** include modifications to: hreflang, canonical, noindex, robots.txt, sitemap.xml, `_redirects`, or `scripts/prerender.ts` route configs.

### Before making any SEO-destructive change:

1. **Never say "SEOへの影響はない" (no SEO impact)** — always list concrete risks and potential ranking impact
2. **Analyze the impact**: explain how the change affects Google's understanding of the site (crawling, indexing, ranking signals)
3. **Distinguish between adding and removing**: removing existing SEO settings (hreflang, canonical, indexed pages) is far more dangerous than adding new ones — Google has already built its index around the current state
4. **Warn about recovery time**: SEO changes take 2-4 weeks to reflect in Google. Removing and re-adding causes compounded delays

### hreflang rules:

- **Never delete hreflang tags** as long as corresponding pages exist in other languages
- hreflang must be present in **both** HTML `<head>` and `sitemap.xml`
- Always include `x-default` pointing to the English version
- `shouldGenerateHreflang()` in `prerender.ts` controls which pages get hreflang — do not bypass this logic

### noindex rules:

- Adding `noindex` removes pages from Google's index — always confirm with the user before adding
- Removing `noindex` requires re-indexing which takes 1-2 weeks
- Never batch-add noindex to more than 2 pages without user confirmation

### Verification rules:

When verifying any change (code review, PR review, pre-deploy check), do NOT only verify that the code works correctly. **Always also verify the impact on SEO and LLMO (LLM Optimization)**:

1. **SEO impact check**: Will this change affect how Google crawls, indexes, or ranks the site? Consider: hreflang relationships, canonical URLs, structured data (JSON-LD), meta tags, internal link structure, page load performance (Core Web Vitals)
2. **LLMO impact check**: Will this change affect how LLMs (ChatGPT, Perplexity, Claude, etc.) understand and cite the site? Consider: structured data accuracy, content clarity, speakable markup, DefinedTermSet schema, robots.txt AI crawler rules
3. **Never say "SEOへの影響はない"** — instead, list concrete risks even if you believe they are low. If the risk is genuinely low, say "低リスク: ○○の理由で影響は限定的" rather than "影響なし"
4. **For removals/deletions**: always explain what Google/LLMs have already learned from the existing state and how removing it will force re-evaluation (2-4 week recovery window)

### Change management:

- ページ個別の title / H1 / meta description は **1回1〜5ページを目安**に段階投入する。別URLへの次の投入に固定の待機期間は設けない
- 同じURLの title / meta を再変更する場合は、Search Consoleで比較できるよう原則14日観察する（緊急訂正は除外）
- URL・canonical・hreflang・robots・redirect・sitemap・共通コンポーネント・20ページ超などの大きいSEO変更後だけ、`docs/merge-schedule.md` のローリング7日ルールを適用する
- Never make multiple SEO-destructive changes in the same day

### SEO変更の実装手順（Claude Code向け）:

SEO関連ファイル（`title`・`meta description`・hreflang・canonical・JSON-LD・sitemap・robots.txt等）を変更する実装タスクを受けた場合：

1. **スコープを確認する**: ユーザーが対象ページを明示していない場合は、実装前に「どのページに適用しますか？」と必ず確認すること
2. **デフォルトは1〜5ページ**: GSCデータから優先順位を付け、明示的に「全ページ」「すべて」と指示されない限り小分けに適用すること
3. **完了後に案内する**: 同じURLを再変更する場合だけ、原則14日後にSearch Consoleで効果を確認してから行う。別URLへの段階適用は待機不要
4. **非SEO変更は対象外**: フォーム・UI・コンテンツ文言のみの変更はこのルール対象外（制限なく全ページ適用してよい）

## 価格・納期ブロック追加スケジュール（2026-05-16 開始）

**背景**: 問い合わせは多いが受注率が低い。価格・納期を主要ページ本文に明示することで、予算ミスマッチ層・冷やかし層を自然に脱落させ、本命層の受注率を上げる狙い。

**方針**:
- レベル4（本文追記）扱い・SEO安全
- 既存H2・本文は消さず、料金ブロックを「追記」する
- 共通コンポーネント `<Pricing />` は使わず、各ページに**直書き**（全ページ一括更新シグナル回避）
- 1日1ページ・2日空けて次ページ（サイト全体更新誤認回避）

**スケジュール**:

| 日付 | ページ | 主要価格 | 補足 |
|------|--------|---------|------|
| 2026-05-16（今夜） | `/ja/cenomar/` | ¥61,000（フル）/ ¥16,500（オンライン代行） | 強いページから着手 |
| 2026-05-18 | `/ja/psa-shussei-cost/` | ¥61,000 / ¥16,500 | 「cost」KWと相性最強 |
| 2026-05-20 | `/ja/nbi-clearance/` | ¥39,000〜 | アポスティーユ込み |
| 2026-05-22 | `/ja/haigusha-visa-shorui/` | ¥94,000（パック） | パック誘導 |

**価格ブロックの書き方の型**:

```
【料金・納期の目安】
・<書類名>取得＋アポスティーユ＋DHL：¥XX,XXX（税込・送料込み）
・納期：約4〜6週間
・お支払い：着手金50%・書類確認後50%

▼ もっと早く・安く済ませたい方へ
提出先がe-Certificate（電子書類）を受理する場合は
「PSAオンライン申請代行 ¥16,500（税込）」をご検討ください。
紙原本・物理アポスティーユが必要な方は上記フルサービスが確実です。
```

**禁止事項**:
- 「対象外です」「ご遠慮ください」と切る表現は使わない（¥16,500プランへ誘導する形で振り分ける）
- 1日に複数ページへ追加しない
- `<Pricing />` コンポーネント埋め込みでの一括対応は禁止

**完了後**:
- 2週間Search Console観測 → 問い合わせ質の変化を確認
- 効果あれば他ページ（`/ja/gaimen-kirikae-guide/` 等）へ展開

---

## Future Content Tasks (凍結明け以降)

### EN ページのコンテンツ日本語バイアス修正

**背景**: ENページは元々JAページをベースに作られたため、英語圏向けではない内容が混入している。

**具体的な問題**:
- 英語ページ内に日本語テキスト（例: 「配偶者ビザ」）が混入している
- Japan向けのビザ・婚姻手続き説明が英語ページの主軸になっている
- 本来のターゲット（米国・カナダ・オーストラリア・UAE・マレーシア等の海外在住フィリピン人OFW）には無関係な情報が「雑音」になっている

**やること**:
- ENページを日本語ページの翻訳ではなく、グローバルOFW向けのコンテンツとして独立して書き直す
- 日本語テキストの混入を除去する
- 国別セクションの優先順位をUSA・Canada・Australia・UK・UAE中心に組み替える

**実装ルール**:
- これはコンテンツ文言の変更であり、SEO構造（hreflang・canonical等）には触れない
- 1ページずつ実施し、2週間Search Consoleで効果を確認してから次のページへ
- 着手順: `/en/cenomar/` → `/en/psa-birth-certificate-cost/` → 他ENページ
- **開始可能時期: 即時可能**（コンテンツ文言のみの変更のため、SEO凍結対象外）
- SEO構造（Phase B: hreflang reciprocity修正・lastmod個別化等）は 2026-04-30（凍結明け）以降

## 2026-04-26 セッションサマリー（GSC分析・凍結対応）

### 完了したこと

1. **GSC データ分析**（3ヶ月/28日/7日/24h × 全体/Japan）
   - 3/28-3/30 hreflang 全削除事故からの回復状況: 約30-50%回復（impressions ~33-58/day vs 事故前 ~120/day）
   - 直近7日が28日平均より悪化（58→33/日）の原因分析: 統計ノイズ・hreflang echo phase・JSバンドル肥大・4/22の Footer 7コミット連発による全サイト再評価が複合
   - GSC Pages タブ分析（83ページ）で問題ページ特定

2. **B+C 実装** （PR `claude/wait-for-next-5q8fO`、コミット `72443b3`）
   - **B (EN日本語バイアス除去)**: `pages/UsVisaDocsEn.tsx` の関連リンクから "Japan spouse visa" 訴求を CENOMAR サービスに差し替え
   - **C (CWV最適化)**: `components/FloatingChatWidget.tsx` の mount を `requestIdleCallback` でアイドル時に遅延（hydration 直後の余計な re-render を回避）

3. **インフラ検証**（curl で本番確認、2026-04-26）
   - 旧URL全リダイレクト正常: `/kika-shinsei-guide/`、`/nbi-clearance/`、`/company/`、`/cenomar-guide/`、`/nbi-clearance-guide/`、`/jp/` すべて 301 ✅
   - `/ja/psa-shussei-cost`（スラッシュなし）→ `/ja/psa-shussei-cost/` 301 正常 ✅
   - GSC に残るインプレッションは Google インデックスキャッシュラグで、対処不要

4. **CTR改善案ドラフト** （`docs/seo-todo-post-freeze.md` Phase F に保存、コミット `728f776`）
   - `/en/psa-birth-certificate-cost/`（578 impr / 0.2% CTR / pos 9.1）が最重要
   - 4/30 凍結明けに段階適用する title/description 案を全 5 ページ分作成済み

### やれなかった・凍結明け（2026-04-30以降）にやること

**最優先（4/30 当日に着手可能）**:

1. **`/en/psa-birth-certificate-cost/` の title/description 改善を先行適用**
   - 場所: `scripts/prerender.ts:524-525`
   - 詳細: `docs/seo-todo-post-freeze.md` Phase F 参照
   - 適用後 2 週間 Search Console で CTR 観測 → 効果確認後に次ページ展開
   - **同日に複数ページ変更しないこと**（CLAUDE.md ルール）

2. **`/ja/psa-ecertificate-nihon/` を sitemap.xml に追加**
   - 4/25 にページは追加済みだが sitemap 未反映
   - `npm run build` で自動再生成される（`prerender.ts` が sitemap を再構築）
   - 同時に `urlMap.ts` の整合性確認

**凍結明け以降の段階展開（Phase F の残り、各 2 週間観察期間）**:

3. **`/en/cenomar/` JSON-LD の Japan 参照を除去**
   - `pages/CenomarGuideEn.tsx:25` description から "Japan" を削除
   - `pages/CenomarGuideEn.tsx:32` areaServed から 'JP' を削除
   - 本文 Japan セクションは 2026-04-27 に削除済み。JSON-LD のみ残存

4. `/en/cenomar/` の title を informational から transactional 表現に変更
4. `/en/document-checklist-by-visa/` description から "Japan spouse visa" を除去（グローバル OFW 向け整理）
5. `/ja/haigusha-visa-shorui/` の title 内固定日付を `SEO_YEAR_MONTH_JA` 変数化

**Phase B の残課題（`docs/seo-todo-post-freeze.md` Phase B 参照）**:

6. `/en/f-6-philippines-documents/` の hreflang reciprocity 修正（KO は EN を指すが EN は出していない）
7. sitemap lastmod の個別日付化（現状全ページ同一日付）
8. JSON-LD dateModified の個別化
9. `useMeta.ts` の hreflang 再設計（hydration 中の一時消失問題）
10. PSA 単品プラン追加（受注の 40% が PSA 系なのに料金表示なし）
11. クレカ決済バッジを CTA 近くに追加（Stripe 既存実装の可視性向上）

**継続観測**:

- 4/30 まで impressions が ~120/day ベースラインに戻るか週次確認
- 戻らない場合は canonical 競合・content quality を追加調査（Phase B2）

---

## 2026-05-03 セッションサマリー（GSC分析・インフラ検証・最終診断）

### 検証結果（curl で本番確認）

| 検証項目 | 結果 |
|---------|------|
| sitemap.xml | 114 URL・hreflang en/ja/ko/x-default 全出力 ✅ |
| /ja/cenomar/ hreflang | 3言語+x-default 正常 ✅ |
| canonical | self-canonical 正しく設定 ✅ |
| trailing slash | スラッシュなし→あり 301 正常 ✅ |
| robots.txt | クローラー・AIbot 全許可 ✅ |

**インフラは完全に健全。現在の構造にバグはない。**

### 最終診断

- **事故**: 3/29〜3/30 にhreflangをHTML・sitemapから全削除、4/2に復旧（3日間消えた）
- **打撃**: 前後10日間の40+コミット連発が重なり、Googleが「構造不安定サイト」と判定
- **現状**: Google インデックス ~35件（Bing 99件と大幅乖離）、impressions はピーク比 10〜25%
- **見通し**: 7月末（事故から4ヶ月）までに 70〜80% 回復が期待値

### 今やること（3つのみ）

1. **GSCで主要ページを手動「インデックス登録リクエスト」**
   - `/ja/cenomar/`（0クリック/55インプレ）
   - `/ja/gaimen-kirikae-guide/`（0クリック/47インプレ）
   - `/ja/psa-shussei-cost/`（pos 1.24 なのに 0クリック）
2. **GSCで sitemap.xml を再送信**（削除→再登録で強制再クロール）
3. **`/en/psa-birth-certificate-cost/` の title/description 改善**（Phase F、1ページのみ）

### 絶対にやってはいけないこと（回復完了まで）

- hreflang・canonical・URL構造・noindex・robots.txt に一切触らない
- 同一日に複数ページの SEO 変更をしない
- Footer など全サイト共通コンポーネントへの連続コミットを避ける
  （4/22 の Footer 7連続コミットが Google の全サイト再評価を誘発した可能性あり）
- レベル4変更であっても、1コミットで30ファイル以上の共通コンポーネントを一括変更しない
  （SEO構造への影響はないが、Googleが「サイト全体が更新された」と判断して全ページ再クロールを誘発する可能性がある。分割してデプロイすること）

---

## Build & Deploy

```bash
npm run build    # runs lint-seo.sh → vite build → prerender.ts
```

- Pre-render generates static HTML in `dist/` with SEO metadata baked in
- Sitemap is auto-generated by `prerender.ts`
- Deployed on Cloudflare Pages

## Key Files

| File | Purpose |
|------|---------|
| `scripts/prerender.ts` | Static HTML generation, hreflang injection, sitemap generation |
| `scripts/lint-seo.sh` | Pre-build SEO validation |
| `lib/useMeta.ts` | Client-side meta tag updates |
| `lib/urlMap.ts` | EN-JA URL mapping for hreflang |
| `lib/seoDate.ts` | Centralized SEO date constants |
| `public/sitemap.xml` | Auto-generated sitemap with hreflang |
| `public/robots.txt` | Crawler directives |
| `public/_redirects` | 301 redirects and trailing slash normalization |

## UI検証ルール（Verification Rule）

ユーザーから「検証して」「確認して」「verify」などの指示があった場合、コードレビューだけでなく**必ずスクリーンショットで目視確認**を行う。

### 手順

1. **devサーバーを起動**（未起動の場合）
   ```bash
   /home/user/rescue-LP/node_modules/.bin/vite --host 0.0.0.0 --port 5173 &
   sleep 3
   ```

2. **PC・スマホ両方のスクリーンショットを撮る**
   - スマホ: `playwright screenshot --browser chromium --viewport-size "390,844" --wait-for-timeout 4000 <URL> <出力>.png`
   - PC: `playwright screenshot --browser chromium --viewport-size "1280,800" --wait-for-timeout 4000 <URL> <出力>.png`
   - または node スクリプトで複数セクションをターゲット撮影

3. **Read ツールで画像を読み込んで目視確認**し、問題があれば即修正

4. **確認項目の例**
   - レイアウト崩れ（2列が1列になっていないか等）
   - ボタンテキストの折り返し
   - 要素の重なり・隠れ
   - PC/スマホ両方で想定通りのレイアウトになっているか

### 使用ツール
- `playwright`（`/opt/node22/bin/playwright`）: CLIで手軽にスクリーンショット
- node スクリプト + `playwright` npm モジュール（`/opt/node22/lib/node_modules/playwright/index.js`）: 特定セクションのクリップ撮影に使用

## PR・コミット運用ルール

### ユーザーの認知特性への適応

ユーザーはワーキングメモリが弱い（WAIS-IV WMI: 97）。「後でやろう」は機能しない。思いついたことはその場でやりきる必要がある。この前提でPR運用を設計する。

**Claudeがやること：**
- ユーザーが「これ直したい」と言ったら即着手する
- 着手前に「同じテーマで他に気になってることはありますか？今ここで全部出してください」と聞く
- 一通り出し切ってから、まとめて1コミット・1PRにする
- セッションをまたぐ持ち越しタスクはCLAUDE.mdに書き残す（ユーザーが覚えなくていい）
- 「後で」「次のセッションで」は使わない

### PRの粒度

- **PRは「1セッションの1テーマ」を単位とする** — セッション内で出し切ってから1PR
- **小さな修正は同じセッション内の関連変更とまとめて1PR** — セッションをまたいで待つ必要はない
- **緊急バグ修正のみ即時PR可**（本番に影響するもの限定）

### PRを作るタイミング

| 状況 | 対応 |
|------|------|
| 1箇所直した・他にもある | 「他にもありますか？」と聞いてからまとめてPR |
| 1テーマ分出し切った | PR作成 ✅ |
| セッションをまたぐ持ち越し | CLAUDE.mdのFuture Tasksに書き残してコミット |

### ブランチ戦略

- ブランチ名は作業テーマを反映させる — 例: `feat/cenomar-en-content`, `fix/cta-button-mobile`, `seo/title-optimization`
- 1ブランチに複数コミットを積んでからPRを出す（コミット単位でブランチを切らない）

### 目安

- **1セッション1〜2PR以内**を上限の目安とする
- 同じテーマの変更はそのセッション内でまとめてからPRにする

---

## 2026-07-09 セッションサマリー（問い合わせKPIレポート分析・GSC実データ監査・title/descバグ発見）

### 完了したこと（PR #322・ドラフト・main未マージ）

1. **問い合わせKPIレポート分析**：全問い合わせ55件中、英語問い合わせの76%がChatGPT経由と判明。LLMO（AI最適化）が実際に受注を運んでいる実証データ。
2. **GSC Performance実データ（過去6ヶ月）分析**：国別・サービス別・クエリ別に集計。日本市場はNBI/DFAアポ/LTOが1ページ目上位なのにCTRゼロの取りこぼしが多数あることが判明。米国は表示3,103でクリック1（価格調べ層・非顧客）と確認、深追い不要と結論。
3. **NBIページ（`/ja/nbi-clearance/`）のhydration時title劣化バグ修正**：`useMeta()`が`prerender.ts`の正しいtitleを古いtitleに上書きしていた。
4. **中東2ヶ国（Saudi Arabia・Kuwait）着地ページ新規追加**：既存の国別テンプレート方式（`lib/countryConfig.ts`）で追加。
5. **`/en/psa-birth-certificate-cost/`（GSC最大表示 2,554impr）のtitle/desc同期修正**：4/30のCTR改善titleがJS側で古いtitleに戻されていたバグを実機Playwright検証で確認・修正。
6. **サイト全体のtitle/descバグ監査**：117ルート中、**85ページで「`useMeta()` vs `prerender.ts`」のtitle不一致**を検出（実機検証込み）。国別テンプレート13ページは`description`が「Applying for X visaType?」vs「Moving to X?」で共通して不一致。

### 今後のタスク（持ち越し・別セッション・別日程で対応）

#### A. 対症療法の続き（残り約84ページのtitle/desc同期修正）
- 原因：`pages/*.tsx`の`useMeta()`（hydration後にJSがtitleを上書き）と`scripts/prerender.ts`の静的title/descriptionが長期間の個別編集で乖離。Googleの2パスレンダリングで不安定なsnippetが出るリスク。
- 対応方針：`prerender.ts`側（Googleが実際に見る静的HTML）に`useMeta()`を合わせる。**GSC表示回数順に1回5〜10ページ・複数セッションに分散**（1コミット20ファイル未満・1日5コミット未満厳守。5/11 65ファイル一括変更→15日後-3位下落の教訓に基づく）。
- 優先度上位の残り（表示回数順）：`/ja/`(558)・`/en/cenomar/`(536)・`/en/drivers-license-conversion/`(442)・`/ja/apostille/`(410)・`/en/pricing/`(377)・`/ja/gaimen-kirikae-guide/`(349)・`/en/apostille/`(335)・`/ja/haigusha-visa/`(308、旧月ハードコード「2026年3月版」も混在)・`/en/apostille-processing-time/`(292)・`/en/apostille-fee/`(237)・`/en/nbi-clearance/`(219) ...以下略。詳細な全85件リストと生データは本セッションの監査スクリプトを再実行すれば再現可能（`scripts/prerender.ts`と各`pages/*.tsx`の`useMeta()`呼び出しを機械比較）。

#### B. 根治（Aが一巡してから着手）
- `useMeta.ts`と`prerender.ts`のtitle/description二重管理を構造的に解消。単一ソース化（例：ページごとのメタ定義を1箇所にまとめ、prerender.tsとuseMeta()呼び出しの両方がそこを参照する設計）。
- 既存の「Phase B残課題」に記載の「`useMeta.ts`のhydration中の再設計」と統合して対応。

#### C. 新規着地ページ2本（②結婚・③帰化、両方作る）
- **②結婚**：配偶者ビザ・国際結婚の「必要書類」着地ページ。GSCで「配偶者ビザ フィリピン 必要書類 一覧」pos80.5、「国際結婚 フィリピン 必要書類 一覧」pos80、「カナダ 配偶者ビザ フィリピン 書類」pos96等、本命クエリが深く沈んでいる。日本＋カナダ/UK/フランス等の組み合わせを想定。
- **③帰化**：帰化申請の「必要書類・代行」着地ページ強化。「帰化申請 フィリピン 代行」pos39.5、「帰化申請 psa」pos38、「フィリピン 帰化 書類 代行」pos51.5。既存`/ja/kika-shinsei-guide/`はガイドはあるが「代行」検索意図への接続が弱い。書類点数が多く高単価になりやすい層。

#### D. LLMO強化（料金・納期・手順のプレーン明文化＋構造化データ、未着手）
- ChatGPT経由の受注導線（問い合わせの76%）を太くするため、主要サービスページに料金・納期・手順をLLMが抜き出しやすい形（プレーンテキスト・箇条書き）で明記。
- FAQ/HowTo/DefinedTermSet構造化データを主要ページに追加。

#### E. 保留中の意思決定（ユーザーのYes/No待ち）
- **JAトップページ（`HomeJa.tsx`／`Hero.tsx`）のH1を「書類の羅列」から「国際結婚が主柱」の見せ方に寄せるか**：SEOレベル3・共通Heroコンポーネントの変更にあたるため、着手前にユーザーの明示的な承認が必要。実データ上、ENトップは既に結婚主軸の訴求になっているが、JAトップは書類名の羅列のままという非対称が残っている。

#### F. 継続監視
- PR #322：CI green（seo-gate・Cloudflare Pages）・レビューコメントなし。**main mergeは絶対禁止**（2026-07-15まで、解除は「main merge」明示入力のみ）。
  状態が知りたいときにその都度確認する。**定期的な自動監視は仕掛けない**（冒頭「PR の自動監視をしない」参照）。

---

## 2026-11-27 セッションサマリー（GSC落ち込み分析・トップページ整理・title月表記）

以下を PR #520 で main にマージ済み（2026-11-27・squash `0c87856`・判定🟡）。
**2026-12-11 まで他の共通コンポーネント・構造変更を出さない**（下記4の5ページの title 再変更も同日まで行わない）。

1. 3言語トップに「トップに戻る」ボタン（右下）
2. 日英トップの「残り◯件を見る」系の開閉を廃止（FAQ のアコーディオンは維持）、JA Hero の写真に紺のオーバーレイ
3. JA トップの重複ブロック整理（案内箱の統合・DiyRisks 削除・GuideLinks 削除・事例 3→2 件）
4. title の「2026年4月」を年表記へ（5ページ: `/ja/nbi-clearance/` `/en/nbi-clearance-overseas/`
   `/ja/psa-ecertificate-nihon/` `/ja/psa-shussei-shomeisho/` `/en/psa-birth-certificate/`）

### 持ち越しタスク

#### 要確認: ローリングバケツの日数が食い違っている
- 本ファイルと `docs/merge-schedule.md` は「ローリング**7日**」、`merge_pull_request` 前のフックは「ローリング**14日**」を要求する。
- #520 は7日で判定してマージし、事後に14日へ寄せた。どちらを正とするかユーザーに確認して揃える。

#### G. title に「2026年4月 / April 2026」が残るページ（残り約60ページ）
- `lib/seoDate.ts` の `SEO_MONTH` は**書き換えない**（60ページ超の title が一斉に変わる）。
- 表示回数順に **1回5ページ** ずつ、`pages/*.tsx` の `useMeta()` と `scripts/prerender.ts` の両方を年表記へ。
- 国別ページ（`/en/qatar/` 269impr など）は `CountryDocsEnTemplate.tsx` と `prerender.ts` の
  テンプレート1行で全国別ページの title が変わるため、5ページ枠に収まらない。扱いはユーザーに確認する。
- 次の候補（3か月 impressions）: `/ja/`(134)・`/en/`(132)・`/ja/ryokin/`(117)・
  `/ja/kika-shinsei-guide/`(111)・`/ja/kokusai-kekkon-guide/`(71)

#### H. 全ページ共通の評価マークアップ（aggregateRating）をトップ以外から外す — 2026-12-15 以降・単独デプロイ
- 現状: `scripts/prerender.ts` の `buildLocalBusinessJsonLd` が全138ページに同一の
  `aggregateRating`（4.8 / 47件）を出力。自社サイト上の自社評価は Google の星表示の対象外で、
  評価が本文に見えないページにも入っている（ガイドライン不適合）。順位下落との因果は未確認。
- 対応: トップページのみに残し、他ページの JSON-LD から外す。**構造変更（JSON-LD）・全ページ波及**。
- ユーザー承認済みの方針（2026-11-27）: 11/4・11/7・11/15 の構造変更の余震期間を避け、
  **12月中旬以降に単独で出す**。前後7〜14日は他の構造・共通コンポーネント変更を止める。

---

## 🚫 量産ページを作らない（2026-12-06 ユーザー決定）

**背景**: 2026年8月を頂点に9月から順位が下がり続けた主因は、型を使い回したページの多さだと判断している（ユーザーの見立てと同じ）。
2026-12-06 の Search Console「ページ」で、インデックス済み73・未登録67。未登録のうち41が「クロール済み - インデックス未登録」。
その41のうち8が国別テンプレートのページ（`/en/uae/` `/en/hong-kong/` `/en/norway/` `/en/new-zealand/` `/en/singapore/` `/en/canada/` `/en/switzerland/` `/en/australia/`）で、
残りにも同じ構成で言い回しだけ変えたページが並ぶ。「手動による対策」は *No issues detected*（同日確認）。

**新しいページを作るときの決まり**:

1. そのページにしかない実例か、現地で確かめた事実があるときだけ作る。無ければ既存ページに加筆する。
2. 国名・都市名・書類名だけを差し替えたページは作らない。国ごとの違いは1ページの中の表にまとめる。
3. 国別・都市別のページは、その案件を実際に終えてから作る（窓口・日数・手数料・つまずいた点が書ける場合のみ）。
4. ページごとに構成を変える。見出しの順番や段落の型をそろえない。
5. 「選ばれる理由」「よくある質問」「CTA文言」を複数ページに同文で置かない。
6. 実例は事実どおりに書く。完了していない案件を取得実績として書かない。メール・台帳で事実を確かめてから書く
   （2026-12-06: LCRページの事例3に「PSAから取得できず」と誤記 → 実際は「DFAが補足書類としてForm 1Aを要求」。#526 で訂正）。

**評価マークアップ（aggregateRating）について**: Google は、自社サイト上の自社評価は星を表示しないだけで削除は不要、
これだけで手動対策にはならない、と公式に説明している（2019-09-16 Search Central Blog）。順位下落の原因ではないと判断し、
「持ち越しタスク H」は優先度を下げる（やる場合も急がない）。

---

## 新サイト（ユーザーの配偶者の個人事業）の方針メモ（2026-12-06・未着手）

ユーザーの配偶者が個人事業として運営する、英語のみの別サイトを作る構想。ph-document.com の英語ページは消さず、hreflang もそのまま残す。
このメモは新サイト用リポジトリができたら、そちらの CLAUDE.md へ移す。

- **客層**: フィリピン人と結婚する外国人、海外在住フィリピン人（OFW）。支払うのは外貨を持つ配偶者側であることが多い。
- **切り口**: セブ在住のフィリピン人本人が窓口へ行って取る。結婚の手続きの流れに沿って、実例で書く。運営者が女性であることに合わせ、やわらかく親しみのあるデザインと一人称の文章にする。
- **ph-document.com との分け方**（Google の doorway abuse に当たらないための条件）:
  1. 文章・画像・ページの型を使い回さない（翻訳・書き直しも不可）。
  2. 問い合わせ先・WhatsApp・支払い口座は配偶者の事業のものにし、IGRS の受信箱へ転送しない。
  3. 2つのサイトを互いにリンクしない。
  4. 同じ話題でも別の立場から書く。
- **載せる情報は事実のみ**: 実在の屋号・登録番号・住所・連絡先で運営する。架空の運営者、作り物の口コミ・実績は載せない。
- **開始時の構成（7ページ）**: トップ／結婚に必要な書類を海外から取る／大使館認証が必要な国／PSAの記録に問題があるとき（LCR取得を含む）／結婚後の書類／料金／運営者・問い合わせ。
- **作り方**: 英語のみ（hreflang 不要）。国別・都市別ページは作らない。上の「量産ページを作らない」の決まりをそのまま適用。
  公開前に、新ページの文章を既存の全ページ（ph-document.com 側も含む）と突き合わせる類似度チェックを入れる。
- **屋号（2026-12-06 ユーザー指定）**: 「T & D WS」（& は記号。ユーザーが文字で入力した表記）。
- **デザインの方向（2026-12-06 ユーザー指定）**: かわいらしくする必要はないが、やわらかめにする。
  世界へ出ていく OFW と、結婚して新しい生活を始める人の「明るい未来」に合う見た目にする。
- **運営者名（2026-12-06 ユーザー指定）**: Dina Rojas。氏名は大きく見せず、事業情報の表に1か所だけ載せる。
- **文体（2026-12-06 ユーザー決定）**: 本文は「I」で書く（「We」は使わない）。窓口へ行くのは配偶者・ランナー・ユーザーの
  いずれかなので、「毎回本人が行く」とは書かない。
- **強みの見せ方（2026-12-06 ユーザー決定）**: 「ランナーがいる」ではなく「フィリピン全土にネットワークがある」と書く。
  全国どの市町村の LCR にも行け、PSA・DFA・NBI・PRC も取れることを前面に出す。
- **トップページの見本（2026-12-06 作成・未公開）**: 朝焼けの空と飛行機の軌跡を主役にした1枚。料金・登録番号・住所・連絡先・写真は「要確認」の枠のまま。
- **料金（2026-12-06 ユーザー決定）**: IGRS の英語料金より安くしない（IGRS の客が安いほうへ流れるのを防ぐ）。
  IGRS の端数を切りのよい数字に丸める: PSA原本＋DHL US$200（IGRS 199）／PSA＋DFA認証 US$350（349）／
  LCR現地取得 US$400〜（399〜）／LCR捜索・特別対応 US$500〜（499〜）。値引きの下限も IGRS と同じにする。
  NBI US$400（IGRS 399・DHL別）／結婚セット（PSA出生＋CENOMAR・アポスティーユ付き）US$400（399）／
  結婚セット＋NBI US$700（699）／PRC と大使館認証は IGRS と同じく個別見積。
  IGRS 側の英語料金を変えるときは、こちらも合わせて見直す。
- **自分で申請した人向けの商品（2026-12-06 ユーザー発案）**: 公式サイトで自分で注文したが海外配送できず、家族にも頼みたくない人の
  「受け取りと転送」US$150（**送料は含まない。DHL は実費を別途**）。支払いだけの代行 US$100（IGRS 90）、
  申請入力＋支払い US$200（IGRS 180）。政府手数料は別。ページでは公式での注文手順は説明しない（US$350 の商品を食わないため）。
- **IGRS の英語ページの検索実績（Search Console・2026-06〜12 の6か月・/en/ のみ）**: 710語・表示3,366・クリック12。
  料金調べ（how much is psa birth certificate など）1,601／PSA Serbilis・Helpline の指名検索 481／アポスティーユ・認証 500（平均34位）／
  CENOMAR 441／NBI 348（うち204は国内向けの1語）／依頼先を探す語（document retrieval service など）194（平均25位）／
  結婚 111（平均34位）／LCR 2／PRC 0。支払い代行（linkbiz・card など）は 0。海外配送は約30。
  料金調べと指名検索は客にならない。新サイトは、依頼先を探す語・アポスティーユ・結婚証明書・海外からの CENOMAR・NBI のうち、
  IGRS が20位より下にいる語を狙う。トップの「止まった申請」区画は「海外へ届かないとき」の1項目に縮め、支払い代行は料金表の行だけ残す。
  表示回数は IGRS が出た回数であり、市場全体の検索数ではない。
- **AI・検索向けの裏側の設定（2026-12-06 作成・見本の段階）**: `robots.txt`（全クローラー許可。OAI-SearchBot・ChatGPT-User・GPTBot・
  ClaudeBot・Claude-SearchBot・PerplexityBot・Google-Extended などを明記）、`sitemap.xml`、`llms.txt`（事業・料金・進め方の平文の要約）、
  トップの `<head>` に canonical・OGP・JSON-LD（WebSite／ProfessionalService＋料金の OfferCatalog／WebPage／BreadcrumbList／FAQPage）。
  JSON-LD に評価（aggregateRating）や口コミは入れない。FAQPage は、ページに見える「Questions people ask first」と同じ文にする。
  hreflang は英語のみのため不要。ドメインは `__DOMAIN__` の仮置きで、決まったら `set-domain.sh` で一括置換する。
  下層ページを作るときは、各ページにパンくず（BreadcrumbList）と、そのページだけの JSON-LD を入れる。
  Cloudflare に置く場合は「AI ボットをブロック」の設定を必ずオフにする。
- **納期（2026-12-06 ユーザー決定）**: IGRS の表記に合わせる。PSA 紙原本は「約3〜4週間」（IGRS 日本語トップ）、
  アポスティーユ付き・NBI・結婚セットは「約3〜5週間」（2026-12-06 ユーザー決定。競合が3〜5週間で、実際に6週間かかることは少ないため。
  IGRS 英語ページは「4〜6週間」のまま）。日数は「入金と必要情報がそろった日」から数え、役所から追加書類を求められて待つ分は含めない、と明記する。
  **LCR 現地取得は PSA より時間がかかる（ユーザー指摘）。日数は書かず「町によって変わる。見積に書く」とする。**
  IGRS 料金ページの「usually 2–3 weeks」は Feasibility Assessment（特殊案件の調査）の納期で、LCR の納期ではない
  （2026-12-06 に取り違えて見本へ入れ、同日訂正）。実例がたまったら実際の日数に置き換える。
- **作るページの一覧（2026-12-06 提案・ユーザー確認待ち）**:
  公開時の7ページ: `/`（トップ）／`/marriage-documents/`（フィリピン人と結婚するための書類）／`/apostille-or-embassy/`（アポスティーユか大使館認証か。
  国ごとの違いは1ページの表にまとめる）／`/civil-registry-copy/`（市町村の民事登録所＝LCR の写し、記録に問題があるとき）／
  `/after-the-wedding/`（PSA 婚姻証明書と結婚後の書類）／`/prices/`（料金と納期）／`/about/`（運営者・進め方・問い合わせ）。
  ユーザー指示で公開時に足す8ページ目: `/vfs-document-authentication/`（VFS Global 経由の認証。ドイツの実例を軸に、IGRS の文章は使わず書き下ろす）。
  大使館認証は `/apostille-or-embassy/` とトップ・料金表に明記する。
  実例ができてから足す5ページ: `/cenomar-from-abroad/`／`/nbi-clearance-from-abroad/`／`/receive-and-forward/`／`/prc-documents/`／`/cases/`（実例集。1ページに足していく）。
  作らないページ: 国別・都市別、料金調べ向け（how much is PSA）、PSA Serbilis・Helpline の解説。
- **競合と料金の位置（2026-12-06 調べ）**: 公式は PSA Serbilis が海外配送に対応（証明書は数ドル〜20ドル＋DHL 別払い）、
  DFA のオンライン申請は PSA＋アポスティーユで 500〜750 ペソ（国内配達）。競合「Process First」は料金非公開・3〜5週間・前払いなし（書類ができてから請求）・
  WhatsApp 窓口・登録番号や口コミなし。T & D WS が値段で勝てるのは LCR 現地取得（他社 US$350＋DHL 約100）。PSA 原本だけの US$200 は公式と比べると弱い。
  受注に効くのは値下げではなく、支払い条件（半額前払い・残りは書類の写真確認後）、支払い方法の明記、実物の写真、登録番号、実例1件。
- **顧客対応マニュアル（SOP-001）から見本へ反映したこと（2026-12-06）**: 「What I need from you to start」の区画を追加。
  全案件共通（記録上の氏名・生年月日・出生地・両親の氏名・提出先と期限）／PSA・CENOMAR（顔写真と署名が載った ID、同じ署名の委任状。
  署名が合わないと却下される＝第11条）／LCR（同上＋PSA Negative Certification、役場によっては公証済み SPA＝第13条）／
  NBI（初回か更新か、Form No. 5 の指紋と採取担当者の氏名・署名・公印、2×2写真、パスポートの本人情報と署名のページ、委任状＝第12条）。
  進捗は filed / processing / issued / on its way の4語で伝える（第7条）。返信は1営業日以内（IGRS と同じ）。
  第3条に従い、利用サービス・申請ルート・外注先の名前はサイトに書かない。
  **「その日のうちに」「すぐに」「そろった日に着手」など、当日対応の約束は書かない（2026-12-06 ユーザー指示。実習中は守れないため）。**
  時間の約束として残しているのは「1営業日以内に返信」（IGRS と同じ）だけ。
- **見本の自己評価と直し（2026-12-06）**: デザインと文章は競合より上、信用の材料（写真・登録番号・連絡先・実例・支払い条件）が無いので今のままでは受注は取りにくい、と評価。
  直した点: 最初の文を短くし書類名を1行に分離／料金を2番目の区画へ繰り上げ／小さい商品（受け取りと転送・支払い代行）を別表に分離／
  「着手に必要なもの」を開閉式に／見出しに検索される語を入れた（Which Philippine documents you need, step by step など）／スマホ画面下に問い合わせボタンを固定。
  残る課題: H1 に検索語が無い（感情の見出しを優先）、内部リンクが無い（下層ページ未作成）、写真が1枚も無い、被リンク・Google ビジネスプロフィール・Facebook ページが未着手。
- **下層ページを作成（2026-12-06・見本の段階・未公開）**: トップ＋7ページの計8ページ。各ページに固有の title・description・H1（検索語入り）・
  canonical・パンくず（表示と BreadcrumbList）・WebPage の JSON-LD、共通のヘッダーとフッターからの内部リンク、sitemap.xml に全8 URL。
  本文の型はページごとに変えた（定義リスト／2ルート比較＋国の表／手順の時系列／2つの場合分け／国ごとのブロック／料金表／事業者情報）。
  類似度（6語の連なり）: ページ同士は 0〜8%、料金ページのみ 24%（トップの料金表と重なるため）。IGRS の英語73ページとは 0〜4%。
  国の表は IGRS の `lib/countryConfig.ts` の認証区分（13か国）を事実として使い、文章は書き下ろした。T & D WS としての実例は無いので、実例・実績は書いていない。
  作業場所はセッション内の `/home/claude/tdws-site`（`build.py` が `dist/` と `preview/` を生成）。**まだリポジトリに入れていない**。新サイト用リポジトリができたら移す。
- **デザインの2回目の手直し（2026-12-06・ユーザー「もっといい感じに」）**: 最初の画面を1枚の朝焼けの景色にした（太陽・海・島影・飛行機の軌跡がスマホの1画面に収まる）／
  全国ネットワークの区画に、セブを中心に線が伸びる簡略化したフィリピンの地図／紹介欄の写真枠に「COLLECTED IN PERSON · CEBU · PHILIPPINES」の丸い印／
  料金・着手に必要なもの・質問の区画を暖色の白に／下層ページの見出し部に昇る太陽／スマホの固定ボタンは最初の画面と問い合わせ欄では隠す。
  実在の人物・窓口の写真は使っていない（素材が無いため。入手したら差し替える）。
- **支払いと連絡（2026-12-06 ユーザー決定）**: 2回払い。Wise、RCBC（フィリピンの口座）、PayPal。報告は WhatsApp か Facebook Messenger。
  2回目の時期は「書類の写真を確認した後・発送前」（2026-12-06 ユーザー確認済み）。
  口座・WhatsApp・Messenger は配偶者の事業のものを使う（IGRS と同じものを使うと、別事業に見えなくなる）。
- **WhatsApp（2026-12-06 ユーザー決定）**: T & D WS の問い合わせはユーザー本人の番号 0966 493 5792（+63 966 493 5792、`wa.me/639664935792`）で受ける。
  通常の WhatsApp でよい（Business は必須ではない）。IGRS のサイトが使っている番号（`wa.me/639452833727`）とは別の番号であることを確認済み。
  8ページすべての問い合わせボタン、JSON-LD（telephone・contactPoint）、llms.txt に反映した。プロフィール名は「T & D WS」にし、IGRS と同じ写真を使わない。
- **使い勝手の手直し（2026-12-06 ユーザー指示）**: スマホの上部にハンバーガーメニュー（全8ページへのリンク。JavaScript なしでも開く）／
  スクロールすると出る「一番上へ戻る」ボタン／問い合わせ欄に、書類名を押すと最初の一文が入った状態で WhatsApp が開くボタン6つ／
  下層ページの末尾に「Read next」で次のページへのリンク／キーボード用の「本文へ移動」リンク、ブラウザの帯の色、タブのアイコン。
- **メニューの名前は書類名にする（2026-12-06 ユーザー指摘）**: 客は書類名で探す（Search Console の検索語も書類名）。メニューと下のリンク一覧を、
  場面の名前（Marriage documents など）から書類名に変えた: CENOMAR, PSA birth certificate, NBI／PSA marriage certificate／
  Apostille or embassy attestation／Civil registry (LCR) copy／VFS Global／Prices／About／Home。各項目の下に場面の一言を小さく添える。
  残る課題: NBI だけ・CENOMAR だけを探す人の専用ページが無い（今は結婚書類のページの中）。書類ごとのページは、型の使い回しにならない中身が書ける順に足す。
- **CENOMAR と NBI の専用ページ（2026-12-06 ユーザー指示）**: `/cenomar-from-abroad/` と `/nbi-clearance-from-abroad/` を追加し、計10ページ。
  型の使い回しを避けるため組み立てを変えた。CENOMAR＝「PSA の2通りの答え（CENOMAR／Advisory on Marriages）」の表→
  注文前に照合する4項目の表→署名の照合（顧客対応マニュアル第11条）→法的婚姻要件具備証明書との違い→新しさ→料金。
  NBI＝「2つの質問で道が決まる」（初めてか・名前は同じか→初回か更新か）→封筒に入れるもののチェック表（マニュアル第12条）→
  更新の場合→遅れる原因3つ（ヒット・指紋の用紙・署名）→有効期間1年→料金。
  類似度: ほかの T & D WS ページと 4〜5%、IGRS の英語73ページと 0%。メニューは CENOMAR／NBI clearance を独立させ、
  結婚書類のページは「Marriage set」とした。結婚書類ページとトップの全国ネットワーク欄から2ページへリンクを張った。
  書いていないこと: 実例、NBI の当日発行などの速さの約束、利用している申請サービスの名前（第3条）。
- **社内のノウハウはサイトに書かない（2026-12-06 ユーザー指示）**: 顧客対応マニュアルの聞き取り項目や、失敗を防ぐ確認手順は内部情報。
  真似されないよう、サイト・llms.txt には書かない。書いてよいのは、NBI・PSA・DFA が自分で公開している要件（例: NBI Form No. 5、2×2写真、
  パスポートの写し）と、客に約束すること（料金・日数・写真を送る・追跡番号）だけ。
  同日に削ったもの: トップの「着手に必要なもの」の詳細一覧（→「受け取った一覧と ID の写真を送ってください」の一文に）／
  CENOMAR の4項目の照合表と署名照合の説明／NBI の「封をする前に写真を送る」と署名の項目／LCR の「役場に先に確認する」などの手順／
  結婚書類の「私が照合する」の一文／進捗を4語で伝える決まり／llms.txt の聞き取り項目。
- **事実確認の結果（2026-12-06 ユーザー回答）**: 配偶者はフィリピン生まれ・フィリピン育ち（運営者ページの記載どおり）／
  「My husband is not Filipino」は載せてよい／NBI の指紋は、警察で採れるかが国によって違うので言い切らない
  （「通常は大使館・領事館。国によっては地元の警察でも可。住んでいる国で確認を」に修正済み）。
- **紙のアポスティーユは付けられない（2026-12-06 ユーザー指摘・公的情報で確認）**: 2026-03-16 から DFA は PSA と CHED の書類に
  e-Apostille だけを発行し、紙のアポスティーユは出さない。条約外の国には DFA の Authentication Certificate。
  （出典: HCCH 通知 No.4 of 2026、在韓フィリピン大使館の告知、Manila Bulletin 2026-03-16）。印刷した e-Apostille は紙のアポスティーユにならない。
  新サイトの料金を組み替えた: PSA 紙原本 US$200（DHL込み）／**電子版のみ（e-Certificate＋e-Apostille、メール納品）US$250・約1〜2週間**（新設）／
  紙原本＋e-Apostille US$350（DHL込み）／結婚セットは「両方に e-Apostille」と表記。アポスティーユのページに「電子になった」節を追加。
  台帳との突き合わせ（2026-12-06）で足した行: 学校の書類（Form 137・成績証明・卒業証書・CHED/DepEd の認証）と LTO の運転記録を「Quoted」で料金表と全国ネットワーク欄に追加。
  PRC は需要0件だが、これから取りにいくので残す。追加1通の料金は未定（ユーザー判断待ち）。
  電子版 US$250 は Claude の案（台帳の英語成約は Peter US$210、見積 Konstantin US$349）。ユーザーは「良きに計らえ」。
  **IGRS 側の要修正（持ち越し）**: IGRS 英語の共通料金一覧（`components/Pricing.tsx`）と `/en/pricing/` に「US$349 with DFA physical Apostille」
  など紙のアポスティーユ前提の表記が残っている。共通コンポーネントの変更になるので、次の大きい変更の枠（12/12以降）で直す。
- **見本の公開状態（2026-12-06）**: ユーザーが見本（claude.ai の artifact）を「リンクを知っている人は誰でも見られる」設定にした。本番サイトではなく、検索には出ない。
- **未決定**: ドメイン、写真を載せるか、登録番号・住所・Messenger のリンク、取得できなかった場合の返金の扱い、実務の分担。

---

## 2026-12-06 セッションサマリー（LCR・LTO記録確認ページ公開、料金と失注理由）

### 本番に反映済み
- #528（2026-12-06）: `/en/lcr-document-retrieval/`（US$399〜／捜索・特別対応 US$499〜）と `/ja/lcr-shorui-shutoku/`（60,000円〜／80,000円〜）を追加。
  PSA再発行サポートを「10万円〜」→「8万円〜」に変更（料金ページ・トップ、EN/JA）。
- #526（2026-12-06）: `/en/lto-license-record-check/`（US$255）と `/ja/lto-menkyo-kiroku-kakunin/`（40,000円）を追加。LCRページの事例3を訂正。
- #527（2026-12-05・ユーザーがマージ）: 共通の料金一覧で NBI初回 55,000→60,000円、外免切替 50,000→60,000円、CENOMARフルセット 50,000→60,000円。

### 料金の現状と未決定
- 確定: NBI初回 60,000円、PSAフルセット 60,000円（ページによって 50,000円表記が残る。#525 を60,000円に直してから出す）、日本宛てDHL国際送料は別途6,000円。
- **外免切替は保留**。80,000円（US$510）へ改定する方針だったが、2026-12-05 に Sherwin Tan 様から
  「49,500円でも、より安い他社に依頼した」との辞退連絡があった。他社の金額を問い合わせ中。回答を見てから決め直す。
  現状の表記は共通の料金一覧 60,000円／法人4ページ 49,500円／英語 US$330 で不一致。
  LTO記録確認ページは「80,000円（US$510）に充当」と書いてあるため、外免切替の料金が決まったら合わせて直す。
- LCR現地取得: 他社（仲介会社）の見積は US$350＋DHL約US$100。当社は公開 US$399、相見積もり時は US$379 まで。
- 小俣様には「2026-12-17 までの申込みは60,000円」と案内済み。

### 次の大きい変更（共通コンポーネント・構造・20ページ超）の順番
- 直近の大きい変更は 2026-12-05 の #527（共通の料金一覧）。次は 2026-12-12 以降。
- 候補: #523（薄い32ページを Google のみ noindex）と、外免切替の料金一覧の改定。同じ7日窓には入れない。

### 未着手
- #525（送料別の表記）: PSAフルセットを60,000円に直し、最新 main に合わせ直す。
- VFS 専用ページ（ドイツの実績を軸に）。
- 既存ページどうしの類似度の一覧（似すぎているページを数字で出す）。
