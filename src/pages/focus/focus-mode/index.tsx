import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import PauseOutlined from '@ant-design/icons/PauseOutlined';
import CaretRightOutlined from '@ant-design/icons/CaretRightOutlined';
import CloseOutlined from '@ant-design/icons/CloseOutlined';
import CheckOutlined from '@ant-design/icons/CheckOutlined';
import { MeshGradient } from '@paper-design/shaders-react';
import i18n from '@/i18n/i18next-config';
import s from './index.module.less';

// 专注时长选项（分钟）
const FOCUS_DURATIONS = [15, 25, 45, 60];

// 格式化时间显示
const formatTime = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

// 计算进度百分比
const calculateProgress = (current: number, total: number): number => {
  return ((total - current) / total) * 100;
};

export function pageConfig() {
  return {
    title: i18n.t('pageTitle', { ns: 'focus-mode' }),
  };
}

export default function FocusModePage() {
  const { t } = useTranslation('focus-mode');
  // 状态
  const [isActive, setIsActive] = useState(false); // 是否开始专注
  const [isPaused, setIsPaused] = useState(false); // 是否暂停
  const [selectedDuration, setSelectedDuration] = useState(25); // 选择的时长（分钟）
  const [timeLeft, setTimeLeft] = useState(25 * 60); // 剩余时间（秒）
  const [isCompleted, setIsCompleted] = useState(false); // 是否完成

  const totalTime = useRef(25 * 60);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // 示例任务数据
  const task = {
    title: t('task.title'),
    time: t('task.time'),
    duration: t('task.duration'),
  };

  // 开始专注
  const handleStart = useCallback(() => {
    totalTime.current = selectedDuration * 60;
    setTimeLeft(selectedDuration * 60);
    setIsActive(true);
    setIsPaused(false);
    setIsCompleted(false);
  }, [selectedDuration]);

  // 暂停/继续
  const handlePauseResume = useCallback(() => {
    setIsPaused((prev) => !prev);
  }, []);

  // 结束专注
  const handleStop = useCallback(() => {
    setIsActive(false);
    setIsPaused(false);
    setTimeLeft(selectedDuration * 60);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
  }, [selectedDuration]);

  // 完成专注
  const handleComplete = useCallback(() => {
    setIsCompleted(false);
    setIsActive(false);
    setTimeLeft(selectedDuration * 60);
  }, [selectedDuration]);

  // 选择时长
  const handleSelectDuration = (duration: number) => {
    if (!isActive) {
      setSelectedDuration(duration);
      setTimeLeft(duration * 60);
    }
  };

  // 计时器逻辑
  useEffect(() => {
    if (isActive && !isPaused && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setIsCompleted(true);
            setIsActive(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isActive, isPaused, timeLeft]);

  // 进度
  const progress = isActive ? calculateProgress(timeLeft, totalTime.current) : 0;

  // MeshGradient 背景组件 - Paper Design 配色
  const GradientBackground = () => (
    <div className={s.meshGradientWrapper}>
      <MeshGradient
        speed={1}
        scale={1}
        distortion={0.8}
        swirl={0.1}
        grainMixer={0.17}
        grainOverlay={0.1}
        colors={['#E0EAFF', '#241D9A', '#F75092', '#9F50D3']}
        style={{ width: '100%', height: '100%' }}
      />
    </div>
  );

  // 完成界面
  if (isCompleted) {
    return (
      <div className={s.container}>
        <GradientBackground />

        <div className={s.completedContent}>
          <div className={s.completedIcon}>
            <CheckOutlined />
          </div>
          <h1 className={`cnHeadlineMStrong ${s.completedTitle}`}>{t('completed.title')}</h1>
          <p className={`cnBodyM ${s.completedSubtitle}`}>
            {t('completed.subtitle', { minutes: selectedDuration })}
          </p>
          <p className={`cnBodyS ${s.completedTask}`}>{task.title}</p>

          <button className={s.primaryButton} onClick={handleComplete}>
            <span className="cnHeadlineMsStrong">{t('completed.button')}</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={s.container}>
      {/* MeshGradient 背景 */}
      <GradientBackground />

      {/* 顶部关闭按钮 */}
      {isActive && (
        <div className={s.topBar}>
          <div className={s.closeButton} onClick={handleStop}>
            <CloseOutlined />
          </div>
        </div>
      )}

      {/* 主内容区 */}
      <div className={s.mainContent}>
        {/* 任务信息 */}
        <div className={s.taskInfo}>
          <p className={`cnBodyS ${s.taskLabel}`}>{t('labels.currentFocus')}</p>
          <h2 className={`cnHeadlineMsStrong ${s.taskTitle}`}>{task.title}</h2>
        </div>

        {/* 计时器 */}
        <div className={s.timerSection}>
          {/* 圆形进度环 */}
          <div className={s.timerRing}>
            <svg className={s.progressSvg} viewBox="0 0 200 200">
              {/* 背景圆环 */}
              <circle
                className={s.progressBg}
                cx="100"
                cy="100"
                r="90"
                fill="none"
                strokeWidth="4"
              />
              {/* 进度圆环 */}
              <circle
                className={s.progressFill}
                cx="100"
                cy="100"
                r="90"
                fill="none"
                strokeWidth="4"
                strokeDasharray={`${2 * Math.PI * 90}`}
                strokeDashoffset={`${2 * Math.PI * 90 * (1 - progress / 100)}`}
                transform="rotate(-90 100 100)"
              />
            </svg>

            {/* 时间显示 */}
            <div className={s.timerDisplay}>
              <span className={s.timerText}>{formatTime(timeLeft)}</span>
              {isActive && (
                <span className={`cnBodyS ${s.timerStatus}`}>
                  {isPaused ? t('labels.paused') : t('labels.active')}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* 时长选择（未开始时显示） */}
        {!isActive && (
          <div className={s.durationSection}>
            <p className={`cnBodyS ${s.durationLabel}`}>{t('labels.selectDuration')}</p>
            <div className={s.durationOptions}>
              {FOCUS_DURATIONS.map((duration) => (
                <button
                  key={duration}
                  className={`${s.durationButton} ${selectedDuration === duration ? s.durationButtonActive : ''}`}
                  onClick={() => handleSelectDuration(duration)}
                >
                  <span className="cnBodyM">{duration}</span>
                  <span className={`cnBodyS ${s.durationUnit}`}>{t('labels.minutes')}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 底部操作区 */}
      <div className={s.bottomActions}>
        {!isActive ? (
          // 开始按钮
          <button className={s.primaryButton} onClick={handleStart}>
            <CaretRightOutlined className={s.buttonIcon} />
            <span className="cnHeadlineMsStrong">{t('labels.startFocus')}</span>
          </button>
        ) : (
          // 暂停/继续按钮
          <button className={s.controlButton} onClick={handlePauseResume}>
            {isPaused ? (
              <>
                <CaretRightOutlined className={s.buttonIcon} />
                <span className="cnHeadlineMsStrong">{t('labels.resume')}</span>
              </>
            ) : (
              <>
                <PauseOutlined className={s.buttonIcon} />
                <span className="cnHeadlineMsStrong">{t('labels.pause')}</span>
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
}
