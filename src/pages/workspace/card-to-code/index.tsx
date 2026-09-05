import React from 'react';
import { useTranslation } from 'react-i18next';
import HojoButton from '@/components/ui/HojoButton';
import HojoRemoteSvgIcon from '@/components/ui/HojoRemoteSvgIcon';
import i18n from '@/i18n/i18next-config';
import s from './index.module.less';

const ICON_DELIVERABLE_PDF = '/assets/workspace/card-to-code/deliverable-pdf-icon.svg';
const ICON_STATUS_COMPLETED = '/assets/workspace/status-completed-check.svg';
const ICON_KNOWLEDGE_LOADING = '/assets/workspace/card-to-code/knowledge-saving-loading.svg';
const ICON_PLAY = '/assets/pa/icon/system/system-play.svg';
const ICON_FEEDBACK = '/assets/pa/icon/system/system-feedback-outline.svg';
const ICON_QUEUE_DONE = '/assets/pa/icon/system/system-queue-done.svg';
const ICON_STEP = '/assets/workspace/step-indicator.svg';
const PROJECT_HEADER_BG = '/assets/workspace/card-to-code/project-card-header-bg.svg';

const WORKFLOW_STEP_KEYS = ['step1', 'step2', 'step3', 'step4'] as const;
const TASK_KEYS = ['task1', 'task2', 'task3', 'task4'] as const;
const ROLE_ITEMS = [
  { key: 'roleCeo', active: false },
  { key: 'roleBusinessOwner', active: true },
  { key: 'roleProductOps', active: false },
] as const;

type TDeliverableStatus = 'saving' | 'failed' | 'saved';

type TDeliverableItem = {
  nameKey: 'fileName' | 'fileNameLong';
  status: TDeliverableStatus;
  tall?: boolean;
};

const DELIVERABLE_ITEMS: TDeliverableItem[] = [
  { nameKey: 'fileName', status: 'saving' },
  { nameKey: 'fileName', status: 'failed' },
  { nameKey: 'fileName', status: 'saved' },
  { nameKey: 'fileNameLong', status: 'saved', tall: true },
];

export function pageConfig() {
  return {
    title: i18n.t('pageTitle', { ns: 'workspace' }),
  };
}

function StepIndicatorIcon() {
  return <img src={ICON_STEP} alt="" className={s.stepIcon} aria-hidden />;
}

function WorkflowStep({
  title,
  desc,
  showLine,
}: {
  title: string;
  desc: string;
  showLine: boolean;
}) {
  return (
    <div className={s.stepBlock}>
      <div className={s.stepLeftCol}>
        <StepIndicatorIcon />
        {showLine ? <div className={s.stepLine} aria-hidden /> : null}
      </div>
      <div className={s.stepRightCol}>
        <h3 className={`cnHeadlineXsStrong ${s.stepTitle}`}>{title}</h3>
        <p className={`cnBodyM ${s.stepDesc}`}>{desc}</p>
      </div>
    </div>
  );
}

function TaskRow({ label }: { label: string }) {
  return (
    <div className={s.stepTitleRow}>
      <StepIndicatorIcon />
      <p className={`cnHeadlineXsStrong ${s.taskLabel}`}>{label}</p>
    </div>
  );
}

function DeliverableFileItem({
  name,
  status,
  tall,
  t,
}: {
  name: string;
  status: TDeliverableStatus;
  tall?: boolean;
  t: (key: string) => string;
}) {
  return (
    <div className={tall ? `${s.fileItem} ${s.fileItemTall}` : s.fileItem}>
      <div className={tall ? `${s.fileTitleRow} ${s.fileTitleRowLong}` : s.fileTitleRow}>
        <img src={ICON_DELIVERABLE_PDF} alt="" className={s.fileIconImg} aria-hidden />
        <p className={`cnHeadlineXsStrong ${tall ? `${s.fileName} ${s.fileNameLong}` : s.fileName}`}>{name}</p>
      </div>
      <div className={s.fileStatusBar}>
        {status === 'saving' ? (
          <>
            <div className={s.loadingRow}>
              <img src={ICON_KNOWLEDGE_LOADING} alt="" className={s.loadingIconImg} aria-hidden />
              <p className={`cnBodyS ${s.fileStatusText}`}>{t('fileStatusSaving')}</p>
            </div>
            <HojoRemoteSvgIcon
              url={ICON_PLAY}
              className={s.fileStatusIconPlay}
              color="var(--icon-primary)"
              style={{ fontSize: 8 }}
            />
          </>
        ) : null}
        {status === 'failed' ? (
          <>
            <p className={`cnBodyS ${s.fileStatusTextError}`}>{t('fileStatusFailed')}</p>
            <HojoRemoteSvgIcon
              url={ICON_FEEDBACK}
              className={s.fileStatusIconError}
              color="var(--icon-primary)"
              style={{ fontSize: 16 }}
            />
          </>
        ) : null}
        {status === 'saved' ? (
          <>
            <p className={`cnBodyS ${s.fileStatusText}`}>{t('fileStatusSaved')}</p>
            <HojoRemoteSvgIcon
              url={ICON_PLAY}
              className={s.fileStatusIconPlay}
              color="var(--icon-primary)"
              style={{ fontSize: 8 }}
            />
          </>
        ) : null}
      </div>
    </div>
  );
}

