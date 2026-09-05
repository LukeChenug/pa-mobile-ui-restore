import React, { useState } from 'react';
import { PaIconClose } from '@/components/ui/pa-icons';
import s from './index.module.less';

const EVENT_TYPES = ['General', 'Meeting', 'Workout', 'Travel'];
const REPEAT_OPTIONS = ['Does not repeat', 'Daily', 'Weekly', 'Monthly'];
const REMINDER_OPTIONS = ['No Reminder', '5 minutes before', '15 minutes before', '1 hour before'];

export function pageConfig() {
  return {
    title: 'Add Schedule (EN)',
  };
}

const ChevronDown = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
    <path d="M4 6L8 10L12 6" stroke="#2B2D28" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function ScheduleCreateEnPage() {
  const [title, setTitle] = useState('');
  const [eventType, setEventType] = useState(EVENT_TYPES[0]);
  const [repeat, setRepeat] = useState(REPEAT_OPTIONS[0]);
  const [reminder, setReminder] = useState(REMINDER_OPTIONS[0]);
  const [aiSuggestions, setAiSuggestions] = useState(false);
  const [participants, setParticipants] = useState('');
  const [location, setLocation] = useState('');

  return (
    <div className={s.container}>
      <div className={s.backdrop} />
      <div className={s.panel}>
        <div className={s.header}>
          <button className={s.circleBtn} onClick={() => window.history.back()} aria-label="Close">
            <PaIconClose />
          </button>
          <h1 className={s.title}>Add Schedule</h1>
          <button className={s.circleBtn} aria-label="Confirm">
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
              <circle cx="18" cy="18" r="18" fill="rgba(43,45,40,0.08)" />
              <path d="M12 18L16 22L24 14" stroke="#2B2D28" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        <div className={s.content}>
          <section className={s.card}>
            <div className={s.titleRow}>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className={s.titleInput}
                placeholder="Event title"
              />
              <button className={s.iconBtn} aria-label="Calendar">
                <img src="/assets/focus/focus-docs.svg" alt="" />
              </button>
            </div>
          </section>

          <section className={s.card}>
            <div className={s.row}>
              <span className={s.label}>Event Type</span>
              <button
                className={s.valueButton}
                onClick={() => {
                  const next = (EVENT_TYPES.indexOf(eventType) + 1) % EVENT_TYPES.length;
                  setEventType(EVENT_TYPES[next]);
                }}
              >
                <span>{eventType}</span>
                <ChevronDown />
              </button>
            </div>
            <div className={s.divider} />
            <div className={s.row}>
              <span className={s.label}>Start Time</span>
              <div className={s.timeGroup}>
                <span className={s.pill}>Jan 22, 2026</span>
                <span className={s.pill}>15:00</span>
              </div>
            </div>
            <div className={s.divider} />
            <div className={s.row}>
              <span className={s.label}>End Time</span>
              <div className={s.timeGroup}>
                <span className={s.pill}>Jan 22, 2026</span>
                <span className={s.pill}>15:00</span>
              </div>
            </div>
          </section>

          <section className={s.card}>
            <div className={s.row}>
              <span className={s.label}>Repeat</span>
              <button
                className={s.valueButton}
                onClick={() => {
                  const next = (REPEAT_OPTIONS.indexOf(repeat) + 1) % REPEAT_OPTIONS.length;
                  setRepeat(REPEAT_OPTIONS[next]);
                }}
              >
                <span>{repeat}</span>
                <ChevronDown />
              </button>
            </div>
            <div className={s.divider} />
            <div className={s.row}>
              <span className={s.label}>Reminder</span>
              <button
                className={s.valueButton}
                onClick={() => {
                  const next = (REMINDER_OPTIONS.indexOf(reminder) + 1) % REMINDER_OPTIONS.length;
                  setReminder(REMINDER_OPTIONS[next]);
                }}
              >
                <span>{reminder}</span>
                <ChevronDown />
              </button>
            </div>
          </section>

          <section className={`${s.card} ${s.aiCard}`}>
            <div className={s.aiTextWrap}>
              <div className={s.aiTitle}>
                <img src="/assets/focus/icon-ai-14px.svg" alt="" />
                <span>AI Suggestions</span>
              </div>
              <p>Turn on to get daily schedule suggestions.</p>
            </div>
            <button
              aria-label="toggle ai suggestion"
              className={`${s.switch} ${aiSuggestions ? s.switchOn : ''}`}
              onClick={() => setAiSuggestions((v) => !v)}
            >
              <span className={s.knob} />
            </button>
          </section>

          <section className={s.card}>
            <div className={s.row}>
              <span className={s.label}>Participants</span>
              <input
                value={participants}
                onChange={(e) => setParticipants(e.target.value)}
                className={s.inlineInput}
                placeholder="Add participants"
              />
            </div>
            <div className={s.divider} />
            <div className={s.row}>
              <span className={s.label}>Location</span>
              <input
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className={s.inlineInput}
                placeholder="Add location"
              />
            </div>
          </section>

          <section className={s.card}>
            <p className={s.noteTitle}>Need help planning today?</p>
            <button className={s.attachBtn}>
              <span>+</span>
              <span>Add Attachment</span>
            </button>
          </section>
        </div>
      </div>
    </div>
  );
}
