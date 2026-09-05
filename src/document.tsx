/**
 * The page's HTML template structure, using JSX.
 */
import { Meta, Title, Links, Main, Scripts } from 'ice';
import { description } from '../package.json';

// document.documentElement.setAttribute('data-theme', 'dark');

export default function Document() {
  return (
    <html data-theme="light">
      <head>
        <meta charSet="utf-8" />
        <meta name="description" content={description} />
        <meta name="referrer" content="no-referrer" />
        <link
          rel="icon"
          href={`https://hojo-website-${process.env.PUB_ENV === 'daily' ? 'daily' : 'prod'}.oss-cn-shanghai.aliyuncs.com/hojo-static/assets/img/favicon.ico`}
        />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover"
        />
        {/* 加入主屏幕后以独立 WebApp 打开时可隐藏 Safari 部分界面；普通标签页内地址栏仍由系统控制 */}
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="theme-color" content="#f4f4f4" media="(prefers-color-scheme: light)" />
        <meta name="theme-color" content="#181818" media="(prefers-color-scheme: dark)" />
        <script src="//at.alicdn.com/t/c/font_4676815_yz3pvbfk5ub.js" />
        {/* FIGMA-CAPTURE-TEMP: 临时注入,code-to-design 抓取后请删除 */}
        <script src="https://mcp.figma.com/mcp/html-to-design/capture.js" async />
        <Meta />
        <Title />
        <Links />
      </head>
      <body>
        <Main />
        <Scripts />
      </body>
    </html>
  );
}
