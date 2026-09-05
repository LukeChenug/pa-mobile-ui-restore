/** 账户导出 / 删除相关 Figma 切图与整包插画（相对站点根路径 public） */
export const ACCOUNT_DATA_ASSETS = {
  /** 插画内金币位图（Figma Ellipse 24258，@2x 导出；金信封主插画见 `@/components/ui/pa-icons` 的 `GoldEnvelopeIllustration`） */
  illustrationMailCoin14: '/assets/my/account-data/illustration-mail-coin-14.png',
  exportEmailInputLine: '/assets/my/account-data/export-email-input-line.svg',
  decorCircle: '/assets/my/account-data/ellipse-24257.png',
  decorRect335: '/assets/my/account-data/decor-rect-335.png',
  decorRect337: '/assets/my/account-data/decor-rect-337.png',
  decorRect338: '/assets/my/account-data/decor-rect-338.png',
  /** 删除账户页底部装饰：402×402 SVG（Figma 3526:2005，内含 Group 与 translate） */
  deleteAccountDecoBottom: '/assets/my/account-data/delete-account-deco-bottom.svg',
  /** 删除账户页输入框底划线（Figma Line 12） */
  deleteAccountInputLine: '/assets/my/account-data/delete-account-input-line.svg',
  /** 删除中 / 导出完毕 底部装饰（Figma Group 2147209691 → 402 框 3548:2017） */
  accountFlowDecoBottom: '/assets/my/account-data/account-flow-deco-bottom.svg',
} as const;
