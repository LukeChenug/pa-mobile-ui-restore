const translation = {
  pageTitle: '会議録音',
  actions: {
    record: '録音を開始',
    upload: '音声をアップロード',
  },
  actionMultiline: {
    record: ['録音を', '開始'],
    upload: ['音声を', 'アップロード'],
  },
  voiceprintTip: {
    text: '音声紋を録音すると、より正確な会議解釈を取得できます',
    action: '録音',
  },
  accessibility: {
    back: '戻る',
    more: 'その他の操作',
  },
  records: {
    internalShare: {
      title: '社内共有_XYZテクノロジーの財務状況と投資実現性の分析',
      description:
        'この会議では、FUI ツールチェーンプロジェクトの週次進捗管理とスケジュール調整に焦点を当て、全体状況、各作業領域の完了状況、次の計画、レポート要件、アカウント管理の調整を確認しました。',
      time: '今日 11:30',
      duration: '43:12',
    },
    weeklySync: {
      title: '週次アラインメント会議',
      description:
        'この会議では、新しい製品要件、技術的課題、開発スケジュールを取り上げ、製品計画、技術面の調整、重要なマイルストーンを明確にしました。',
      time: '今日 11:30',
      duration: '43:12',
    },
    marketReview: {
      title: '市場分析会議',
      description:
        'この会議では、新しい製品要件、技術的課題、開発スケジュールを取り上げ、製品計画、技術面の調整、重要なマイルストーンを明確にしました。',
      time: '今日 11:30',
      duration: '43:12',
    },
  },
  voiceprintFlow: {
    common: {
      close: '閉じる',
      agreementPrefix: '以下に同意します',
      agreementLink: '録音収集同意書',
      sampleText: '週末に天気が良ければ、散歩に出て少しリラックスしたいと思います。',
    },
    intro: {
      pageTitle: '音声紋を録音',
      title: '音声紋を録音',
      desc: '音声紋を録音すると、会議解釈の精度が向上します',
      noticeTitle: '録音時の注意',
      notice1: '静かな環境で適切な音量で録音してください。',
      notice2: '録音時間は6秒以上にしてください。',
      notice3: '標準語で自然に途切れず朗読してください。',
      primary: '録音開始',
    },
    ready: {
      pageTitle: '録音待機',
      titleLine1: '先に録音ボタンを押して',
      titleLine2: '次の文章を読んでください',
      primary: 'タップして開始',
    },
    duration: {
      pageTitle: '録音時間',
      timer: '00:51:00',
      label: '録音時間',
      primary: '3秒後に終了可能',
    },
    finish: {
      pageTitle: 'タップして終了',
      timer: '00:51:00',
      label: '録音時間',
      primary: 'タップして終了',
    },
    myVoiceprint: {
      pageTitle: 'マイ声紋',
      voiceprintLabel: '声紋01',
      displayNickname: '表示ニックネーム',
      displayNicknameHint: '会議要約に表示される名前',
      nicknameValue: '大王',
      deleteAria: '声紋を削除',
      goEditNickname: '表示名を編集',
    },
    myVoiceprintEmpty: {
      pageTitle: 'マイ声紋（未登録）',
      addCardTitle: 'マイ声紋を追加',
      addCardAria: 'マイ声紋を追加して録音へ',
      diagramAlt: '図：声紋を録音し、会議の話者をあなたの声紋に照合する流れ',
      diagramIntroLine1: '声紋を録音',
      diagramIntroLine2: '会議の内容をより正確に把握',
      diagramSpeakerLabel: '話者1',
      diagramMatchLabel: '声紋を照合',
      diagramUserName: '李小欧',
      diagramFlowHint: '録音後、会議の発言をあなたにより正確に紐づけられます。',
    },
  },
  messages: {
    record: '録音フローはまだ接続されていません。',
    upload: 'アップロードフローはまだ接続されていません。',
    more: 'その他の操作は近日公開予定です。',
    voiceprint: '音声紋録音フローはまだ接続されていません。',
  },
};

export default translation;
