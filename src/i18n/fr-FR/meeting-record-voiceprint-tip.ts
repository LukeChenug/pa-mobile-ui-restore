const translation = {
  pageTitle: 'Enregistrement de réunion',
  actions: {
    record: 'Démarrer l’enregistrement',
    upload: 'Téléverser l’audio',
  },
  actionMultiline: {
    record: ['Démarrer', 'l’enregistrement'],
    upload: ['Téléverser', 'l’audio'],
  },
  voiceprintTip: {
    text: 'Enregistrez une empreinte vocale pour obtenir une interprétation plus précise de la réunion',
    action: 'Enregistrer',
  },
  accessibility: {
    back: 'Retour',
    more: 'Plus d’options',
  },
  records: {
    internalShare: {
      title: 'Partage interne_Analyse de la situation financière et de la faisabilité d’investissement de XYZ Technology',
      description:
        'Cette réunion portait sur le suivi hebdomadaire de l’avancement et le planning du projet d’outillage FUI, afin de confirmer l’état global, les réalisations par lot, les prochaines étapes, le reporting et les ajustements de gestion des comptes.',
      time: 'Aujourd’hui 11:30',
      duration: '43:12',
    },
    weeklySync: {
      title: 'Réunion hebdomadaire d’alignement',
      description:
        'Cette réunion a couvert les nouveaux besoins produit, les défis techniques et le calendrier de développement, en clarifiant la planification produit, l’organisation technique et les jalons clés.',
      time: 'Aujourd’hui 11:30',
      duration: '43:12',
    },
    marketReview: {
      title: 'Réunion d’analyse du marché',
      description:
        'Cette réunion a couvert les nouveaux besoins produit, les défis techniques et le calendrier de développement, en clarifiant la planification produit, l’organisation technique et les jalons clés.',
      time: 'Aujourd’hui 11:30',
      duration: '43:12',
    },
  },
  voiceprintFlow: {
    common: {
      close: 'Fermer',
      agreementPrefix: 'J’ai lu et j’accepte',
      agreementLink: 'l’Accord de collecte audio',
      sampleText: 'Si le temps reste agréable ce week-end, je prévois de sortir marcher pour me détendre.',
    },
    intro: {
      pageTitle: 'Enregistrer l’empreinte vocale',
      title: 'Enregistrer l’empreinte vocale',
      desc: 'Enregistrez une empreinte vocale pour des analyses plus précises',
      noticeTitle: 'Consignes d’enregistrement',
      notice1: 'Restez dans un environnement calme avec un volume modéré.',
      notice2: 'La durée d’enregistrement doit être d’au moins 6 secondes.',
      notice3: 'Lisez de façon fluide, avec le moins de pauses possible.',
      primary: 'Commencer',
    },
    ready: {
      pageTitle: 'Prêt à enregistrer',
      titleLine1: 'Appuyez d’abord sur le bouton',
      titleLine2: 'Puis lisez la phrase ci-dessous',
      primary: 'Appuyer pour démarrer',
    },
    duration: {
      pageTitle: 'Durée d’enregistrement',
      timer: '00:51:00',
      label: 'Durée d’enregistrement',
      primary: 'Fin possible après 3 s',
    },
    finish: {
      pageTitle: 'Appuyer pour terminer',
      timer: '00:51:00',
      label: 'Durée d’enregistrement',
      primary: 'Appuyer pour terminer',
    },
    myVoiceprint: {
      pageTitle: 'Mon empreinte vocale',
      voiceprintLabel: 'Empreinte 01',
      displayNickname: 'Nom affiché',
      displayNicknameHint: 'Nom correspondant dans le compte rendu',
      nicknameValue: 'Dawang',
      deleteAria: 'Supprimer l’empreinte vocale',
      goEditNickname: 'Modifier le nom affiché',
    },
    myVoiceprintEmpty: {
      pageTitle: 'Mon empreinte vocale (vide)',
      addCardTitle: 'Ajouter mon empreinte vocale',
      addCardAria: 'Ajouter mon empreinte vocale et lancer l’enregistrement',
      diagramAlt:
        'Illustration : enregistrer une empreinte vocale et l’associer aux intervenants de la réunion',
      diagramIntroLine1: 'Enregistrer l’empreinte vocale',
      diagramIntroLine2: 'Obtenir une analyse de réunion précise',
      diagramSpeakerLabel: 'Intervenant 1',
      diagramMatchLabel: 'Associer l’empreinte',
      diagramUserName: 'Li Xiaoou',
      diagramFlowHint: 'Après l’enregistrement, la parole en réunion peut mieux vous être attribuée.',
    },
  },
  messages: {
    record: 'Le flux d’enregistrement n’est pas encore connecté.',
    upload: 'Le flux de téléversement n’est pas encore connecté.',
    more: 'D’autres actions seront bientôt disponibles.',
    voiceprint: 'Le flux d’enregistrement de l’empreinte vocale n’est pas encore connecté.',
  },
};

export default translation;
