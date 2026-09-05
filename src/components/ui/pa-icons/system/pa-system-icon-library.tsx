import type { ComponentType } from 'react';
import type { IPaSystemIconProps } from './types';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from './defaults';

import { PaIconAccount } from './PaIconAccount';
import { PaIconAgreementCheck } from './PaIconAgreementCheck';
import { PaIconAiMark } from './PaIconAiMark';
import { PaIconAutoKnowledge } from './PaIconAutoKnowledge';
import { PaIconCalendar } from './PaIconCalendar';
import { PaIconCameraFilled } from './PaIconCameraFilled';
import { PaIconCameraOutline } from './PaIconCameraOutline';
import { PaIconChangeIcon } from './PaIconChangeIcon';
import { PaIconChevronRight } from './PaIconChevronRight';
import { PaIconClose } from './PaIconClose';
import { PaIconCloud } from './PaIconCloud';
import { PaIconCompare } from './PaIconCompare';
import { PaIconCopy } from './PaIconCopy';
import { PaIconDelete } from './PaIconDelete';
import { PaIconDeleteFilled } from './PaIconDeleteFilled';
import { PaIconDeviceAudioOff } from './PaIconDeviceAudioOff';
import { PaIconDeviceAudioOn } from './PaIconDeviceAudioOn';
import { PaIconDownloadAlt } from './PaIconDownloadAlt';
import { PaIconEar } from './PaIconEar';
import { PaIconEdit } from './PaIconEdit';
import { PaIconFeedbackOutline } from './PaIconFeedbackOutline';
import { PaIconFeedbackReport } from './PaIconFeedbackReport';
import { PaIconFile } from './PaIconFile';
import { PaIconFileExcel } from './PaIconFileExcel';
import { PaIconFilePdf } from './PaIconFilePdf';
import { PaIconFileTranslate } from './PaIconFileTranslate';
import { PaIconFileWord } from './PaIconFileWord';
import { PaIconFolder } from './PaIconFolder';
import { PaIconHearing } from './PaIconHearing';
import { PaIconHome } from './PaIconHome';
import { PaIconInputNetwork } from './PaIconInputNetwork';
import { PaIconInstant } from './PaIconInstant';
import { PaIconJumpPlay } from './PaIconJumpPlay';
import { PaIconKnowledgeGraph } from './PaIconKnowledgeGraph';
import { PaIconKnowledgeState } from './PaIconKnowledgeState';
import { PaIconLandscape } from './PaIconLandscape';
import { PaIconLanguage } from './PaIconLanguage';
import { PaIconLanguageChevron } from './PaIconLanguageChevron';
import { PaIconLanguageDirectionArrow } from './PaIconLanguageDirectionArrow';
import { PaIconLike } from './PaIconLike';
import { PaIconLink } from './PaIconLink';
import { PaIconLinkType } from './PaIconLinkType';
import { PaIconLoadingDots } from './PaIconLoadingDots';
import { PaIconLogout } from './PaIconLogout';
import { PaIconLoop } from './PaIconLoop';
import { PaIconMeetingAudioFile } from './PaIconMeetingAudioFile';
import { PaIconMeetingSearchMic } from './PaIconMeetingSearchMic';
import { PaIconMemory } from './PaIconMemory';
import { PaIconMessage } from './PaIconMessage';
import { PaIconMicrophone } from './PaIconMicrophone';
import { PaIconMore } from './PaIconMore';
import { PaIconMute } from './PaIconMute';
import { PaIconNavBack } from './PaIconNavBack';
import { PaIconNewChat } from './PaIconNewChat';
import { PaIconNotification } from './PaIconNotification';
import { PaIconPause } from './PaIconPause';
import { PaIconPersonalization } from './PaIconPersonalization';
import { PaIconPhoto } from './PaIconPhoto';
import { PaIconPlay } from './PaIconPlay';
import { PaIconPrivacy } from './PaIconPrivacy';
import { PaIconProcessingTip } from './PaIconProcessingTip';
import { PaIconQueueDone } from './PaIconQueueDone';
import { PaIconQueueLoading } from './PaIconQueueLoading';
import { PaIconRecommendTag } from './PaIconRecommendTag';
import { PaIconResearch } from './PaIconResearch';
import { PaIconScheduleAddAttachment } from './PaIconScheduleAddAttachment';
import { PaIconScheduleChevrons } from './PaIconScheduleChevrons';
import { PaIconScroll } from './PaIconScroll';
import { PaIconSearch } from './PaIconSearch';
import { PaIconSeekBackward } from './PaIconSeekBackward';
import { PaIconSeekForward } from './PaIconSeekForward';
import { PaIconSend } from './PaIconSend';
import { PaIconSettings } from './PaIconSettings';
import { PaIconShare } from './PaIconShare';
import { PaIconShareForward } from './PaIconShareForward';
import { PaIconShuffle } from './PaIconShuffle';
import { PaIconSkipBack } from './PaIconSkipBack';
import { PaIconSkipForward } from './PaIconSkipForward';
import { PaIconSound } from './PaIconSound';
import { PaIconSourceDefault } from './PaIconSourceDefault';
import { PaIconThinking } from './PaIconThinking';
import { PaIconUndoSend } from './PaIconUndoSend';
import { PaIconUploadAlt } from './PaIconUploadAlt';
import { PaIconView } from './PaIconView';
import { PaIconVoiceInput } from './PaIconVoiceInput';
import { PaIconVoiceToText } from './PaIconVoiceToText';
import { PaIconVolumeOn } from './PaIconVolumeOn';
import { PaIconWarning } from './PaIconWarning';

