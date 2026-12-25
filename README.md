# CatcherX Research Archive

捕手の認知-運動過程をVRで探究するCatcherXについて，これまでとこれからの発表，研究データ，分析，論文，スライド，ポスターを継続的に記録する研究アーカイブです．トップページから発表を選び，発表ごとのページから当時の成果や根拠データへ進む構成です．

本サイトはHTML，CSS，JavaScriptを中心とした静的サイトです．標準尺度の認証と回答保存に限り，Google Apps Scriptと非公開Googleスプレッドシートを使用します．

公開URL：<https://ryu-mei-15.github.io/CatcherX_Analysis_Lab/>

## 主な機能

- VR空間で捕手として配球を選び，構え，捕球し，結果から次の配球を考える基本体験
- 捕球後の持ち替え・塁送球，内野手の捕球・タッチ，走者到達によるアウト／セーフ判定
- EC2025，2025年度冬季中間発表，EC2026，WISS 2026，インタラクション2027を時系列で管理
- 投稿，採択，受賞，発表予定，資料公開を記録するCatcherX専用のお知らせページ
- 発表採択済み・予稿投稿済み・資料公開中・資料整理中・今後の発表目標を区別した発表別ページ
- EC2026公開版論文（IPSJ-EC2026006）のブラウザ内閲覧
- 実験結果から言えること・言えないこと・今後必要な検証の要約
- 予稿に掲載した制球誤差，ミット補正量，誤差低減率の公開
- プレイヤ，球速，投球コースによるプレイログの絞り込み
- 球到達位置に対する残差誤差，平均ミット移動量，制球誤差との相関の可視化
- プレイヤと球速を要因とする二元配置分散分析と偏η²
- 第3フェーズにおける参加者別の配球順序，球種，コース，球速，打者反応，捕球結果の閲覧
- 打者反応後の球種変更・コース変更に関する正確確率検定
- 3次元移動ベクトルの正規化内積による捕球方向一致度，到達率，残差誤差の比較
- 参加者・球速別の捕球成功率とWilson法による95%信頼区間
- セッション内3区間の探索的推移，第3フェーズの配球エントロピー，全34球種の一覧
- 元ログを保持した品質フラグ，除外基準，予稿掲載値との差異の公開
- NASA-TLXおよびSystem Usability Scale（SUS）の固定ID・OTP認証付き回答収集
- EC2026口頭発表スライド・会場掲示用ポスターのブラウザ内公開
- WISS 2026対話発表賞（一般）の受賞記録，予稿集掲載版・発表ポスター，進塁阻止インタラクション，送球アシスト，未来ビジョンの公開

## ページ構成

| ページ | 内容 |
|---|---|
| [`index.html`](index.html) | CatcherX全体の概要，発表アーカイブ，研究の流れ，記録方針 |
| [`experience.html`](experience.html) | CatcherXでできること，体験者とシステムの役割，一球の流れ，研究段階ごとの違い |
| [`bottom-of-the-ninth.html`](bottom-of-the-ninth.html) | 体験ページを読んだ先に置く，CatcherXの社会実装構想 |
| [`news.html`](news.html) | CatcherXに関する投稿，採択，発表予定，資料公開のお知らせ |
| [`events/`](events/) | 発表ごとのページ，データ，資料，解析コードを格納する親フォルダ |
| [`events/ec2026/`](events/ec2026/) | EC2026特選論文の研究概要，主要結果，公開データ・資料への入口 |
| [`events/ec2026/summary.html`](events/ec2026/summary.html) | この研究でわかったこと，まだわからないこと，次の検証 |
| [`events/ec2026/paper.html`](events/ec2026/paper.html) | EC2026公開版論文・発表スライド・発表ポスターの閲覧 |
| [`events/ec2026/results.html`](events/ec2026/results.html) | 捕球動作の全体結果，指標定義，球速別・プレイヤ別集計 |
| [`events/ec-special-issue/profile.html`](events/ec-special-issue/profile.html) | EC特集号2027追加実験の事前属性登録 |
| [`events/ec-special-issue/evaluation.html`](events/ec-special-issue/evaluation.html) | 固定ID・OTP認証付きの本試行後アンケート（TLX・操作感・自由記述・SUS） |
| [`events/ec2025/`](events/ec2025/) | VR捕球シミュレータの研究概要と，EC2025予稿のブラウザ内閲覧 |
| [`events/wiss-2026/`](events/wiss-2026/) | 捕球後の送球による進塁阻止を扱う研究ページ |
| [`events/wiss-2026/paper.html`](events/wiss-2026/paper.html) | WISS 2026の予稿集掲載版・発表ポスターのブラウザ内閲覧 |
| [`events/interaction-2027/`](events/interaction-2027/) | 捕手の守備指示と本塁での受球・タッチの研究概要（提出原稿は非公開） |
| [`assets/js/events-data.js`](assets/js/events-data.js) | 過去・現在・将来の発表情報と発表別リンクの共通データ |
| [`assets/js/news-data.js`](assets/js/news-data.js) | ホームとお知らせページで共有する更新情報 |

