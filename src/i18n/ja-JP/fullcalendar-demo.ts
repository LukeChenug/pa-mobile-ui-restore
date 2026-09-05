const translation = {
  pageTitle: 'FullCalendar デモ',
  common: {
    ok: 'OK',
    cancel: 'キャンセル',
  },
  header: {
    add: '追加',
    description: '日付をクリックすると新しいイベントを作成でき、既存のイベントをクリックすると編集または削除できます。',
  },
  calendar: {
    today: '今日',
  },
  messages: {
    enterEventTitle: 'イベントタイトルを入力してください',
    selectDate: '日付を選択してください',
    selectStartTime: '開始時刻を選択してください',
    selectEndTime: '終了時刻を選択してください',
    enterAiSuggestion: 'AI提案の内容を入力してください',
    aiSuggestionConflict: 'AIスケジュール提案は同じ時間帯の他のイベントと重複できません',
  },
  labels: {
    peakTimeRange: '集中のピーク時間: {{start}}-{{end}}',
    aiSuggestionWithValue: 'AI提案: {{value}}',
  },
  eventTypes: {
    normal: '通常イベント',
    focus: 'Focus イベント',
    conflict: '競合イベント',
    aiSuggestion: 'AIスケジュール提案',
  },
  form: {
    eventType: 'イベントタイプ',
    title: 'タイトル',
    date: '日付',
    startTime: '開始時刻',
    endTime: '終了時刻',
    aiSuggestion: 'AI提案',
    aiSuggestionRequired: 'AI提案（必須）',
    aiSuggestionOptional: 'AI提案（任意）',
  },
  placeholders: {
    eventTitle: 'イベントタイトルを入力してください',
    aiSuggestionRequired: 'AI提案を入力してください（例: 22:30 就寝の準備をしてしっかり休む）',
    aiSuggestionOptional: 'AI提案を入力してください（任意）',
  },
  createModal: {
    title: '新しいイベントを作成',
  },
  addModal: {
    title: 'スケジュールを追加',
  },
  detailModal: {
    title: 'スケジュール詳細',
    delete: '削除',
    edit: '編集',
  },
  editModal: {
    title: 'スケジュールを編集',
  },
  deleteConfirm: {
    title: 'イベントを削除',
    content: '"{{title}}" を削除してもよろしいですか?',
  },
  events: {
    morningStandup: {
      title: '朝会',
    },
    projectReview: {
      title: 'プロジェクトレビュー会議',
      aiSuggestion: 'デモ資料を事前に準備しておきましょう',
    },
    deepWork: {
      title: 'ディープワーク',
      aiSuggestion: 'これはあなたの集中時間です。邪魔しないでください。',
    },
    urgentMeeting: {
      title: '緊急会議',
    },
    prepareSleep: {
      title: '就寝準備',
      aiSuggestion: '就寝の準備をしてしっかり休みましょう',
    },
    lunchBreak: {
      title: '昼休み',
      aiSuggestion: '15〜20分の仮眠でエネルギー回復をおすすめします',
    },
  },
};

export default translation;
