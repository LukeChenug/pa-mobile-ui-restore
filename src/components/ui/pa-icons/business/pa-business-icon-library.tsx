import type { ComponentType } from 'react';
import type { IPaSystemIconProps } from '../system/types';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from '../system/defaults';

import { PaBizIconAddVoice } from './PaBizIconAddVoice';
import { PaBizIconAvatarCircle } from './PaBizIconAvatarCircle';
import { PaBizIconChapterAlt } from './PaBizIconChapterAlt';
import { PaBizIconCoreTopic } from './PaBizIconCoreTopic';
import { PaBizIconDocPage } from './PaBizIconDocPage';
import { PaBizIconExhibition } from './PaBizIconExhibition';
import { PaBizIconFlightTicket } from './PaBizIconFlightTicket';
import { PaBizIconFocusAudiomeeting } from './PaBizIconFocusAudiomeeting';
import { PaBizIconFocusBadminton } from './PaBizIconFocusBadminton';
import { PaBizIconFocusBoxing } from './PaBizIconFocusBoxing';
import { PaBizIconFocusDocs } from './PaBizIconFocusDocs';
import { PaBizIconFocusGeneral } from './PaBizIconFocusGeneral';
import { PaBizIconFocusLifting } from './PaBizIconFocusLifting';
import { PaBizIconFocusMeeting } from './PaBizIconFocusMeeting';
import { PaBizIconFocusReminders } from './PaBizIconFocusReminders';
import { PaBizIconFocusRunning } from './PaBizIconFocusRunning';
import { PaBizIconFocusSport } from './PaBizIconFocusSport';
import { PaBizIconFocusTasks } from './PaBizIconFocusTasks';
import { PaBizIconFocusTennis } from './PaBizIconFocusTennis';
import { PaBizIconFocusVideomeeting } from './PaBizIconFocusVideomeeting';
import { PaBizIconGuide } from './PaBizIconGuide';
import { PaBizIconHashtag } from './PaBizIconHashtag';
import { PaBizIconKnowledge } from './PaBizIconKnowledge';
import { PaBizIconKnowledgeBook } from './PaBizIconKnowledgeBook';
import { PaBizIconListCircle } from './PaBizIconListCircle';
import { PaBizIconMeeting } from './PaBizIconMeeting';
import { PaBizIconMovieTicket } from './PaBizIconMovieTicket';
import { PaBizIconMusic } from './PaBizIconMusic';
import { PaBizIconPlayForward } from './PaBizIconPlayForward';
import { PaBizIconQuickSearch } from './PaBizIconQuickSearch';
import { PaBizIconRecord } from './PaBizIconRecord';
import { PaBizIconRelatedKnowledge } from './PaBizIconRelatedKnowledge';
import { PaBizIconRelatedMaterials } from './PaBizIconRelatedMaterials';
import { PaBizIconSearchDoc } from './PaBizIconSearchDoc';
import { PaBizIconSuggest } from './PaBizIconSuggest';
import { PaBizIconTabExploreActive } from './PaBizIconTabExploreActive';
import { PaBizIconTabExploreInactive } from './PaBizIconTabExploreInactive';
import { PaBizIconTabFocusActive } from './PaBizIconTabFocusActive';
import { PaBizIconTabFocusInactive } from './PaBizIconTabFocusInactive';
import { PaBizIconTabKnowledgeActive } from './PaBizIconTabKnowledgeActive';
import { PaBizIconTabKnowledgeInactive } from './PaBizIconTabKnowledgeInactive';
import { PaBizIconTabMainActive } from './PaBizIconTabMainActive';
import { PaBizIconTabMainInactive } from './PaBizIconTabMainInactive';
import { PaBizIconTabMineActive } from './PaBizIconTabMineActive';
import { PaBizIconTabMineInactive } from './PaBizIconTabMineInactive';
import { PaBizIconTabSpeaker } from './PaBizIconTabSpeaker';
import { PaBizIconTodo } from './PaBizIconTodo';
import { PaBizIconTranslation } from './PaBizIconTranslation';
import { PaBizIconTravelMap } from './PaBizIconTravelMap';
import { PaBizIconUpload } from './PaBizIconUpload';

export const PA_BUSINESS_ICON_LIBRARY_PREVIEW_SIZE = PA_SYSTEM_ICON_DEFAULT_SIZE;

export interface IPaBusinessIconLibraryEntry {
  id: string;
  label: string;
  /** 历史字段：早期独立组件。新图标（含上传入库）只用 libraryAssetPath，故此字段可选。 */
  Component?: ComponentType<IPaSystemIconProps>;
  libraryAssetPath: string;
}

