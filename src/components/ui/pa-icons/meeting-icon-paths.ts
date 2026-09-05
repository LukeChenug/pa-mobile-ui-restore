/**
 * 会议模块：图标库仅收录「可复用的 UI 图标 / 小尺寸操作图形」。
 *
 * 以下类型留在 public/assets 供页面使用，但不出现在图标库（避免与真图标混淆）：
 * - 背景/横幅：tip-banner-bg 等
 * - 波形时间轴拼层：wave-track、wave-progress、wave-marker*、wave-base、wave-active、wave-dot、recording-active-waveform-static
 * - 空页/示意图切片：meeting-record-empty-80、voiceprint-empty/*、voiceprint-notice-card-decor
 * - 发言人头像合成层：pending-avatar-*、pending-speaker-avatar（非 complete 的底图）、pending-speaker-avatar-complete（整卡合成）
 * - 状态栏装饰：status-battery、status-cellular、status-wifi（若需展示可再纳入）
 * - 无引用或重复：close-x、record-guard-icon、home-logo-center、group-2147208533/8534/9228、agreement-checked、voiceprint-reminder/sheet-close、consent-tip-close-icon（PaIconClose）、consent-back-icon（PaIconNavBack）、more-icon（PaIconMore，以 my/more-24px 为准）、play-pause-icon + tip-arrow（PaIconPlay，以 play-pause 几何为准）、recording-active-icon + rerecord-mic（PaIconMicrophone，以 rerecord-mic 几何为准）、voiceprint-delete-20（PaIconDelete）、edit-icon（PaIconEdit）、queue-done（PaIconQueueDone）、agreement-check-icon（PaIconAgreementCheck）、group-2147209700（PaIconMeetingSearchMic32）、jump-play-icon（PaIconJumpPlay）、seek-backward/forward（PaIconSeekBackward / PaIconSeekForward）、share-icon（PaIconShare）、tip-processing-icon-16（PaIconProcessingTip）、queue-spinner（PaIconQueueLoading）
 * - mic-body / mic-inner：页面直链，不纳入图标库
 */
export const MEETING_ICON_ASSET_PATHS: readonly string[] = [
  'meeting-record/action-record-32.svg',
  'meeting-record/action-upload-32.svg',
  'meeting-record/agent-meet-32.svg',
  'meeting-record/bookmark-icon.svg',
];
