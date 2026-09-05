import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { history } from 'ice';
import classNames from 'classnames';
import HojoHeader from '@/components/ui/HojoHeader';
import HojoPopup from '@/components/ui/HojoPopup';
import { useWorkbenchPopupMount } from '@/components/feature/MobilePreview';
import { COPY } from './copy';
import s from './index.module.less';

type TInvoiceType = 'company' | 'personal';

const RADIO_CHECK_SVG = (
  <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
    <path
      d="M3 6.2L5.1 8.3L9.1 4.2"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

function isIssuedInvoicePreview(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  const status = params.get('status');
  const view = params.get('view');
  if (status === 'invoiced' || view === 'invoiced') return true;
  return params.get('invoiced') === '1';
}

export function pageConfig() {
  const issued = isIssuedInvoicePreview();
  return {
    title: issued ? COPY.pageTitleIssued : COPY.pageTitle,
  };
}

export default function SubscribeC06InvoicePage() {
  const workbenchPopupMount = useWorkbenchPopupMount();
  const [pageRootEl, setPageRootEl] = useState<HTMLDivElement | null>(null);
  const popupMount = workbenchPopupMount ?? pageRootEl;

  const isIssued = useMemo(() => isIssuedInvoicePreview(), []);

  const [invoiceType, setInvoiceType] = useState<TInvoiceType>('company');
  const [companyName, setCompanyName] = useState('');
  const [taxId, setTaxId] = useState('');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [bankName, setBankName] = useState('');
  const [bankAccount, setBankAccount] = useState('');
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [email, setEmail] = useState('');

  const [resendOpen, setResendOpen] = useState(false);
  const [resendEmail, setResendEmail] = useState('');

  useEffect(() => {
    if (!isIssued) return;
    setCompanyName(COPY.mockCompanyName);
    setTaxId(COPY.mockTaxId);
    setAddress(COPY.mockAddress);
    setPhone(COPY.mockPhone);
    setBankName(COPY.mockBankName);
    setBankAccount(COPY.mockBankAccount);
    setEmail(COPY.mockEmail);
  }, [isIssued]);

  const onBack = useCallback(() => {
    history?.push('/subscribe/c05-subscription-records?view=pro-active');
  }, []);

  const visibleInputsFilled = useMemo(() => {
    if (isIssued) return true;
    const companyFields = [companyName, taxId, address, phone, bankName, bankAccount];
    const personalFields = [contactName, contactPhone];
    const typeFields = invoiceType === 'company' ? companyFields : personalFields;
    return [...typeFields, email].some((v) => v.trim() !== '');
  }, [
    isIssued,
    invoiceType,
    companyName,
    taxId,
    address,
    phone,
    bankName,
    bankAccount,
    contactName,
    contactPhone,
    email,
  ]);

  const resendCanSubmit = resendEmail.trim().length > 0;

  const onMainSubmit = useCallback(() => {
    if (isIssued) {
      setResendEmail(email.trim());
      setResendOpen(true);
      return;
    }
    if (!visibleInputsFilled) return;
  }, [isIssued, email, visibleInputsFilled]);

  const onResendSubmit = useCallback(() => {
    if (!resendCanSubmit) return;
    setResendOpen(false);
  }, [resendCanSubmit]);

  const headerTitle = isIssued ? COPY.pageTitleIssued : COPY.pageTitle;
  const submitLabel = isIssued ? COPY.resendToEmail : COPY.submit;
  const isCompany = invoiceType === 'company';

  return (
    <div
      className={classNames(s.pageRoot, isIssued && s.isInvoiceIssued)}
      data-theme="light"
      ref={setPageRootEl}
    >
      <HojoHeader title={headerTitle} backgroundColor="transparent" onBack={onBack} />

      <main className={s.scrollContent}>
        <section className={classNames(s.invoiceCard, s.amountSummary)} aria-label={COPY.a11yInvoiceAmount}>
          <div className={s.invoiceRow}>
            <span className={classNames(s.invoiceLabel, 'cnBodyM')}>{COPY.labelInvoicedAmount}</span>
            <span className={classNames(s.invoiceAmountValue, 'cnBodyM')}>{COPY.amount3990}</span>
          </div>
        </section>

        <section className={s.invoiceCard} aria-label={COPY.a11yInvoiceInfo}>
          <div className={s.invoiceRow}>
            <span className={classNames(s.invoiceLabel, 'cnBodyM')}>{COPY.labelInvoiceType}</span>
            <div className={s.invoiceTypeCell}>
              <div className={s.typeOptions} role="radiogroup" aria-label={COPY.a11yInvoiceType}>
                <button
                  type="button"
                  className={classNames(s.radioItem, 'cnBodyM', isCompany && s.radioItemActive)}
                  role="radio"
                  aria-checked={isCompany}
                  disabled={isIssued}
                  onClick={() => setInvoiceType('company')}
                >
                  <span className={s.radioDot}>{RADIO_CHECK_SVG}</span>
                  {COPY.typeCompany}
                </button>
                <button
                  type="button"
                  className={classNames(s.radioItem, 'cnBodyM', !isCompany && s.radioItemActive)}
                  role="radio"
                  aria-checked={!isCompany}
                  disabled={isIssued}
                  onClick={() => setInvoiceType('personal')}
                >
                  <span className={s.radioDot}>{RADIO_CHECK_SVG}</span>
                  {COPY.typePersonal}
                </button>
              </div>
              <span className={classNames(s.invoiceTypeStatic, 'cnBodyM')} aria-hidden={!isIssued}>
                {COPY.typeCompany}
              </span>
            </div>
          </div>

          <div className={classNames(s.fieldsGroup, !isCompany && s.fieldsGroupHidden)} aria-hidden={!isCompany}>
            <div className={s.invoiceRow}>
              <span className={classNames(s.invoiceLabel, 'cnBodyM')}>{COPY.labelCompanyName}</span>
              <input
                className={classNames(s.invoiceInput, 'cnBodyM')}
                type="text"
                value={companyName}
                readOnly={isIssued}
                placeholder={isIssued ? undefined : COPY.placeholderCompanyName}
                onChange={(e) => setCompanyName(e.target.value)}
              />
            </div>
            <div className={s.invoiceRow}>
              <span className={classNames(s.invoiceLabel, 'cnBodyM')}>{COPY.labelTaxId}</span>
              <input
                className={classNames(s.invoiceInput, 'cnBodyM')}
                type="text"
                value={taxId}
                readOnly={isIssued}
                placeholder={isIssued ? undefined : COPY.placeholderTaxId}
                onChange={(e) => setTaxId(e.target.value)}
              />
            </div>
            <div className={s.invoiceRow}>
              <span className={classNames(s.invoiceLabel, 'cnBodyM')}>{COPY.labelAddress}</span>
              <input
                className={classNames(s.invoiceInput, 'cnBodyM')}
                type="text"
                value={address}
                readOnly={isIssued}
                placeholder={isIssued ? undefined : COPY.placeholderAddress}
                onChange={(e) => setAddress(e.target.value)}
              />
            </div>
            <div className={s.invoiceRow}>
              <span className={classNames(s.invoiceLabel, 'cnBodyM')}>{COPY.labelPhone}</span>
              <input
                className={classNames(s.invoiceInput, 'cnBodyM')}
                type="text"
                value={phone}
                readOnly={isIssued}
                placeholder={isIssued ? undefined : COPY.placeholderPhone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
            <div className={s.invoiceRow}>
              <span className={classNames(s.invoiceLabel, 'cnBodyM')}>{COPY.labelBankName}</span>
              <input
                className={classNames(s.invoiceInput, 'cnBodyM')}
                type="text"
                value={bankName}
                readOnly={isIssued}
                placeholder={isIssued ? undefined : COPY.placeholderBankName}
                onChange={(e) => setBankName(e.target.value)}
              />
            </div>
            <div className={s.invoiceRow}>
              <span className={classNames(s.invoiceLabel, 'cnBodyM')}>{COPY.labelBankAccount}</span>
              <input
                className={classNames(s.invoiceInput, 'cnBodyM')}
                type="text"
                value={bankAccount}
                readOnly={isIssued}
                placeholder={isIssued ? undefined : COPY.placeholderBankAccount}
                onChange={(e) => setBankAccount(e.target.value)}
              />
            </div>
          </div>

          <div className={classNames(s.fieldsGroup, isCompany && s.fieldsGroupHidden)} aria-hidden={isCompany}>
            <div className={s.invoiceRow}>
              <span className={classNames(s.invoiceLabel, 'cnBodyM')}>{COPY.labelContact}</span>
              <input
                className={classNames(s.invoiceInput, 'cnBodyM')}
                type="text"
                value={contactName}
                readOnly={isIssued}
                placeholder={isIssued ? undefined : COPY.placeholderContact}
                onChange={(e) => setContactName(e.target.value)}
              />
            </div>
            <div className={s.invoiceRow}>
              <span className={classNames(s.invoiceLabel, 'cnBodyM')}>{COPY.labelContactPhone}</span>
              <input
                className={classNames(s.invoiceInput, 'cnBodyM')}
                type="tel"
                value={contactPhone}
                readOnly={isIssued}
                placeholder={isIssued ? undefined : COPY.placeholderContactPhone}
                onChange={(e) => setContactPhone(e.target.value)}
              />
            </div>
          </div>
        </section>

        <section className={s.invoiceCard} aria-label={COPY.a11yReceiveInfo}>
          <div className={s.invoiceRow}>
            <span className={classNames(s.invoiceLabel, 'cnBodyM')}>{COPY.labelEmail}</span>
            <input
              className={classNames(s.invoiceInput, 'cnBodyM')}
              type="email"
              value={email}
              readOnly={isIssued}
              placeholder={isIssued ? undefined : COPY.placeholderEmail}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
        </section>
      </main>

      <div className={s.submitWrap}>
        <button
          type="button"
          className={classNames(s.submitBtn, 'cnBodyM', (visibleInputsFilled || isIssued) && s.submitBtnActive)}
          disabled={!visibleInputsFilled && !isIssued}
          onClick={onMainSubmit}
        >
          {submitLabel}
        </button>
      </div>

      <HojoPopup
        visible={resendOpen}
        onClose={() => setResendOpen(false)}
        title={COPY.resendPopupTitle}
        showHeader
        type="close"
        fullWidth
        className={s.uploadSheetHojoPopupBody}
        closeButtonClassName={s.closeBtnSurface}
        getContainer={popupMount ? () => popupMount : undefined}
        containerStyle={{ height: 'auto', maxHeight: '90%' }}
      >
        <div className={s.webLinkPopupSheet}>
          <div className={s.webLinkInputWrap}>
            <input
              type="email"
              className={classNames('cnBodyM', s.webLinkInput)}
              autoComplete="email"
              value={resendEmail}
              placeholder={COPY.placeholderEmail}
              onChange={(e) => setResendEmail(e.target.value)}
            />
          </div>
          <button
            type="button"
            className={classNames(
              'cnHeadlineXsStrong',
              s.webLinkSubmit,
              s.btnFull,
              resendCanSubmit ? s.btnSmallPrimary : s.btnSmallDisabled,
            )}
            disabled={!resendCanSubmit}
            onClick={onResendSubmit}
          >
            {COPY.submit}
          </button>
        </div>
      </HojoPopup>
    </div>
  );
}