export const PA_BUSINESS_ICON_LIBRARY_ENTRIES: readonly IPaBusinessIconLibraryEntry[] = [
  { id: 'PaBizIconAddVoice', label: 'Add Voice', Component: PaBizIconAddVoice, libraryAssetPath: 'business-add-voice.svg' },
  { id: 'PaBizIconAvatarCircle', label: 'Avatar Circle', Component: PaBizIconAvatarCircle, libraryAssetPath: 'business-avatar-circle.svg' },
  { id: 'PaBizIconChapterAlt', label: 'Chapter Alt', Component: PaBizIconChapterAlt, libraryAssetPath: 'business-chapter-alt.svg' },
  { id: 'PaBizIconCoreTopic', label: 'Core Topic', Component: PaBizIconCoreTopic, libraryAssetPath: 'business-core-topic.svg' },
  { id: 'PaBizIconDocPage', label: 'Doc Page', Component: PaBizIconDocPage, libraryAssetPath: 'business-doc-page.svg' },
  { id: 'PaBizIconExhibition', label: 'Exhibition', Component: PaBizIconExhibition, libraryAssetPath: 'business-exhibition.svg' },
  { id: 'PaBizIconFlightTicket', label: 'Flight Ticket', Component: PaBizIconFlightTicket, libraryAssetPath: 'business-flight-ticket.svg' },
  { id: 'PaBizIconFocusAudiomeeting', label: 'Focus Audiomeeting', Component: PaBizIconFocusAudiomeeting, libraryAssetPath: 'business-focus-audiomeeting.svg' },
  { id: 'PaBizIconFocusBadminton', label: 'Focus Badminton', Component: PaBizIconFocusBadminton, libraryAssetPath: 'business-focus-badminton.svg' },
  { id: 'PaBizIconFocusBoxing', label: 'Focus Boxing', Component: PaBizIconFocusBoxing, libraryAssetPath: 'business-focus-boxing.svg' },
  { id: 'PaBizIconFocusDocs', label: 'Focus Docs', Component: PaBizIconFocusDocs, libraryAssetPath: 'business-focus-docs.svg' },
  { id: 'PaBizIconFocusGeneral', label: 'Focus General', Component: PaBizIconFocusGeneral, libraryAssetPath: 'business-focus-general.svg' },
  { id: 'PaBizIconFocusLifting', label: 'Focus Lifting', Component: PaBizIconFocusLifting, libraryAssetPath: 'business-focus-lifting.svg' },
  { id: 'PaBizIconFocusMeeting', label: 'Focus Meeting', Component: PaBizIconFocusMeeting, libraryAssetPath: 'business-focus-meeting.svg' },
  { id: 'PaBizIconFocusReminders', label: 'Focus Reminders', Component: PaBizIconFocusReminders, libraryAssetPath: 'business-focus-reminders.svg' },
  { id: 'PaBizIconFocusRunning', label: 'Focus Running', Component: PaBizIconFocusRunning, libraryAssetPath: 'business-focus-running.svg' },
  { id: 'PaBizIconFocusSport', label: 'Focus Sport', Component: PaBizIconFocusSport, libraryAssetPath: 'business-focus-sport.svg' },
  { id: 'PaBizIconFocusTasks', label: 'Focus Tasks', Component: PaBizIconFocusTasks, libraryAssetPath: 'business-focus-tasks.svg' },
  { id: 'PaBizIconFocusTennis', label: 'Focus Tennis', Component: PaBizIconFocusTennis, libraryAssetPath: 'business-focus-tennis.svg' },
  { id: 'PaBizIconFocusVideomeeting', label: 'Focus Videomeeting', Component: PaBizIconFocusVideomeeting, libraryAssetPath: 'business-focus-videomeeting.svg' },
  { id: 'PaBizIconGuide', label: 'Guide', Component: PaBizIconGuide, libraryAssetPath: 'business-guide.svg' },
  { id: 'PaBizIconHashtag', label: 'Hashtag', Component: PaBizIconHashtag, libraryAssetPath: 'business-hashtag.svg' },
  { id: 'PaBizIconKnowledge', label: 'Knowledge', Component: PaBizIconKnowledge, libraryAssetPath: 'business-knowledge.svg' },
  { id: 'PaBizIconKnowledgeBook', label: 'Knowledge Book', Component: PaBizIconKnowledgeBook, libraryAssetPath: 'business-knowledge-book.svg' },
  { id: 'PaBizIconListCircle', label: 'List Circle', Component: PaBizIconListCircle, libraryAssetPath: 'business-list-circle.svg' },
  { id: 'PaBizIconMeeting', label: 'Meeting', Component: PaBizIconMeeting, libraryAssetPath: 'business-meeting.svg' },
  { id: 'PaBizIconMovieTicket', label: 'Movie Ticket', Component: PaBizIconMovieTicket, libraryAssetPath: 'business-movie-ticket.svg' },
  { id: 'PaBizIconMusic', label: 'Music', Component: PaBizIconMusic, libraryAssetPath: 'business-music.svg' },
  { id: 'PaBizIconPlayForward', label: 'Play Forward', Component: PaBizIconPlayForward, libraryAssetPath: 'business-play-forward.svg' },
  { id: 'PaBizIconQuickSearch', label: 'Quick Search', Component: PaBizIconQuickSearch, libraryAssetPath: 'business-quick-search.svg' },
  { id: 'PaBizIconRecord', label: 'Record', Component: PaBizIconRecord, libraryAssetPath: 'business-record.svg' },
  { id: 'PaBizIconRelatedKnowledge', label: 'Related Knowledge', Component: PaBizIconRelatedKnowledge, libraryAssetPath: 'business-related-knowledge.svg' },
  { id: 'PaBizIconRelatedMaterials', label: 'Related Materials', Component: PaBizIconRelatedMaterials, libraryAssetPath: 'business-related-materials.svg' },
  { id: 'PaBizIconSearchDoc', label: 'Search Doc', Component: PaBizIconSearchDoc, libraryAssetPath: 'business-search-doc.svg' },
  { id: 'PaBizIconSuggest', label: 'Suggest', Component: PaBizIconSuggest, libraryAssetPath: 'business-suggest.svg' },
  { id: 'PaBizIconTabExploreActive', label: 'Tab Explore Active', Component: PaBizIconTabExploreActive, libraryAssetPath: 'business-tab-explore-active.svg' },
  { id: 'PaBizIconTabExploreInactive', label: 'Tab Explore Inactive', Component: PaBizIconTabExploreInactive, libraryAssetPath: 'business-tab-explore-inactive.svg' },
  { id: 'PaBizIconTabFocusActive', label: 'Tab Focus Active', Component: PaBizIconTabFocusActive, libraryAssetPath: 'business-tab-focus-active.svg' },
  { id: 'PaBizIconTabFocusInactive', label: 'Tab Focus Inactive', Component: PaBizIconTabFocusInactive, libraryAssetPath: 'business-tab-focus-inactive.svg' },
  { id: 'PaBizIconTabKnowledgeActive', label: 'Tab Knowledge Active', Component: PaBizIconTabKnowledgeActive, libraryAssetPath: 'business-tab-knowledge-active.svg' },
  { id: 'PaBizIconTabKnowledgeInactive', label: 'Tab Knowledge Inactive', Component: PaBizIconTabKnowledgeInactive, libraryAssetPath: 'business-tab-knowledge-inactive.svg' },
  { id: 'PaBizIconTabMainActive', label: 'Tab Main Active', Component: PaBizIconTabMainActive, libraryAssetPath: 'business-tab-main-active.svg' },
  { id: 'PaBizIconTabMainInactive', label: 'Tab Main Inactive', Component: PaBizIconTabMainInactive, libraryAssetPath: 'business-tab-main-inactive.svg' },
  { id: 'PaBizIconTabMineActive', label: 'Tab Mine Active', Component: PaBizIconTabMineActive, libraryAssetPath: 'business-tab-mine-active.svg' },
  { id: 'PaBizIconTabMineInactive', label: 'Tab Mine Inactive', Component: PaBizIconTabMineInactive, libraryAssetPath: 'business-tab-mine-inactive.svg' },
  { id: 'PaBizIconTabSpeaker', label: 'Tab Speaker', Component: PaBizIconTabSpeaker, libraryAssetPath: 'business-tab-speaker.svg' },
  { id: 'PaBizIconTodo', label: 'Todo', Component: PaBizIconTodo, libraryAssetPath: 'business-todo.svg' },
  { id: 'PaBizIconTranslation', label: 'Translation', Component: PaBizIconTranslation, libraryAssetPath: 'business-translation.svg' },
  { id: 'PaBizIconTravelMap', label: 'Travel Map', Component: PaBizIconTravelMap, libraryAssetPath: 'business-travel-map.svg' },
  { id: 'PaBizIconUpload', label: 'Upload', Component: PaBizIconUpload, libraryAssetPath: 'business-upload.svg' },
];
