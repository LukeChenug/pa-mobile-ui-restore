import React, { useState, useEffect } from 'react';
import { Spin, message } from 'antd';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { tomorrow } from 'react-syntax-highlighter/dist/esm/styles/prism';
import s from './index.module.less';

interface IMarkdownViewerProps {
  content?: string;
  url?: string;
  title?: string;
  loading?: boolean;
  showCopyButton?: boolean;
  showFullscreenButton?: boolean;
}

type TCodeProps = {
  inline?: boolean;
  className?: string;
  children: React.ReactNode;
};

const MarkdownViewer: React.FC<IMarkdownViewerProps> = ({ content = '', url, loading = false }) => {
  const [markdownContent, setMarkdownContent] = useState<string>(content);
  const [isLoading, setIsLoading] = useState<boolean>(loading);

  useEffect(() => {
    if (url) {
      fetchMarkdownContent(url);
    } else {
      setMarkdownContent(content);
    }
  }, [url, content]);

  const fetchMarkdownContent = async (mdUrl: string) => {
    setIsLoading(true);
    try {
      const response = await fetch(mdUrl);
      if (!response.ok) {
        throw new Error('Failed to fetch markdown content');
      }
      const text = await response.text();
      setMarkdownContent(text);
    } catch (error) {
      message.error('加载Markdown文档失败');
      console.error('Error fetching markdown:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const CodeBlock: React.FC<TCodeProps> = ({ inline, className, children, ...props }) => {
    const match = /language-(\w+)/.exec(className || '');
    const language = match ? match[1] : '';

    return !inline && match ? (
      <SyntaxHighlighter style={tomorrow} language={language} PreTag="div" className={s.codeBlock} {...props}>
        {String(children).replace(/\n$/, '')}
      </SyntaxHighlighter>
    ) : (
      <code className={s.inlineCode} {...props}>
        {children}
      </code>
    );
  };

  return (
    <div className={`${s.markdownViewer}`}>
      <Spin spinning={isLoading}>
        <div className={s.markdownContent}>
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              code: CodeBlock,
              h1: ({ children }) => <h1 className={s.heading1}>{children}</h1>,
              h2: ({ children }) => <h2 className={s.heading2}>{children}</h2>,
              h3: ({ children }) => <h3 className={s.heading3}>{children}</h3>,
              h4: ({ children }) => <h4 className={s.heading4}>{children}</h4>,
              h5: ({ children }) => <h5 className={s.heading5}>{children}</h5>,
              h6: ({ children }) => <h6 className={s.heading6}>{children}</h6>,
              blockquote: ({ children }) => <blockquote className={s.blockquote}>{children}</blockquote>,
              table: ({ children }) => (
                <div className={s.tableWrapper}>
                  <table className={s.table}>{children}</table>
                </div>
              ),
              a: ({ href, children }) => (
                <a href={href} className={s.link} target="_blank" rel="noopener noreferrer">
                  {children}
                </a>
              ),
              img: ({ src, alt }) => <img src={src} alt={alt} className={s.image} />,
            }}
          >
            {markdownContent}
          </ReactMarkdown>
        </div>
      </Spin>
    </div>
  );
};

export default MarkdownViewer;
