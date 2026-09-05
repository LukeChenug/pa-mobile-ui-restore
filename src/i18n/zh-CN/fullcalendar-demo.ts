const translation = {
  pageTitle: 'FullCalendar 示例',
  common: {
    ok: '确定',
    cancel: '取消',
  },
  header: {
    add: '新增',
    description: '点击日期可以创建新事件，点击已有事件可以编辑或删除。',
  },
  calendar: {
    today: '今天',
  },
  messages: {
    enterEventTitle: '请输入日程标题',
    selectDate: '请选择日期',
    selectStartTime: '请选择开始时间',
    selectEndTime: '请选择结束时间',
    enterAiSuggestion: '请输入AI建议内容',
    aiSuggestionConflict: 'AI日程建议不能与其他事件在同一时间段共存',
  },
  labels: {
    peakTimeRange: '精力峰值时段: {{start}}-{{end}}',
    aiSuggestionWithValue: 'AI建议: {{value}}',
  },
  eventTypes: {
    normal: '普通事件',
    focus: 'Focus 事件',
    conflict: '冲突事件',
    aiSuggestion: 'AI日程建议',
  },
  form: {
    eventType: '事件类型',
    title: '标题',
    date: '日期',
    startTime: '开始时间',
    endTime: '结束时间',
    aiSuggestion: 'AI建议',
    aiSuggestionRequired: 'AI建议（必填）',
    aiSuggestionOptional: 'AI建议（可选）',
  },
  placeholders: {
    eventTitle: '请输入日程标题',
    aiSuggestionRequired: '请输入AI建议内容（例如：22:30 准备入睡，好好休息）',
    aiSuggestionOptional: '请输入AI建议（可选）',
  },
  createModal: {
    title: '创建新事件',
  },
  addModal: {
    title: '新增日程',
  },
  detailModal: {
    title: '日程详情',
    delete: '删除',
    edit: '修改',
  },
  editModal: {
    title: '修改日程',
  },
  deleteConfirm: {
    title: '删除事件',
    content: '确定要删除“{{title}}”吗?',
  },
  events: {
    morningStandup: {
      title: '晨会',
    },
    projectReview: {
      title: '项目评审会议',
      aiSuggestion: '建议提前准备演示材料',
    },
    deepWork: {
      title: '深度工作',
      aiSuggestion: '这是你的专注时段，请勿打扰',
    },
    urgentMeeting: {
      title: '紧急会议',
    },
    prepareSleep: {
      title: '准备入睡',
      aiSuggestion: '准备入睡，好好休息',
    },
    lunchBreak: {
      title: '午休时间',
      aiSuggestion: '午休时间，建议小憩15-20分钟恢复精力',
    },
  },
};

export default translation;
