const translation = {
  pageTitle: 'FullCalendar Demo',
  common: {
    ok: 'OK',
    cancel: 'Cancel',
  },
  header: {
    add: 'Add',
    description: 'Click a date to create a new event, or click an existing event to edit or delete it.',
  },
  calendar: {
    today: 'Today',
  },
  messages: {
    enterEventTitle: 'Please enter an event title',
    selectDate: 'Please select a date',
    selectStartTime: 'Please select a start time',
    selectEndTime: 'Please select an end time',
    enterAiSuggestion: 'Please enter AI suggestion content',
    aiSuggestionConflict: 'AI schedule suggestions cannot overlap with other events in the same time slot',
  },
  labels: {
    peakTimeRange: 'Peak energy period: {{start}}-{{end}}',
    aiSuggestionWithValue: 'AI Suggestion: {{value}}',
  },
  eventTypes: {
    normal: 'Normal Event',
    focus: 'Focus Event',
    conflict: 'Conflict Event',
    aiSuggestion: 'AI Schedule Suggestion',
  },
  form: {
    eventType: 'Event Type',
    title: 'Title',
    date: 'Date',
    startTime: 'Start Time',
    endTime: 'End Time',
    aiSuggestion: 'AI Suggestion',
    aiSuggestionRequired: 'AI Suggestion (Required)',
    aiSuggestionOptional: 'AI Suggestion (Optional)',
  },
  placeholders: {
    eventTitle: 'Please enter an event title',
    aiSuggestionRequired: 'Please enter AI suggestion content (for example: 22:30 Prepare for sleep and get some rest)',
    aiSuggestionOptional: 'Please enter an AI suggestion (optional)',
  },
  createModal: {
    title: 'Create New Event',
  },
  addModal: {
    title: 'Add Schedule',
  },
  detailModal: {
    title: 'Schedule Details',
    delete: 'Delete',
    edit: 'Edit',
  },
  editModal: {
    title: 'Edit Schedule',
  },
  deleteConfirm: {
    title: 'Delete Event',
    content: 'Are you sure you want to delete "{{title}}"?',
  },
  events: {
    morningStandup: {
      title: 'Morning Standup',
    },
    projectReview: {
      title: 'Project Review Meeting',
      aiSuggestion: 'Prepare the demo materials in advance',
    },
    deepWork: {
      title: 'Deep Work',
      aiSuggestion: 'This is your focus block. Please do not disturb.',
    },
    urgentMeeting: {
      title: 'Urgent Meeting',
    },
    prepareSleep: {
      title: 'Prepare for Sleep',
      aiSuggestion: 'Prepare for sleep and get some rest',
    },
    lunchBreak: {
      title: 'Lunch Break',
      aiSuggestion: 'Take a 15-20 minute nap to recharge during lunch break',
    },
  },
};

export default translation;