export const PA_SYSTEM_ICON_LIBRARY_PREVIEW_SIZE = PA_SYSTEM_ICON_DEFAULT_SIZE;

export interface IPaSystemIconLibraryEntry {
  id: string;
  label: string;
  /** 历史字段：早期独立组件。新图标（含上传入库）只用 libraryAssetPath，故此字段可选。 */
  Component?: ComponentType<IPaSystemIconProps>;
  libraryAssetPath: string;
}

export const PA_SYSTEM_ICON_LIBRARY_ENTRIES: readonly IPaSystemIconLibraryEntry[] = [
  { id: 'PaIconAccount', label: 'Account', Component: PaIconAccount, libraryAssetPath: 'system-account.svg' },
  { id: 'PaIconAgreementCheck', label: 'Agreement Check', Component: PaIconAgreementCheck, libraryAssetPath: 'system-agreement-check.svg' },
  { id: 'PaIconAiMark', label: 'Ai Mark', Component: PaIconAiMark, libraryAssetPath: 'system-ai-mark.svg' },
  { id: 'PaIconAutoKnowledge', label: 'Auto Knowledge', Component: PaIconAutoKnowledge, libraryAssetPath: 'system-auto-knowledge.svg' },
  { id: 'PaIconCalendar', label: 'Calendar', Component: PaIconCalendar, libraryAssetPath: 'system-calendar.svg' },
  { id: 'PaIconCameraFilled', label: 'Camera Filled', Component: PaIconCameraFilled, libraryAssetPath: 'system-camera-filled.svg' },
  { id: 'PaIconCameraOutline', label: 'Camera Outline', Component: PaIconCameraOutline, libraryAssetPath: 'system-camera-outline.svg' },
  { id: 'PaIconChangeIcon', label: 'Change Icon', Component: PaIconChangeIcon, libraryAssetPath: 'system-change-icon.svg' },
  { id: 'PaIconChevronRight', label: 'Chevron Right', Component: PaIconChevronRight, libraryAssetPath: 'system-chevron-right.svg' },
  { id: 'PaIconClose', label: 'Close', Component: PaIconClose, libraryAssetPath: 'system-close.svg' },
  { id: 'PaIconCloud', label: 'Cloud', Component: PaIconCloud, libraryAssetPath: 'system-cloud.svg' },
  { id: 'PaIconCompare', label: 'Compare', Component: PaIconCompare, libraryAssetPath: 'system-compare.svg' },
  { id: 'PaIconCopy', label: 'Copy', Component: PaIconCopy, libraryAssetPath: 'system-copy.svg' },
  { id: 'PaIconDelete', label: 'Delete', Component: PaIconDelete, libraryAssetPath: 'system-delete.svg' },
  { id: 'PaIconDeleteFilled', label: 'Delete Filled', Component: PaIconDeleteFilled, libraryAssetPath: 'system-delete-filled.svg' },
  { id: 'PaIconDeviceAudioOff', label: 'Device Audio Off', Component: PaIconDeviceAudioOff, libraryAssetPath: 'system-device-audio-off.svg' },
  { id: 'PaIconDeviceAudioOn', label: 'Device Audio On', Component: PaIconDeviceAudioOn, libraryAssetPath: 'system-device-audio-on.svg' },
  { id: 'PaIconDownloadAlt', label: 'Download Alt', Component: PaIconDownloadAlt, libraryAssetPath: 'system-download-alt.svg' },
  { id: 'PaIconEar', label: 'Ear', Component: PaIconEar, libraryAssetPath: 'system-ear.svg' },
  { id: 'PaIconEdit', label: 'Edit', Component: PaIconEdit, libraryAssetPath: 'system-edit.svg' },
  { id: 'PaIconFeedbackOutline', label: 'Feedback Outline', Component: PaIconFeedbackOutline, libraryAssetPath: 'system-feedback-outline.svg' },
  { id: 'PaIconFeedbackReport', label: 'Feedback Report', Component: PaIconFeedbackReport, libraryAssetPath: 'system-feedback-report.svg' },
  { id: 'PaIconFile', label: 'File', Component: PaIconFile, libraryAssetPath: 'system-file.svg' },
  { id: 'PaIconFileExcel', label: 'File Excel', Component: PaIconFileExcel, libraryAssetPath: 'system-file-excel.svg' },
  { id: 'PaIconFilePdf', label: 'File Pdf', Component: PaIconFilePdf, libraryAssetPath: 'system-file-pdf.svg' },
  { id: 'PaIconFileTranslate', label: 'File Translate', Component: PaIconFileTranslate, libraryAssetPath: 'system-file-translate.svg' },
  { id: 'PaIconFileWord', label: 'File Word', Component: PaIconFileWord, libraryAssetPath: 'system-file-word.svg' },
  { id: 'PaIconFolder', label: 'Folder', Component: PaIconFolder, libraryAssetPath: 'system-folder.svg' },
  { id: 'PaIconHearing', label: 'Hearing', Component: PaIconHearing, libraryAssetPath: 'system-hearing.svg' },
  { id: 'PaIconHome', label: 'Home', Component: PaIconHome, libraryAssetPath: 'system-home.svg' },
  { id: 'PaIconInputNetwork', label: 'Input Network', Component: PaIconInputNetwork, libraryAssetPath: 'system-input-network.svg' },
  { id: 'PaIconInstant', label: 'Instant', Component: PaIconInstant, libraryAssetPath: 'system-instant.svg' },
  { id: 'PaIconJumpPlay', label: 'Jump Play', Component: PaIconJumpPlay, libraryAssetPath: 'system-jump-play.svg' },
  { id: 'PaIconKnowledgeGraph', label: 'Knowledge Graph', Component: PaIconKnowledgeGraph, libraryAssetPath: 'system-knowledge-graph.svg' },
  { id: 'PaIconKnowledgeState', label: 'Knowledge State', Component: PaIconKnowledgeState, libraryAssetPath: 'system-knowledge-state.svg' },
  { id: 'PaIconLandscape', label: 'Landscape', Component: PaIconLandscape, libraryAssetPath: 'system-landscape.svg' },
  { id: 'PaIconLanguage', label: 'Language', Component: PaIconLanguage, libraryAssetPath: 'system-language.svg' },
  { id: 'PaIconLanguageChevron', label: 'Language Chevron', Component: PaIconLanguageChevron, libraryAssetPath: 'system-language-chevron.svg' },
  { id: 'PaIconLanguageDirectionArrow', label: 'Language Direction Arrow', Component: PaIconLanguageDirectionArrow, libraryAssetPath: 'system-language-direction-arrow.svg' },
  { id: 'PaIconLike', label: 'Like', Component: PaIconLike, libraryAssetPath: 'system-like.svg' },
  { id: 'PaIconLink', label: 'Link', Component: PaIconLink, libraryAssetPath: 'system-link.svg' },
  { id: 'PaIconLinkType', label: 'Link Type', Component: PaIconLinkType, libraryAssetPath: 'system-link-type.svg' },
  { id: 'PaIconLoadingDots', label: 'Loading Dots', Component: PaIconLoadingDots, libraryAssetPath: 'system-loading-dots.svg' },
  { id: 'PaIconLogout', label: 'Logout', Component: PaIconLogout, libraryAssetPath: 'system-logout.svg' },
  { id: 'PaIconLoop', label: 'Loop', Component: PaIconLoop, libraryAssetPath: 'system-loop.svg' },
  { id: 'PaIconMeetingAudioFile', label: 'Meeting Audio File', Component: PaIconMeetingAudioFile, libraryAssetPath: 'system-meeting-audio-file.svg' },
  { id: 'PaIconMeetingSearchMic', label: 'Meeting Search Mic', Component: PaIconMeetingSearchMic, libraryAssetPath: 'system-meeting-search-mic.svg' },
  { id: 'PaIconMemory', label: 'Memory', Component: PaIconMemory, libraryAssetPath: 'system-memory.svg' },
  { id: 'PaIconMessage', label: 'Message', Component: PaIconMessage, libraryAssetPath: 'system-message.svg' },
  { id: 'PaIconMicrophone', label: 'Microphone', Component: PaIconMicrophone, libraryAssetPath: 'system-microphone.svg' },
  { id: 'PaIconMore', label: 'More', Component: PaIconMore, libraryAssetPath: 'system-more.svg' },
  { id: 'PaIconMute', label: 'Mute', Component: PaIconMute, libraryAssetPath: 'system-mute.svg' },
  { id: 'PaIconNavBack', label: 'Nav Back', Component: PaIconNavBack, libraryAssetPath: 'system-nav-back.svg' },
  { id: 'PaIconNewChat', label: 'New Chat', Component: PaIconNewChat, libraryAssetPath: 'system-new-chat.svg' },
  { id: 'PaIconNotification', label: 'Notification', Component: PaIconNotification, libraryAssetPath: 'system-notification.svg' },
  { id: 'PaIconPause', label: 'Pause', Component: PaIconPause, libraryAssetPath: 'system-pause.svg' },
  { id: 'PaIconPersonalization', label: 'Personalization', Component: PaIconPersonalization, libraryAssetPath: 'system-personalization.svg' },
  { id: 'PaIconPhoto', label: 'Photo', Component: PaIconPhoto, libraryAssetPath: 'system-photo.svg' },
  { id: 'PaIconPlay', label: 'Play', Component: PaIconPlay, libraryAssetPath: 'system-play.svg' },
  { id: 'PaIconPrivacy', label: 'Privacy', Component: PaIconPrivacy, libraryAssetPath: 'system-privacy.svg' },
  { id: 'PaIconProcessingTip', label: 'Processing Tip', Component: PaIconProcessingTip, libraryAssetPath: 'system-processing-tip.svg' },
  { id: 'PaIconQueueDone', label: 'Queue Done', Component: PaIconQueueDone, libraryAssetPath: 'system-queue-done.svg' },
  { id: 'PaIconQueueLoading', label: 'Queue Loading', Component: PaIconQueueLoading, libraryAssetPath: 'system-queue-loading.svg' },
  { id: 'PaIconRecommendTag', label: 'Recommend Tag', Component: PaIconRecommendTag, libraryAssetPath: 'system-recommend-tag.svg' },
  { id: 'PaIconResearch', label: 'Research', Component: PaIconResearch, libraryAssetPath: 'system-research.svg' },
  { id: 'PaIconScheduleAddAttachment', label: 'Schedule Add Attachment', Component: PaIconScheduleAddAttachment, libraryAssetPath: 'system-schedule-add-attachment.svg' },
  { id: 'PaIconScheduleChevrons', label: 'Schedule Chevrons', Component: PaIconScheduleChevrons, libraryAssetPath: 'system-schedule-chevrons.svg' },
  { id: 'PaIconScroll', label: 'Scroll', Component: PaIconScroll, libraryAssetPath: 'system-scroll.svg' },
  { id: 'PaIconSearch', label: 'Search', Component: PaIconSearch, libraryAssetPath: 'system-search.svg' },
  { id: 'PaIconSeekBackward', label: 'Seek Backward', Component: PaIconSeekBackward, libraryAssetPath: 'system-seek-backward.svg' },
  { id: 'PaIconSeekForward', label: 'Seek Forward', Component: PaIconSeekForward, libraryAssetPath: 'system-seek-forward.svg' },
  { id: 'PaIconSend', label: 'Send', Component: PaIconSend, libraryAssetPath: 'system-send.svg' },
  { id: 'PaIconSettings', label: 'Settings', Component: PaIconSettings, libraryAssetPath: 'system-settings.svg' },
  { id: 'PaIconShare', label: 'Share', Component: PaIconShare, libraryAssetPath: 'system-share.svg' },
  { id: 'PaIconShareForward', label: 'Share Forward', Component: PaIconShareForward, libraryAssetPath: 'system-share-forward.svg' },
  { id: 'PaIconShuffle', label: 'Shuffle', Component: PaIconShuffle, libraryAssetPath: 'system-shuffle.svg' },
  { id: 'PaIconSkipBack', label: 'Skip Back', Component: PaIconSkipBack, libraryAssetPath: 'system-skip-back.svg' },
  { id: 'PaIconSkipForward', label: 'Skip Forward', Component: PaIconSkipForward, libraryAssetPath: 'system-skip-forward.svg' },
  { id: 'PaIconSound', label: 'Sound', Component: PaIconSound, libraryAssetPath: 'system-sound.svg' },
  { id: 'PaIconSourceDefault', label: 'Source Default', Component: PaIconSourceDefault, libraryAssetPath: 'system-source-default.svg' },
  { id: 'PaIconThinking', label: 'Thinking', Component: PaIconThinking, libraryAssetPath: 'system-thinking.svg' },
  { id: 'PaIconUndoSend', label: 'Undo Send', Component: PaIconUndoSend, libraryAssetPath: 'system-undo-send.svg' },
  { id: 'PaIconUploadAlt', label: 'Upload Alt', Component: PaIconUploadAlt, libraryAssetPath: 'system-upload-alt.svg' },
  { id: 'PaIconView', label: 'View', Component: PaIconView, libraryAssetPath: 'system-view.svg' },
  { id: 'PaIconVoiceInput', label: 'Voice Input', Component: PaIconVoiceInput, libraryAssetPath: 'system-voice-input.svg' },
  { id: 'PaIconVoiceToText', label: 'Voice To Text', Component: PaIconVoiceToText, libraryAssetPath: 'system-voice-to-text.svg' },
  { id: 'PaIconVolumeOn', label: 'Volume On', Component: PaIconVolumeOn, libraryAssetPath: 'system-volume-on.svg' },
  { id: 'PaIconWarning', label: 'Warning', Component: PaIconWarning, libraryAssetPath: 'system-warning.svg' },
];
