const translation = {
  exportEmail: {
    pageTitle: 'Exporter les données',
    emailPlaceholder: 'Votre adresse e-mail',
    exportBtn: 'Exporter',
    exportHint: "L'export peut prendre du temps. Surveillez votre boîte mail.",
    emailRequired: 'Veuillez saisir votre adresse e-mail.',
    a11y: { back: 'Retour', close: 'Fermer' },
  },
  exportDone: {
    pageTitle: 'Exporter les données',
    headline: 'Données exportées',
    subtitle: 'Vous recevrez bientôt un e-mail contenant vos données.',
    a11y: { close: 'Fermer', back: 'Retour' },
  },
  accountDeleting: {
    headline: 'Votre compte est en cours de suppression',
    subtitle: 'Cela peut prendre un certain temps.',
    relogin: 'Se reconnecter',
  },
  deleteAccount: {
    pageTitle: 'Supprimer le compte',
    instructionBefore: 'Confirmez le compte à supprimer, puis saisissez « ',
    phrase: 'Delete my account',
    instructionAfter: ' » ci-dessous et validez.',
    inputPlaceholder: 'Delete my account',
    submit: 'Supprimer le compte',
    phraseMismatch: 'Saisissez exactement la phrase « Delete my account » (sensible à la casse) avant de valider.',
    disclaimer: {
      irreversible: 'La suppression du compte est irréversible.',
      onceTitle: 'Une fois supprimé :',
      b1: 'Toutes les données (fichiers, conversations, contenus, etc.) seront perdues sans récupération',
      b2: "Vous perdrez l'accès aux services, abonnements et contenus enregistrés",
      b3: 'Impossible de récupérer ce compte ou son historique',
      otherTitle: 'Autres précisions :',
      o1: 'Certaines données peuvent être conservées temporairement si la loi l’exige (fraude, audit, régulation)',
      o2: 'Les sauvegardes ne disparaissent pas immédiatement mais sont purgées selon le cycle du système',
      exportLead: 'Pour exporter vos données au préalable, utilisez',
    },
    a11y: { back: 'Retour' },
  },
};

export default translation;
