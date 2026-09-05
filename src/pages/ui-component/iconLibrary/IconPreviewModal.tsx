import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { message } from 'antd';
import Lottie from 'lottie-react';
import HojoRemoteSvgIcon from '@/components/ui/HojoRemoteSvgIcon';
import HojoButton from '@/components/ui/HojoButton';
import HojoModal from '@/components/ui/HojoModal';
import { getIconAssetSrc } from './registry';
import { MOTION_JSON_VERSION } from './motion-tiles';
import { ICON_LIBRARY_COPY as COPY } from './copy';
import s from './IconPreviewModal.module.less';

export type IconCategoryKey = 'system' | 'business' | 'logo' | 'illust' | 'motion';

export interface IPreviewIcon {
  category: IconCategoryKey;
  /** public/assets/pa/icon 下的子目录（motion 不需要） */
  assetDir?: 'system' | 'business' | 'illust';
  /** 命名前缀（锁定，不可改） */
  prefix: string;
  /** 完整文件名 */
  fileName: string;
  id: string;
  label: string;
  allowColor: boolean;
  previewSize: number;
  /** motion：相对 assets 路径，如 pa/motion/motion-ai.json */
  lottiePath?: string;
}

interface IRenameResult {
  status: 'ok' | 'error';
  messages: string[];
  newFile?: string;
  newId?: string;
  label?: string;
  referenceCount?: number;
  references?: Array<{ file: string; count: number }>;
  registryHit?: boolean;
}

const isDev = process.env.NODE_ENV === 'development';
const NAME_RE = /^[a-z0-9-]+$/;
const COPY_ICON_URL = '/assets/pa/icon/system/system-copy-fill.svg';
const DOWNLOAD_ICON_URL = '/assets/pa/icon/system/system-download-alt.svg';

function MotionStage({ assetUrl }: { assetUrl: string }) {
  const [animationData, setAnimationData] = useState<unknown>(null);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoadError(false);
    setAnimationData(null);
    fetch(`${assetUrl}?v=${MOTION_JSON_VERSION}`)
      .then((res) => {
        if (!res.ok) throw new Error(String(res.status));
        return res.json();
      })
      .then((json) => {
        if (!cancelled) setAnimationData(json);
      })
      .catch(() => {
        if (!cancelled) setLoadError(true);
      });
    return () => {
      cancelled = true;
    };
  }, [assetUrl]);

  if (loadError) {
    return <span className={`cnBodyS ${s.motionPlaceholder}`}>{COPY.motion.loadFail}</span>;
  }
  if (!animationData) {
    return <span className={`cnBodyS ${s.motionPlaceholder}`}>{COPY.motion.loading}</span>;
  }
  return <Lottie animationData={animationData} loop autoplay className={s.motionLottie} />;
}

interface IconPreviewModalProps {
  icon: IPreviewIcon | null;
  getContainer?: HTMLElement | (() => HTMLElement) | false;
  onClose: () => void;
  onRenamed: (newFile: string) => void;
}

