const translation = {
  exportEmail: {
    pageTitle: 'データをエクスポート',
    emailPlaceholder: 'メールアドレス',
    exportBtn: 'エクスポート',
    exportHint: '処理に時間がかかる場合があります。メールをご確認ください。',
    emailRequired: 'メールアドレスを入力してください',
    a11y: { back: '戻る', close: '閉じる' },
  },
  exportDone: {
    pageTitle: 'データをエクスポート',
    headline: 'エクスポートが完了しました',
    subtitle: 'まもなくデータを含むメールが届きます。',
    a11y: { close: '閉じる', back: '戻る' },
  },
  accountDeleting: {
    headline: 'アカウントを削除処理中です',
    subtitle: 'しばらく時間がかかることがあります。',
    relogin: '再ログイン',
  },
  deleteAccount: {
    pageTitle: 'アカウントを削除',
    instructionBefore: '削除するアカウントを確認し、下に「',
    phrase: 'Delete my account',
    instructionAfter: '」と入力して送信してください。',
    inputPlaceholder: 'Delete my account',
    submit: 'アカウントを削除',
    phraseMismatch: '確認フレーズ「Delete my account」を大文字・小文字を含めて正確に入力してから送信してください。',
    disclaimer: {
      irreversible: 'アカウント削除は取り消せません。',
      onceTitle: '削除後は次のとおりです：',
      b1: 'ファイル、会話、ナレッジなどすべてのデータが永久に失われ、復元できません',
      b2: '関連サービス、サブスクリプション、保存コンテンツにアクセスできなくなります',
      b3: 'このアカウントと履歴を再度取得することはできません',
      otherTitle: 'その他：',
      o1: '法令上の義務（不正対策、監査、規制など）により、一部データは一定期間保持される場合があります',
      o2: 'バックアップ上のデータは即時には消えず、所定のサイクルで完全に消去されます',
      exportLead: 'データをエクスポートする場合は、次をご利用ください：',
    },
    a11y: { back: '戻る' },
  },
};

export default translation;
