'use strict';

window.catcherXEvents = Object.freeze([
    {
        id: 'wiss-2026',
        path: 'events/wiss-2026/',
        year: '2026',
        shortTitle: 'WISS 2026',
        title: 'WISS 2026 デモ発表',
        subtitle: 'CatcherX: 捕球に続く送球による進塁阻止を扱うVR捕手システム',
        type: 'awarded',
        status: '対話発表賞（一般）受賞',
        stage: 'WISS 2026 デモ発表・受賞',
        description: '走者と内野手を導入し，捕球後の持ち替え・送球から内野手の捕球・タッチ，走者到達に基づくアウト／セーフ判定までを実装しました．',
        note: 'デモ発表を行い，参加者投票で決定する対話発表賞（一般）を受賞しました．WISS 2026の区分では審査あり・論文査読なしに該当します．',
        links: [
            { href: 'https://www.wiss.org/WISS2026/award.html', label: 'WISS 2026表彰結果', detail: '対話発表賞（一般）の公式記録', group: '受賞' },
            { href: '#interaction', label: '進塁阻止の体験', detail: '走者の開始からアウト／セーフまで', group: '研究概要' },
            { href: '#assist', label: '送球アシスト', detail: '方向意図と三次元誤差を残す設計', group: '実装概要' },
            { href: '#future', label: '未来ビジョン', detail: '捕手視点のプレイ・ラボへの発展', group: '今後の展望' },
            { href: 'paper.html#proceedings', label: '予稿集掲載版', detail: '発表番号 3-A22・3ページ', group: '発表資料' },
            { href: 'paper.html#poster', label: '発表ポスター', detail: '当日の発表資料・2ページ', group: '発表資料' }
        ]
    },
    {
        id: 'ec-2026',
        path: 'events/ec2026/',
        year: '2026',
        shortTitle: 'EC2026',
        title: 'EC2026',
        subtitle: '捕手の認知-運動過程の循環に着目したVRシミュレータ',
        type: 'published',
        status: '発表済み・公開中',
        stage: '研究成果',
        description: '捕手の配球判断，構え，軌道知覚，身体的補正，捕球，結果評価，次配球の更新を一続きのVR体験として構成し，実験ログを分析しました．',
        note: '論文，スライド，ポスター，主要結果，捕球ログ，配球ログを公開しています．',
        links: [
            { href: 'summary.html', label: 'この研究でわかったこと', detail: '主要な知見と結論の限界', group: 'まず読む' },
            { href: 'results.html', label: '捕球動作の結果', detail: '制球誤差とミットの動き', group: '実験結果' },
            { href: 'phase3.html', label: '配球選択の結果', detail: '打者反応後の次球選択', group: '実験結果' },
            { href: 'analysis.html', label: '捕球ログを条件別に見る', detail: 'プレイヤ・球速・コースで絞り込み', group: 'データを詳しく見る' },
            { href: 'anova.html', label: 'プレイヤ・球速を比べる', detail: '二元配置分散分析と読み方', group: 'データを詳しく見る' },
            { href: 'research.html', label: 'ミットの動きとデータ品質', detail: '方向一致度，成功率，除外基準', group: 'データを詳しく見る' },
            { href: 'paper.html', label: '論文・発表資料', detail: '公開論文，スライド，ポスター', group: '発表資料' }
        ]
    },
    {
        id: 'interaction-2027',
        path: 'events/interaction-2027/',
        year: '2027',
        shortTitle: 'インタラクション2027',
        title: 'インタラクション2027',
        subtitle: 'CatcherX: 捕って，投げて，指示して，チームの守備に関わるVR捕手システム',
        type: 'submitted',
        status: '投稿済み',
        stage: '投稿研究',
        description: '打球後，球を持っていない捕手が野手に送球先や中継の要否を指示し，本塁へ返球されたら自ら捕って走者にタッチする．チームの守備に関わる体験へと広げました．',
        note: 'インタラクション2027に投稿しました．採否・発表日程は未確定です．このページでは研究概要のみを公開しています．',
        links: [
            { href: '../wiss-2026/', label: '前段階：WISS 2026', detail: '捕球後の持ち替え・送球と盗塁阻止', group: '関連する研究' },
            { href: '../ec2026/', label: '前段階：EC2026', detail: '配球から捕球・次球判断まで', group: '関連する研究' }
        ]
    },
    {
        id: 'ec-special-issue',
        path: 'events/ec-special-issue/',
        year: '2027',
        shortTitle: 'EC特集号2027',
        title: 'EC特集号2027はただいま投稿準備中です',
        subtitle: 'CatcherXの研究成果を論文誌投稿へ発展させるための準備記録',
        type: 'preparing',
        status: '投稿準備中',
        stage: '論文誌投稿',
        description: 'EC2026で発表した成果を基盤に，論文構成の再整理，追加検証，関連研究の拡充を進めています．',
        note: '募集開始前のため，特集号の正式名称，投稿期限，採否は未確定です．正式な募集要項の公開後に更新します．',
        links: [
            { href: '../ec2026/', label: '基盤となるEC2026発表', detail: '公開論文，実験結果，分析，発表資料', group: '投稿準備の基盤' }
        ]
    },
    {
        id: 'ec-2025',
        path: 'events/ec2025/',
        year: '2025',
        shortTitle: 'EC2025',
        title: 'EC2025',
        subtitle: 'CatcherX: すべての球種を再現するVR捕球シミュレータ',
        type: 'published',
        status: '発表済み・予稿公開',
        stage: '研究成果',
        description: '球速や回転など10項目の投球条件を設定し，捕手の視点で迫ってくる球を，自分でミットを動かして受けるVRシミュレータを開発しました．',
        note: '山口 瑞悠・橋田 光代（福知山公立大学）．EC2025論文集，pp. 176–182．一般セッション優秀賞を受賞しました．',
        links: [
            { href: '#proceedings', label: '予稿を読む', detail: 'EC2025論文集・全7ページをサイト内で閲覧', group: '発表資料' },
            { href: '../ec2026/', label: '次の研究：EC2026', detail: '捕球から，配球とその結果を次球へ生かす体験へ', group: '関連する研究' }
        ]
    }
]);