const IconPreviewModal: React.FC<IconPreviewModalProps> = ({ icon, getContainer, onClose, onRenamed }) => {
  const [nameInput, setNameInput] = useState('');
  const [busy, setBusy] = useState(false);

  const isMotion = icon?.category === 'motion';
  const fileExt = isMotion ? '.json' : '.svg';

  const assetUrl = useMemo(() => {
    if (!icon) return '';
    if (isMotion && icon.lottiePath) return getIconAssetSrc(icon.lottiePath);
    return `/assets/pa/icon/${icon.assetDir}/${icon.fileName}`;
  }, [icon, isMotion]);

  const baseName = useMemo(() => {
    if (!icon) return '';
    const noExt = icon.fileName.replace(new RegExp(`${fileExt.replace('.', '\\.')}$`, 'i'), '');
    return noExt.startsWith(icon.prefix) ? noExt.slice(icon.prefix.length) : noExt;
  }, [icon, fileExt]);

  useEffect(() => {
    setNameInput(baseName);
    setBusy(false);
  }, [baseName, icon?.fileName]);

  const copy = useCallback((text: string) => {
    void navigator.clipboard.writeText(text).then(
      () => message.success(COPY.copyOk),
      () => message.error(COPY.copyFail),
    );
  }, []);

  const snippet = useMemo(() => {
    if (!icon) return '';
    if (isMotion) return `'${assetUrl}'`;
    return icon.allowColor
      ? `<HojoRemoteSvgIcon url="${assetUrl}" color="var(--icon-primary)" style={{ fontSize: 24 }} />`
      : `<HojoRemoteSvgIcon url="${assetUrl}" style={{ fontSize: 24 }} />`;
  }, [icon, assetUrl, isMotion]);

  const codeLabel = isMotion ? COPY.preview.lottieLabel : COPY.preview.codeLabel;
  const copySourceLabel = isMotion ? COPY.preview.copyJson : COPY.preview.copySource;

  const copySnippet = useCallback(() => copy(snippet), [snippet, copy]);

  const copyPath = useCallback(() => {
    copy(assetUrl);
  }, [assetUrl, copy]);

  const copySource = useCallback(async () => {
    try {
      const res = await fetch(assetUrl);
      const text = await res.text();
      copy(text);
    } catch {
      message.error(COPY.preview.fetchFail);
    }
  }, [assetUrl, copy]);

  const download = useCallback(async () => {
    if (!icon) return;
    try {
      const res = await fetch(assetUrl);
      const blob = await res.blob();
      const href = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = href;
      a.download = icon.fileName;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(href);
    } catch {
      message.error(COPY.preview.fetchFail);
    }
  }, [icon, assetUrl]);

  const nameChanged = nameInput.trim() !== baseName && nameInput.trim().length > 0;
  const nameValid = NAME_RE.test(nameInput.trim());

  const requestRename = useCallback(async (): Promise<IRenameResult | null> => {
    if (!icon) return null;
    const res = await fetch('/__icon-rename', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ oldFile: icon.fileName, newName: nameInput.trim(), dryRun: false }),
    });
    const raw = await res.text();
    let data: IRenameResult & { error?: string };
    try {
      data = JSON.parse(raw);
    } catch {
      message.error(COPY.preview.devOnlyHint);
      return null;
    }
    if (data.status === 'error' || data.error) {
      message.error(data.messages?.join(' · ') || data.error || COPY.preview.renameFail);
      return null;
    }
    return data;
  }, [icon, nameInput]);

  const handleRename = useCallback(async () => {
    if (!nameChanged || !nameValid) return;
    setBusy(true);
    try {
      const out = await requestRename();
      if (out?.newFile) {
        message.success(COPY.preview.renameOk(out.referenceCount ?? 0));
        onRenamed(out.newFile);
      }
    } finally {
      setBusy(false);
    }
  }, [nameChanged, nameValid, requestRename, onRenamed]);

  if (!icon) return null;

  return (
    <HojoModal
      open={Boolean(icon)}
      onCancel={onClose}
      centered
      size="small"
      width={420}
      title={icon.fileName}
      fitContainer={Boolean(getContainer)}
      rootClassName={s.modalRoot}
      getContainer={getContainer ?? undefined}
      destroyOnClose
      footer={null}
    >
      <div className={s.body}>
        <div className={`${s.stage} ${isMotion ? s.stageMotion : ''}`}>
          {isMotion ? (
            <MotionStage assetUrl={assetUrl} />
          ) : (
            <HojoRemoteSvgIcon
              url={assetUrl}
              style={{ fontSize: icon.previewSize }}
              color={icon.allowColor ? 'var(--icon-primary)' : undefined}
            />
          )}
        </div>

        <div className={s.codeBlock}>
          <span className={`cnBodyS ${s.codeLabel}`}>{COPY.preview.pathKey}</span>
          <div className={s.codeField}>
            <input
              className={s.codeInput}
              value={assetUrl}
              readOnly
              spellCheck={false}
              onFocus={(e) => e.currentTarget.select()}
            />
            <button
              type="button"
              className={s.codeCopyBtn}
              onClick={copyPath}
              title={COPY.preview.copyPath}
            >
              <HojoRemoteSvgIcon url={COPY_ICON_URL} style={{ fontSize: 15 }} color="var(--text-secondary)" />
            </button>
          </div>
        </div>

        <div className={s.codeBlock}>
          <span className={`cnBodyS ${s.codeLabel}`}>{codeLabel}</span>
          <div className={s.codeField}>
            <input
              className={s.codeInput}
              value={snippet}
              readOnly
              spellCheck={false}
              onFocus={(e) => e.currentTarget.select()}
            />
            <button
              type="button"
              className={s.codeCopyBtn}
              onClick={copySnippet}
              title={COPY.preview.copyCode}
            >
              <HojoRemoteSvgIcon url={COPY_ICON_URL} style={{ fontSize: 15 }} color="var(--text-secondary)" />
            </button>
          </div>
        </div>

        {isDev ? (
          <div className={s.codeBlock}>
            <span className={`cnBodyS ${s.codeLabel}`}>{COPY.preview.renameTitle}</span>
            <div className={s.codeField}>
              <span className={s.lockSeg}>{icon.prefix}</span>
              <input
                className={s.codeInput}
                value={nameInput}
                disabled={busy}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder={baseName}
                spellCheck={false}
              />
              <button
                type="button"
                className={s.fieldActionBtn}
                disabled={!nameChanged || !nameValid || busy}
                onClick={handleRename}
              >
                {COPY.preview.renameApply}
              </button>
            </div>
            {nameChanged && !nameValid ? (
              <p className={`cnBodyS ${s.nameError}`}>{COPY.preview.nameInvalid}</p>
            ) : null}
          </div>
        ) : null}

        <div className={s.footerActions}>
          <HojoButton size="small" className={s.footerBtn} onClick={download}>
            <span className={s.footerBtnInner}>
              <HojoRemoteSvgIcon
                url={DOWNLOAD_ICON_URL}
                style={{ fontSize: 14 }}
                color="var(--text-inverse)"
              />
              {isMotion ? COPY.preview.downloadJson : COPY.preview.download}
            </span>
          </HojoButton>
          <HojoButton size="small" className={s.footerBtn} onClick={copySource}>
            {copySourceLabel}
          </HojoButton>
        </div>
      </div>
    </HojoModal>
  );
};

export default IconPreviewModal;
