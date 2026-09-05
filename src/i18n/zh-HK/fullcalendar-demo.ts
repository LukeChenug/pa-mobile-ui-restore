const translation = {
  pageTitle: 'FullCalendar 示例',
  common: {
    ok: '確定',
    cancel: '取消',
  },
  header: {
    add: '新增',
    description: '點擊日期可以建立新事件，點擊已有事件可以編輯或刪除。',
  },
  calendar: {
    today: '今天',
  },
  messages: {
    enterEventTitle: '請輸入日程標題',
    selectDate: '請選擇日期',
    selectStartTime: '請選擇開始時間',
    selectEndTime: '請選擇結束時間',
    enterAiSuggestion: '請輸入AI建議內容',
    aiSuggestionConflict: 'AI日程建議不能與其他事件在同一時間段共存',
  },
  labels: {
    peakTimeRange: '精力峰值時段: {{start}}-{{end}}',
    aiSuggestionWithValue: 'AI建議: {{value}}',
  },
  eventTypes: {
    normal: '普通事件',
    focus: 'Focus 事件',
    conflict: '衝突事件',
    aiSuggestion: 'AI日程建議',
  },
  form: {
    eventType: '事件類型',
    title: '標題',
    date: '日期',
    startTime: '開始時間',
    endTime: '結束時間',
    aiSuggestion: 'AI建議',
    aiSuggestionRequired: 'AI建議（必填）',
    aiSuggestionOptional: 'AI建議（可選）',
  },
  placeholders: {
    eventTitle: '請輸入日程標題',
    aiSuggestionRequired: '請輸入AI建議內容（例如：22:30 準備入睡，好好休息）',
    aiSuggestionOptional: '請輸入AI建議（可選）',
  },
  createModal: {
    title: '建立新事件',
  },
  addModal: {
    title: '新增日程',
  },
  detailModal: {
    title: '日程詳情',
    delete: '刪除',
    edit: '修改',
  },
  editModal: {
    title: '修改日程',
  },
  deleteConfirm: {
    title: '刪除事件',
    content: '確定要刪除「{{title}}」嗎?',
  },
  events: {
    morningStandup: {
      title: '晨會',
    },
    projectReview: {
      title: '項目評審會議',
      aiSuggestion: '建議提前準備演示材料',
    },
    deepWork: {
      title: '深度工作',
      aiSuggestion: '這是你的專注時段，請勿打擾',
    },
    urgentMeeting: {
      title: '緊急會議',
    },
    prepareSleep: {
      title: '準備入睡',
      aiSuggestion: '準備入睡，好好休息',
    },
    lunchBreak: {
      title: '午休時間',
      aiSuggestion: '午休時間，建議小睡15-20分鐘恢復精力',
    },
  },
};

export default translation;
