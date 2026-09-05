const translation = {
  pageTitle: 'Demo de FullCalendar',
  common: {
    ok: 'Aceptar',
    cancel: 'Cancelar',
  },
  header: {
    add: 'Agregar',
    description:
      'Haz clic en una fecha para crear un evento nuevo, o en un evento existente para editarlo o eliminarlo.',
  },
  calendar: {
    today: 'Hoy',
  },
  messages: {
    enterEventTitle: 'Introduce un titulo del evento',
    selectDate: 'Selecciona una fecha',
    selectStartTime: 'Selecciona la hora de inicio',
    selectEndTime: 'Selecciona la hora de fin',
    enterAiSuggestion: 'Introduce el contenido de la sugerencia de IA',
    aiSuggestionConflict:
      'Las sugerencias de horario con IA no pueden coincidir con otros eventos en la misma franja',
  },
  labels: {
    peakTimeRange: 'Periodo de energia maxima: {{start}}-{{end}}',
    aiSuggestionWithValue: 'Sugerencia de IA: {{value}}',
  },
  eventTypes: {
    normal: 'Evento normal',
    focus: 'Evento de enfoque',
    conflict: 'Evento en conflicto',
    aiSuggestion: 'Sugerencia de horario con IA',
  },
  form: {
    eventType: 'Tipo de evento',
    title: 'Titulo',
    date: 'Fecha',
    startTime: 'Hora de inicio',
    endTime: 'Hora de fin',
    aiSuggestion: 'Sugerencia de IA',
    aiSuggestionRequired: 'Sugerencia de IA (obligatoria)',
    aiSuggestionOptional: 'Sugerencia de IA (opcional)',
  },
  placeholders: {
    eventTitle: 'Introduce un titulo del evento',
    aiSuggestionRequired:
      'Introduce la sugerencia de IA (por ejemplo: 22:30 Prepararte para dormir y descansar bien)',
    aiSuggestionOptional: 'Introduce una sugerencia de IA (opcional)',
  },
  createModal: {
    title: 'Crear evento nuevo',
  },
  addModal: {
    title: 'Agregar horario',
  },
  detailModal: {
    title: 'Detalles del horario',
    delete: 'Eliminar',
    edit: 'Editar',
  },
  editModal: {
    title: 'Editar horario',
  },
  deleteConfirm: {
    title: 'Eliminar evento',
    content: 'Seguro que quieres eliminar "{{title}}"?',
  },
  events: {
    morningStandup: {
      title: 'Reunion matutina',
    },
    projectReview: {
      title: 'Reunion de revision del proyecto',
      aiSuggestion: 'Prepara el material de la demo con antelacion',
    },
    deepWork: {
      title: 'Trabajo profundo',
      aiSuggestion: 'Este es tu bloque de enfoque. Por favor, no molestar.',
    },
    urgentMeeting: {
      title: 'Reunion urgente',
    },
    prepareSleep: {
      title: 'Prepararse para dormir',
      aiSuggestion: 'Prepararte para dormir y descansar bien',
    },
    lunchBreak: {
      title: 'Descanso del almuerzo',
      aiSuggestion: 'Se recomienda una siesta de 15 a 20 minutos para recuperar energia',
    },
  },
};

export default translation;
