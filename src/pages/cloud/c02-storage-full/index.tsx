import React, { useCallback, useEffect, useRef, useState } from 'react';
import { history } from 'ice';
import { useTranslation } from 'react-i18next';
import classNames from 'classnames';
import HojoButton from '@/components/ui/HojoButton';
import HojoPopup from '@/components/ui/HojoPopup';
import i18n from '@/i18n/i18next-config';
import s from './index.module.less';

export function pageConfig() {
  return {
    title: i18n.t('c02PageTitle', { ns: 'message-knowledge' }),
  };
}

/**
 * c02 私有云空间已满
 * - 弹层：HojoPopup（与项目一致：antd-mobile Popup 默认蒙层 rgba(0,0,0,0.3) + 组件库 sheet 圆角 20px）
 * - 挂到 cardContainer，与 c01 / FileUploadPopup 局部挂载一致
 * - 关闭动画结束后执行路由（afterClose）
 */
export default function CloudStorageFullPage() {
  const { t } = useTranslation('message-knowledge');
  const [visible, setVisible] = useState(false);
  const [sheetMount, setSheetMount] = useState<HTMLDivElement | null>(null);
  const pendingAfterClose = useRef<(() => void) | null>(null);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setVisible(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  const flushAfterClose = useCallback(() => {
    pendingAfterClose.current?.();
    pendingAfterClose.current = null;
  }, []);

  const requestClose = useCallback((after: () => void) => {
    pendingAfterClose.current = after;
    setVisible(false);
  }, []);

  const onDismiss = useCallback(() => {
    requestClose(() => {
      if (typeof window !== 'undefined' && window.history.length > 1) {
        window.history.back();
      }
    });
  }, [requestClose]);

  const goPrivateCloud = useCallback(() => {
    requestClose(() => {
      history?.push('/cloud/c01-private-cloud');
    });
  }, [requestClose]);

  return (
    <div ref={setSheetMount} className={s.cardContainer}>
      {sheetMount ? (
        <HojoPopup
          visible={visible}
          onClose={onDismiss}
          afterClose={flushAfterClose}
          fullWidth
          showHeader={false}
          showButton
          sheetNaturalHeight
          getContainer={() => sheetMount}
          className={s.hojoPopupBody}
          closeButtonClassName={s.closeBtnSurface}
          containerStyle={{
            boxSizing: 'border-box',
            height: 'auto',
            maxHeight: '100%',
          }}
        >
          <div className={s.sheetBody} role="dialog" aria-modal="true" aria-labelledby="c02FullTitle">
            <div className={s.illustrationWrap} aria-hidden>
              <img
                className={s.illustration}
                src="https://hojo-website-daily.oss-cn-shanghai.aliyuncs.com/hojo-design/hojo-pa/icons/icon-pa-cloud-l.svg"
                alt=""
                draggable={false}
              />
            </div>

            <h2 id="c02FullTitle" className={classNames('cnHeadlineMsStrong', s.title)}>
              {t('c02PageTitle')}
            </h2>
            <p className={classNames('cnBodyS', s.desc)}>{t('c02FullDesc')}</p>

            <HojoButton variant="default" size="large" className={s.primaryBtn} onClick={goPrivateCloud}>
              {t('c02FullPrimaryBtn')}
            </HojoButton>
          </div>
        </HojoPopup>
      ) : null}
    </div>
  );
}
