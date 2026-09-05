const translation = {
  pageTitle: 'Demo FullCalendar',
  common: {
    ok: 'OK',
    cancel: 'Annuler',
  },
  header: {
    add: 'Ajouter',
    description:
      'Cliquez sur une date pour creer un nouvel evenement, ou sur un evenement existant pour le modifier ou le supprimer.',
  },
  calendar: {
    today: "Aujourd'hui",
  },
  messages: {
    enterEventTitle: "Veuillez saisir un titre d'evenement",
    selectDate: 'Veuillez choisir une date',
    selectStartTime: "Veuillez choisir l'heure de debut",
    selectEndTime: "Veuillez choisir l'heure de fin",
    enterAiSuggestion: 'Veuillez saisir une suggestion IA',
    aiSuggestionConflict:
      'Les suggestions de planning IA ne peuvent pas se chevaucher avec dautres evenements sur le meme creneau',
  },
  labels: {
    peakTimeRange: "Periode d'energie maximale : {{start}}-{{end}}",
    aiSuggestionWithValue: 'Suggestion IA : {{value}}',
  },
  eventTypes: {
    normal: 'Evenement normal',
    focus: 'Evenement Focus',
    conflict: 'Evenement en conflit',
    aiSuggestion: 'Suggestion de planning IA',
  },
  form: {
    eventType: "Type d'evenement",
    title: 'Titre',
    date: 'Date',
    startTime: 'Heure de debut',
    endTime: 'Heure de fin',
    aiSuggestion: 'Suggestion IA',
    aiSuggestionRequired: 'Suggestion IA (obligatoire)',
    aiSuggestionOptional: 'Suggestion IA (optionnelle)',
  },
  placeholders: {
    eventTitle: "Veuillez saisir un titre d'evenement",
    aiSuggestionRequired:
      'Veuillez saisir une suggestion IA (par exemple : 22:30 Se preparer a dormir et bien se reposer)',
    aiSuggestionOptional: 'Veuillez saisir une suggestion IA (optionnelle)',
  },
  createModal: {
    title: 'Creer un nouvel evenement',
  },
  addModal: {
    title: 'Ajouter un planning',
  },
  detailModal: {
    title: 'Details du planning',
    delete: 'Supprimer',
    edit: 'Modifier',
  },
  editModal: {
    title: 'Modifier le planning',
  },
  deleteConfirm: {
    title: "Supprimer l'evenement",
    content: 'Voulez-vous vraiment supprimer "{{title}}" ?',
  },
  events: {
    morningStandup: {
      title: 'Reunion du matin',
    },
    projectReview: {
      title: 'Reunion de revue de projet',
      aiSuggestion: 'Preparez les supports de demonstration a lavance',
    },
    deepWork: {
      title: 'Travail profond',
      aiSuggestion: 'Ceci est votre plage de concentration. Merci de ne pas deranger.',
    },
    urgentMeeting: {
      title: 'Reunion urgente',
    },
    prepareSleep: {
      title: 'Preparation au sommeil',
      aiSuggestion: 'Preparez-vous a dormir et reposez-vous bien',
    },
    lunchBreak: {
      title: 'Pause de midi',
      aiSuggestion: 'Une sieste de 15 a 20 minutes est recommandee pour recuperer',
    },
  },
};

export default translation;