export default function WorkspacePage() {
  const { t } = useTranslation('workspace');

  return (
    <div className={s.page} data-theme="light">
      <div className={s.stack}>
        <section className={s.roleSection} aria-label={t('roleSectionAria')}>
          <div className={s.roleList}>
            {ROLE_ITEMS.map(({ key, active }) => (
              <div key={key} className={`${s.roleItem} ${active ? s.roleItemActive : ''}`}>
                <span className={`cnBodyM ${active ? s.roleTextSecondary : s.roleTextPrimary}`}>
                  {t(key)}
                </span>
                {active ? (
                  <HojoRemoteSvgIcon
                    url={ICON_QUEUE_DONE}
                    className={s.roleActiveIcon}
                    color="#CACAC9"
                  />
                ) : null}
              </div>
            ))}
          </div>
          <div className={s.roleOther}>
            <span className={`cnBodyM ${s.roleTextPrimary}`}>{t('roleOther')}</span>
            <span className={`cnBodyM ${s.roleOtherPlaceholder}`}>{t('roleOtherPlaceholder')}</span>
          </div>
        </section>

        <article className={s.card} aria-label={t('requestCardAria')}>
          <div className={s.cardBody}>
            <h2 className={`cnHeadlineXsStrong ${s.cardTitle}`}>{t('requestTitle')}</h2>
            <p className={`cnBodyM ${s.cardDesc}`}>{t('requestDesc')}</p>
          </div>
        </article>

        <article className={`${s.card} ${s.workflowCard}`} aria-label={t('workflowCardAria')}>
          {WORKFLOW_STEP_KEYS.map((key, index) => (
            <WorkflowStep
              key={key}
              title={t(`${key}Title`)}
              desc={t(`${key}Desc`)}
              showLine={index < WORKFLOW_STEP_KEYS.length - 1}
            />
          ))}
        </article>

        <article className={`${s.card} ${s.projectCard}`} aria-label={t('summaryCardAria')}>
          <div className={s.projectHeader}>
            <img src={PROJECT_HEADER_BG} alt="" className={s.projectHeaderBg} aria-hidden />
            <div className={s.projectHeaderContent}>
              <h2 className={`cnHeadlineMsStrong ${s.projectTitle}`}>{t('projectTitle')}</h2>
              <p className={`cnBodyS ${s.projectSubtitle}`}>{t('projectSubtitle')}</p>
            </div>
          </div>
          <div className={s.projectBody}>
            <p className={`cnBodyM ${s.taskCount}`}>{t('taskCount')}</p>
            {TASK_KEYS.map((key) => (
              <TaskRow key={key} label={t(`${key}Title`)} />
            ))}
          </div>
        </article>

        <article className={`${s.card} ${s.deliverablesCard}`} aria-label={t('completedCardAria')}>
          <div className={s.deliverablesHeader}>
            <h2 className={`cnHeadlineMsStrong ${s.deliverablesTitle}`}>{t('deliverablesTitle')}</h2>
            <div className={s.statusBadge}>
              <img src={ICON_STATUS_COMPLETED} alt="" className={s.statusIcon} />
              <span className={`cnBodyS ${s.statusText}`}>{t('statusCompleted')}</span>
            </div>
          </div>
          <div className={s.deliverablesBody}>
            <p className={`cnBodyM ${s.resultHint}`}>{t('resultHint')}</p>
            {DELIVERABLE_ITEMS.map((item) => (
              <DeliverableFileItem
                key={`${item.nameKey}-${item.status}-${item.tall ? 'tall' : 'normal'}`}
                name={t(item.nameKey)}
                status={item.status}
                tall={item.tall}
                t={t}
              />
            ))}
          </div>
        </article>

        <div className={`${s.card} ${s.actionCard}`}>
          <HojoButton className={s.actionBtn} block>
            {t('startWork')}
          </HojoButton>
          <HojoButton className={s.actionBtn} variant="white" block>
            {t('regenerate')}
          </HojoButton>
        </div>
      </div>
    </div>
  );
}