## 発表記録を追加する

新しい発表は`events/<発表名>/`フォルダを作り，`index.html`と`README.md`を置いたうえで，`assets/js/events-data.js`の配列へ1件追加します．`id`は英小文字・数字・ハイフンで設定します．具体的なサブフォルダ構成は[`events/README.md`](events/README.md)を参照してください．

- `type: 'published'`：資料公開中
- `type: 'accepted'`：発表採択済み
- `type: 'awarded'`：受賞・発表済み
- `type: 'submitted'`：予稿投稿済み（本サイトでは採否を未反映）
- `type: 'archived'`：発表済み・資料整理中
- `type: 'planned'`：投稿・発表を目標としている段階
- `links`：発表ページから公開する結果，データ，論文，スライド等へのリンク

未確定の投稿先や発表は`planned`とし，採択・発表済みと誤解されない説明を添えます．公開資料がない場合は`links: []`のまま記録枠だけを用意できます．

## お知らせを更新する

研究プロジェクト固有のお知らせは`assets/js/news-data.js`の先頭へ追加します．同じデータから`news.html`の全件一覧と，`index.html`の直近3件が生成されます．投稿段階では「予稿投稿済み」，採択後は「採択」，発表日時と会場が確定した後は「発表予定」とし，未確定情報を予定として断定しません．研究以外の活動を含む更新は，[山口 瑞悠の個人ホームページ](https://ryu-mei-15.github.io/HOMEPAGE/news.html)へ誘導します．

## ローカルでの起動

リポジトリのルートでHTTPサーバを起動します．JSON取得やPDF表示を行うため，HTMLファイルを直接開かずHTTP経由で閲覧してください．

```sh
python3 -m http.server 8000
```

ブラウザで次を開きます．

```text
http://localhost:8000/
```

## 動作環境と外部依存

通常のサイト閲覧にビルド処理やパッケージインストールは不要です．JavaScriptを利用できるモダンブラウザを使用してください．

| 用途 | 依存関係 |
|---|---|
| グラフ描画 | Chart.js（CDN） |
| 数式表示 | MathJax（CDN） |
| ブラウザ内分散分析 | Pyodide 0.25.0，pandas，statsmodels（CDNから初回読込） |
| 通常のデータ変換・検定再現 | Python 3 |
| 公開用JSONの再生成 | Python 3標準ライブラリ |
| 標準尺度の回答保存 | Google Apps Script，非公開Googleスプレッドシート |

`events/ec2026/analysis.html`と`events/ec2026/anova.html`は外部ライブラリをCDNから読み込むため，初回表示時にはインターネット接続が必要です．特に`anova.html`はPyodideと統計ライブラリを読み込むため，表示まで数秒かかる場合があります．

## データ構成

| パス | 用途 |
|---|---|
| `events/ec2026/data/raw/course/*.csv` | ログ可視化・二元配置分散分析に使用する18ファイル |
| `events/ec2026/data/public/data.json` | 捕球ログから変換した公開用ログ（1,974試行，6名，3球速条件） |
| `events/ec2026/data/public/analysis-summary.json` | 品質確認後の1,948試行を対象とする集計 |
| `events/ec2026/data/raw/phase/*.csv` | フェーズ別ログ |
| `events/ec2026/data/public/phase3-data.json` | 第3フェーズの公開用データ（65球，59遷移） |
| `events/ec2026/data/raw/legacy/` | 旧形式の変換前ログおよび検証用ログ |
| `events/ec2026/materials/IPSJ-EC2026006.pdf` | 情報処理学会で公開されたEC2026特選論文 |
| `events/ec2026/materials/EC2026-slides.pdf` | 公開中の口頭発表スライド（22ページ） |
| `events/ec2026/materials/EC2026-poster.pdf` | 公開中の会場掲示用ポスター（1ページ） |

参加者識別子は既存ログに合わせ，`Player 1`，`Player 2`，`Player 3`，`Player 5`，`Player 6`，`Player 7`に統一しています．`data/raw/course`には実測球速列がないため，ファイル名の100，130，158 km/hを設定条件として保持し，`actual_speed_kmph`は`null`にしています．

## データの再生成

### ログ可視化用データ

`events/ec2026/analysis/convert.py`は`data/raw/course`内のCSVから各指標を計算し，`data/public`へ公開用JSONを生成します．Python標準ライブラリだけで動作し，元CSVは変更しません．

```sh
python3 events/ec2026/analysis/convert.py
python3 events/ec2026/analysis/verify_analysis.py
```

入出力先はEC2026フォルダを基準に解決し，実行時のカレントディレクトリや絶対パスには依存しません．

### 指標と品質フラグ

追加分析では次の3次元ベクトルを区別します．

- 制球誤差：球到達位置 − 投球目標位置
- 実移動：捕球位置 − 構え位置
- 必要移動：球到達位置 − 構え位置
- 残差誤差：捕球位置 − 球到達位置
- 捕球方向一致度：実移動と必要移動の正規化内積（コサイン類似度，−1〜1）
- 到達率：必要移動方向への射影距離を必要移動距離で除した値

生の位置ベクトル同士の内積は座標原点に依存するため使用しません．方向一致度は「球へ向かったか」を表す補助指標であり，到達率，残差誤差，捕球成否と併記します．全体では成功時の方向一致度中央値0.889，失敗時0.779，AUC 0.629でした．単独の判定指標としては用いません．

全1,974件は`data/public/data.json`へ残したまま，制球誤差が25 cmを超える56件へ想定範囲外フラグを付けています．このうち50 cmを超える26件は座標異常の影響が強いため，1,948件を再分析対象としています．予稿掲載値の1,946件とは2件の差があるため，掲載値を書き換えず，`events/ec2026/research.html`で再分析値と区別しています．

予稿ではミット補正量を`|p_catch − p_start|`と定義し，平均12.9 cm・中央値11.6 cmと報告しています．公開CSVの再分析対象では，この式によるミット移動量は平均17.1 cm・中央値15.6 cmです．一方，`|p_catch − p_impact|`による残差誤差は平均12.86 cm・中央値11.59 cmで，予稿掲載値とほぼ一致します．指標名・数式と集計値の対応に再現上の不整合があるため，掲載値は改変せず，追加分析では各指標を分離しています．

### 第3フェーズ公開用データ

`events/ec2026/analysis/convert_phase3.py`は標準ライブラリだけで動作します．`data/raw/phase/*_1_2.csv`から，全65球の参加者別時系列と，各参加者の第1球を除く59遷移を生成します．

```sh
python3 events/ec2026/analysis/convert_phase3.py
```

生成物は`events/ec2026/data/public/phase3-data.json`です．

### 第3フェーズ検定の再現

```sh
python3 events/ec2026/analysis/analyze_phase3.py
```

次の4項目について検定値を再計算します．

1. 直前球からの球種変更
2. 直前球からのコース変更
3. 次球種の選択（ストレート／変化球）
4. 次コースの高さ（高め／真ん中／低め）

主要検定には固定周辺度数に基づくFisher–Freeman–Halton正確確率検定を使用します．同一参加者内の反復を考慮する感度分析として，参加者内で打者反応ラベルを置換する100,000回の置換検定も実行します．乱数seedは固定しています．

## 統計解析の位置付け

### 第3フェーズ配球分析

打者反応を「見逃し」「ハーフスイング」「空振り」に分類し，その後の配球更新との関連を探索的に確認します．球種変更・コース変更の反応間事後比較には2×2 Fisher正確確率検定とHolm補正を使用します．参加者6名・59遷移の小標本であるため，非有意を「影響がない」ことの証明として扱いません．

### 二元配置分散分析

`events/ec2026/anova.html`では，球到達位置に対する軸方向ごとの符号付き残差誤差を目的変数とし，「プレイヤ」と「球速」を要因とするType II二元配置分散分析をブラウザ内で実行します．F値・p値に加えて偏η²を表示します．出力する効果は次の3つです．

- プレイヤの主効果
- 球速の主効果
- プレイヤ×球速の交互作用

投球コースは分析要因ではなく，解析対象を絞り込む条件です．交互作用が有意な場合は主効果だけで単純化せず，条件別平均のグラフと併せて解釈します．p値は差の大きさを表す値ではなく，p ≥ .05も「差がない」ことの証明ではありません．

## NASA-TLX／SUS回答収集

`events/ec-special-issue/evaluation.html`は，固定参加者IDと研究担当者が発行した8桁OTPが一致した場合だけ回答フォームを表示します．認証・保存は`events/ec-special-issue/backend/apps-script/Code.gs`が処理します．

評価フォーム用の固定IDには数字だけの正の整数を使用し，必要な人数分を登録できます．これは公開済みログの`Player 1`，`Player 2`等の識別子とは別に管理します．

- 固定参加者IDはCSVから登録・更新可能
- OTPは60分間有効で，認証成功時に使用済みとなる
- OTPの一致時だけ30分間有効な署名付きトークンを発行
- OTPはハッシュ化して非公開シートに保存
- 認証失敗は15分間に5回まで
- 実施日はブラウザ入力ではなく，サーバ受信時の日本時間で確定
- IDごとに実験回と本試行ログ群を事前設定
- `appVersion`未設定では本試行後回答を開始しない
- 同じ参加者ID×実験回×試行ブロックの重複回答を拒否
- 同じ`responseId`の再送は重複行を作らない
- NASA-TLXとSUSの値域検証・スコア計算をサーバ側でも実施
- 操作感の未回答と「体験できず判断できない」を区別して保存
- EC2026回答とは別の`PostTaskResponses`へ保存し，参加者画面に得点・集計を表示しない

参加者向けフォームでは，NASA-TLXの6項目を0〜100で回答し，Raw TLXとして単純平均します．SUSは奇数項目を「回答値 − 1」，偶数項目を「5 − 回答値」として合計し，2.5倍して0–100のスコアへ変換します．SUSの値は百分率ではありません．

実験当日の操作方法は[`events/ec-special-issue/docs/GAS_OPERATION_GUIDE.md`](events/ec-special-issue/docs/GAS_OPERATION_GUIDE.md)を参照してください．バックエンド仕様は[`events/ec-special-issue/backend/apps-script/README.md`](events/ec-special-issue/backend/apps-script/README.md)，接続先は[`events/ec-special-issue/js/evaluation-config.js`](events/ec-special-issue/js/evaluation-config.js)で管理します．

平文OTP，スプレッドシートID，`OTP_PEPPER`，`SESSION_SECRET`は公開リポジトリへ追加しないでください．

## EC2026公開版PDFについて

`events/ec2026/paper.html`はPDFビューアのツールバーと直接ダウンロード導線を表示しません．ただし，Webブラウザへ配信したPDFの保存，開発者ツールからの取得，画面撮影を技術的に完全防止することはできません．本ページはダウンロード操作を抑制する表示であり，DRMではありません．

掲載中のPDFは情報処理学会の情報学広場で公開された`IPSJ-EC2026006`です．公式の書誌情報と配布条件は[情報学広場のレコード](https://ipsj.ixsq.nii.ac.jp/records/2011336)を参照してください．

## 発表スライド・ポスターの公開

口頭発表スライドとポスターはともに公開中です．`events/ec2026/js/presentation-config.js`で資料ごとのページ数・容量・公開状態を管理します．差替手順は[`events/ec2026/docs/PRESENTATION_RELEASE_GUIDE.md`](events/ec2026/docs/PRESENTATION_RELEASE_GUIDE.md)を参照してください．

## ディレクトリ概要

```text
.
├── index.html                     # 研究アーカイブのトップ
├── experience.html                # CatcherXの体験内容と研究段階
├── news.html                      # 研究プロジェクトのお知らせ
├── assets/
│   ├── css/style.css              # 全発表共通スタイル
│   ├── js/                        # 発表一覧・発表ページ共通処理
│   └── images/                    # 共通画像
├── events/
│   ├── README.md                  # 発表フォルダの規約
│   ├── ec2025/
│   ├── winter-2025/
│   ├── wiss-2026/
│   ├── interaction-2027/
│   ├── ec-special-issue/          # EC特集号2027の投稿準備・評価フォーム
│   │   ├── profile.html
│   │   ├── evaluation.html
│   │   ├── js/
│   │   ├── backend/apps-script/
│   │   └── docs/
│   └── ec2026/
│       ├── index.html             # EC2026の入口
│       ├── *.html                 # 結果・分析・資料ページ
│       ├── js/                    # EC2026専用表示処理
│       ├── data/
│       │   ├── raw/               # course・phase・legacyログ
│       │   └── public/            # Web公開用JSON
│       ├── materials/             # 論文・スライド・ポスター等
│       ├── analysis/              # 変換・検証・統計解析
│       └── docs/                  # 運用手順書
└── summary.html等                 # 旧公開URLからの転送専用
```

## 表記と研究データ上の注意

- 日本語表記は情報処理学会の予稿に合わせ，「プレイヤ」「ユーザ」「サーバ」「インタフェース」などに統一します．
- 画面上の参加者表記には匿名化IDを使用し，氏名などの直接識別子を掲載しません．
- 公開結果は参加者数，試行数，提示順序などの制約を含む探索的分析として解釈してください．
- 研究データや集計値を更新した場合は，予稿記載値との対応関係と再生成手順も更新してください．

## 著者

- 山口 瑞悠
- 藤井 叙人
- 橋田 光代
- 福知山公立大学 情報学部
