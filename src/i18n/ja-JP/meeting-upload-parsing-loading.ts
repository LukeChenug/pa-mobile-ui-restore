const translation = {
  previewTitle: '会議録音・アップロード解析中',
  pageTitle: '会議録音',
  actions: {
    record: '録音開始',
    upload: '音声をアップロード',
  },
  actionMultiline: {
    record: ['録音', '開始'],
    upload: ['音声', 'アップロード'],
  },
  voiceprintTip: {
    text: '声紋を登録すると、会議の解釈がより正確になります',
    action: '登録',
  },
  accessibility: {
    back: '戻る',
    more: 'その他の操作',
  },
  records: {
    internalShare: {
      title: '社内共有_XYZ社の財務状況と投資可行性分析',
      description:
        'FUI ツールチェーンの週次進捗とスケジュールについて議論し、全体の進捗、各パートの完了状況、今後の計画、レポート要件とアカウント管理の調整を確認しました。',
      time: '今日 11:30',
      duration: '43:12',
    },
    weeklySync: {
      title: '週次アライメント',
      description:
        '新要件、技術的課題、開発スケジュールなどについて議論し、プロダクト計画、技術的な手配、マイルストーンを明確にしました。',
      time: '今日 11:30',
      duration: '43:12',
    },
    marketReview: {
      title: '市場分析ミーティング',
      description:
        '新要件、技術的課題、開発スケジュールなどについて議論し、プロダクト計画、技術的な手配、マイルストーンを明確にしました。',
      time: '今日 11:30',
      duration: '43:12',
    },
  },
  queue: {
    sheetAria: 'アップロード処理の進行状況',
    collapse: '待機を最小化',
    collapseAria: '最小化してバックグラウンドで続行',
    item1: {
      title: '社内アライメント会議',
      subtitle: '録音を処理中です。AI要約を作成しています。約1〜2分かかります。',
    },
    item2: {
      title: '2025.11.20 13:47',
      subtitle: '文字起こし中です。残り約10分です。',
    },
    item3: {
      title: '2025.11.20 13:47',
      subtitle: 'インサイト生成中です。約1〜2分です。',
    },
    item4: {
      title: '2025.11.20 13:47',
      subtitle: '完了',
    },
  },
  messages: {
    record: '録音フローは未接続です',
    upload: 'アップロードフローは未接続です',
    more: 'その他の操作は近日公開',
    voiceprint: '声紋フローは未接続です',
    collapse: 'バックグラウンドで進捗を確認できます',
  },
};

export default translation;
