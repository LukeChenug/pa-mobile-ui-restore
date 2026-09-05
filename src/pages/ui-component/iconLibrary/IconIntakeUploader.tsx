import React, { useCallback, useRef, useState } from 'react';
import { message } from 'antd';
import s from './IconIntakeUploader.module.less';

/**
 * 图标入库上传器（仅 dev 生效）。
 * 设计师把已规范命名的 SVG 拖入/选择 → POST /__icon-intake → dev server 落盘 + 更新注册表。
 * 线上构建无此接口，组件本身也由调用方用 NODE_ENV 包裹，不进产物。
 */

interface IIntakeResult {
  file: string;
  status: 'ok' | 'skipped' | 'error';
  category?: string;
  messages: string[];
}

interface IIntakeResponse {
  summary: { total: number; ok: number; skipped: number; error: number };
  results: IIntakeResult[];
}

const STATUS_META: Record<IIntakeResult['status'], { icon: string; cls: string }> = {
  ok: { icon: '✓', cls: 'ok' },
  skipped: { icon: '⊘', cls: 'skipped' },
  error: { icon: '✗', cls: 'error' },
};

const readFileAsText = (file: File) =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result ?? ''));
    reader.onerror = () => reject(reader.error);
    reader.readAsText(file);
  });

const IconIntakeUploader: React.FC<{ embedded?: boolean }> = ({ embedded = false }) => {
  const [busy, setBusy] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [response, setResponse] = useState<IIntakeResponse | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = useCallback(async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    const accepted = Array.from(fileList).filter((f) => {
      const lower = f.name.toLowerCase();
      return lower.endsWith('.svg') || (lower.startsWith('motion-') && lower.endsWith('.json'));
    });
    if (accepted.length === 0) {
      message.warning('请选择 .svg 文件，或 motion- 前缀的 .json 动效文件');
      return;
    }
    setBusy(true);
    try {
      const files = await Promise.all(
        accepted.map(async (f) => ({ name: f.name, content: await readFileAsText(f) })),
      );
      const res = await fetch('/__icon-intake', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ files }),
      });
      const raw = await res.text();
      let data: IIntakeResponse & { error?: string };
      try {
        data = JSON.parse(raw) as IIntakeResponse & { error?: string };
      } catch {
        message.error('入库失败：开发服务未返回有效 JSON，请确认 npm start 已启动且编译无报错');
        return;
      }
      if (!res.ok) {
        message.error(data?.error || '入库失败');
        return;
      }
      setResponse(data as IIntakeResponse);
      const { summary } = data as IIntakeResponse;
      message.success(`完成：入库 ${summary.ok}，跳过 ${summary.skipped}，失败 ${summary.error}`);
    } catch (e) {
      message.error(`入库异常：${e instanceof Error ? e.message : String(e)}`);
    } finally {
      setBusy(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  }, []);

  return (
    <section className={`${s.wrap} ${embedded ? s.embedded : ''}`}>
      <div
        className={`${s.dropzone} ${dragOver ? s.dragOver : ''} ${busy ? s.busy : ''}`}
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          void handleFiles(e.dataTransfer.files);
        }}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".svg,image/svg+xml,.json,application/json"
          multiple
          hidden
          onChange={(e) => void handleFiles(e.target.files)}
        />
        <span className={s.dzTitle}>{busy ? '入库中…' : '拖入或点击上传 SVG / Motion JSON'}</span>
        <span className={s.dzHint}>
          SVG：system- / business- / illust- / business-logo- 前缀；JSON：motion- 前缀，落盘至 pa/motion
        </span>
        <span className={s.devBadge}>DEV ONLY · 本地预览专用</span>
      </div>

      {response && (
        <ul className={s.report}>
          {response.results.map((r, i) => {
            const meta = STATUS_META[r.status];
            return (
              <li key={`${r.file}-${i}`} className={`${s.row} ${s[meta.cls]}`}>
                <span className={s.rowIcon}>{meta.icon}</span>
                <span className={s.rowFile}>{r.file}</span>
                {r.category && <span className={s.rowCat}>{r.category}</span>}
                <span className={s.rowMsg}>{r.messages.join(' · ')}</span>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
};

export default IconIntakeUploader;
