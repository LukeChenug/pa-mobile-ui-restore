import React from 'react';
import { useTranslation, Trans } from 'react-i18next';
import { setLocaleOnClient, getLocaleOnClient, type Locale } from '@/i18n';
import i18n from '@/i18n/i18next-config';
import s from './index.module.less';

export function pageConfig() {
  return {
    title: 'i18n 多语言示例',
  };
}

// 方式一：useTranslation hook
function Method1Example() {
  const { t } = useTranslation();

  return (
    <div className={s.exampleWrapper}>
      <div className={s.exampleTitle}>方式一：useTranslation Hook</div>
      <div className={s.exampleItem}>
        <div className={s.demoBlock}>
          <div className={s.renderArea}>
            <h2>{t('common.confirm')}</h2>
          </div>
        </div>
        <div className={s.codeBlock}>
          <pre className={s.code}>
            <code>{`import { useTranslation } from 'react-i18next';

const { t } = useTranslation();
<h2>{t('common.confirm')}</h2>`}</code>
          </pre>
        </div>
      </div>
      <div className={s.exampleItem}>
        <div className={s.demoBlock}>
          <div className={s.renderArea}>
            <div style={{ whiteSpace: 'pre-line' }}>{t('common.demo2')}</div>
          </div>
        </div>
        <div className={s.codeBlock}>
          <pre className={s.code}>
            <code>{`import { useTranslation } from 'react-i18next';
// 支持 \\n 换行, demo2 中使用了 \\n 换行
const { t } = useTranslation();
<div style={{ whiteSpace: 'pre-line' }}>
  {t('common.demo2')}
</div>`}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}

// 方式二：Trans 组件
function Method2Example() {
  return (
    <div className={s.exampleWrapper}>
      <div className={s.exampleTitle}>方式二：Trans 组件</div>
      <div className={s.exampleItem}>
        <div className={s.demoBlock}>
          <div className={s.renderArea}>
            <Trans
              i18nKey="common.demo1"
              components={{
                span: <span style={{ fontWeight: 700 }} />,
              }}
            />
          </div>
        </div>
        <div className={s.codeBlock}>
          <pre className={s.code}>
            <code>{`import { Trans } from 'react-i18next';
// 支持 <br /> 换行, demo1 中使用了 <br /> 换行
<Trans
  i18nKey="common.demo1"
  components={{
    span: <span style={{ fontWeight: 700 }} />,
    div: <span style={{ fontWeight: 600 }} />,
  }}
/>`}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}

// 方式三：直接使用 i18n 实例
function Method3Example() {
  const tokens = ['back'];

  return (
    <div className={s.exampleWrapper}>
      <div className={s.exampleTitle}>方式三：直接使用 i18n 实例</div>
      {tokens.map((token) => (
        <div key={token} className={s.exampleItem}>
          <div className={s.demoBlock}>
            <div className={s.renderArea}>
              <span>{i18n.t(`common.${token}`)}</span>
            </div>
          </div>
          <div className={s.codeBlock}>
            <pre className={s.code}>
              <code>{`import i18n from '@/i18n/i18next-config';

<span>{i18n.t('common.${token}')}</span>`}</code>
            </pre>
          </div>
        </div>
      ))}
    </div>
  );
}

// 方式四：参数化翻译
function Method4Example() {
  const { t } = useTranslation();
  const [count, setCount] = React.useState(5);

  React.useEffect(() => {
    if (count > 0) {
      const timer = setTimeout(() => setCount(count - 1), 1000);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [count]);

  return (
    <div className={s.exampleWrapper}>
      <div className={s.exampleTitle}>方式四：参数化翻译（带动态参数）</div>
      <div className={s.exampleItem}>
        <div className={s.demoBlock}>
          <div className={s.renderArea}>
            <div>{t('common.demo3', { count })}</div>
          </div>
        </div>
        <div className={s.codeBlock}>
          <pre className={s.code}>
            <code>{`import { useTranslation } from 'react-i18next';

const { t } = useTranslation();
const [count, setCount] = useState(5);

// 翻译文本中使用 {{count}} 作为占位符
// 中文: '正在采集声音 (倒计时{{count}}秒)'
// 英文: 'Collecting audio (Countdown {{count}} seconds)'

<div>{t('common.demo3', { count })}</div>`}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}

export default function I18nDemo() {
  const localeFromCookie = getLocaleOnClient();
  // 处理 'zh-cn' 到 'zh' 的兼容性，默认使用 'en'
  const currentLocale = localeFromCookie === 'zh-cn' ? 'zh' : localeFromCookie || 'en';

  const handleSwitchLanguage = (locale: Locale) => {
    setLocaleOnClient(locale, true);
  };

  const languageOptions = [
    { value: 'en-US', label: 'English' },
    { value: 'zh-CN', label: '中文' },
    { value: 'fr-FR', label: 'Français' },
    { value: 'ja-JP', label: '日本語' },
    { value: 'es-ES', label: 'Español' },
    { value: 'zh-HK', label: '繁體中文' },
  ];

  return (
    <div className={s.container}>
      <div className={s.header}>
        <h1>i18n 多语言使用示例</h1>
        <div className={s.langSwitch}>
          <Select
            value={currentLocale}
            options={languageOptions}
            onChange={(value) => handleSwitchLanguage(value as Locale)}
          />
        </div>
      </div>

      <Method1Example />
      <Method2Example />
      <Method3Example />
      <Method4Example />
    </div>
  );
}

function Select({
  value,
  options,
  onChange,
}: {
  value: string;
  options: Array<{ value: string; label: string }>;
  onChange: (value: string) => void;
}) {
  const [isOpen, setIsOpen] = React.useState(false);
  const selectRef = React.useRef<HTMLDivElement>(null);

  const currentOption = options.find((opt) => opt.value === value) || options[0];

  // 点击外部关闭下拉菜单
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (selectRef.current && !selectRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleSelect = (optionValue: string) => {
    onChange(optionValue);
    setIsOpen(false);
  };

  return (
    <div className={s.customSelect} ref={selectRef}>
      <div className={s.selectTrigger} onClick={() => setIsOpen(!isOpen)}>
        <span className={s.selectValue}>{currentOption.label}</span>
        <span className={`${s.selectArrow} ${isOpen ? s.selectArrowOpen : ''}`}>▼</span>
      </div>
      {isOpen && (
        <div className={s.selectDropdown}>
          {options.map((option) => (
            <div
              key={option.value}
              className={`${s.selectOption} ${value === option.value ? s.selectOptionSelected : ''}`}
              onClick={() => handleSelect(option.value)}
            >
              {option.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
