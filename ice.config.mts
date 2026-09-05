import { defineConfig } from '@ice/app';
import icestark from '@ice/plugin-icestark';
import antd from '@ice/plugin-antd';
import { lessVariables } from './src/styles/variables';
import { name } from './package.json';
import envConfig from './src/config/env';

export default defineConfig(() => ({
  ssr: false,
  ssg: false,
  // codeSplitting: 'page',
  dropLogLevel: process.env.PUB_ENV !== 'daily',
  devPublicPath: envConfig.devPublicPath,
  publicPath: `${envConfig.ossUriHost}/${name}/`,
  hash: process.env.PUB_ENV === 'daily' ? 'contenthash' : false,
  cssModules: {
    localIdentName: 'agent_[path][local][hash:8]',
  },
  plugins: [
    icestark({
      type: 'child',
    }),
    antd({
      theme: lessVariables,
    }),
  ],
  webpack: (config) => {
    // 允许手机通过局域网 IP 访问 dev server（避免 Invalid Host header）
    const prevDevServer = config.devServer ?? {};
    const prevSetup = prevDevServer.setupMiddlewares as
      | ((m: unknown[], d: unknown) => unknown[])
      | undefined;
    config.devServer = {
      ...prevDevServer,
      host: '0.0.0.0',
      allowedHosts: 'all',
      // 图标入库接口（仅 dev）：设计师在图标库展示页上传 SVG → 落盘 + 更新注册表。
      // 线上 ice build 不走 devServer，此接口天然不存在于产物中。
      setupMiddlewares: (middlewares: unknown[], devServer: { app?: any }) => {
        const result = prevSetup ? prevSetup(middlewares, devServer) : middlewares;
        devServer.app?.post('/__icon-intake', (req: any, res: any) => {
          let body = '';
          req.on('data', (chunk: Buffer) => {
            body += chunk;
            if (body.length > 8 * 1024 * 1024) req.destroy(); // 8MB 上限
          });
          req.on('end', async () => {
            res.setHeader('Content-Type', 'application/json');
            try {
              const { files } = JSON.parse(body || '{}');
              if (!Array.isArray(files) || files.length === 0) {
                res.statusCode = 400;
                res.end(JSON.stringify({ error: '缺少 files 数组' }));
                return;
              }
              // 避免 dev server 缓存旧版入库脚本（motion .json 等规则更新后需即时生效）
              const core = await import(
                `./scripts/icon-intake-core.mjs?intake=${Date.now()}`
              );
              const out = core.intakeBatch(process.cwd(), files);
              res.end(JSON.stringify(out));
            } catch (e: any) {
              res.statusCode = 500;
              res.end(JSON.stringify({ error: String(e?.message || e) }));
            }
          });
        });
        // 图标重命名接口（仅 dev）：只改主名称、锁前缀/后缀，同步注册表 + 自动替换全仓库引用。
        // 支持 dryRun 预检（先返回受影响引用清单，前端二次确认后再正式执行）。
        devServer.app?.post('/__icon-rename', (req: any, res: any) => {
          let body = '';
          req.on('data', (chunk: Buffer) => {
            body += chunk;
            if (body.length > 1 * 1024 * 1024) req.destroy(); // 1MB 上限
          });
          req.on('end', async () => {
            res.setHeader('Content-Type', 'application/json');
            try {
              const { oldFile, newName, dryRun } = JSON.parse(body || '{}');
              if (!oldFile || !newName) {
                res.statusCode = 400;
                res.end(JSON.stringify({ error: '缺少 oldFile 或 newName' }));
                return;
              }
              const core = await import(
                `./scripts/icon-rename-core.mjs?rename=${Date.now()}`
              );
              const out = core.renameIcon(process.cwd(), { oldFile, newName, dryRun });
              if (out.status === 'error') {
                res.statusCode = 422;
              }
              res.end(JSON.stringify(out));
            } catch (e: any) {
              res.statusCode = 500;
              res.end(JSON.stringify({ error: String(e?.message || e) }));
            }
          });
        });
        return result;
      },
    };
    // 修改 less-loader 配置
    config.module.rules.forEach((rule) => {
      if (rule.test && rule.test.toString().includes('less')) {
        rule.use.forEach((use) => {
          if (use.loader && use.loader.includes('less-loader')) {
            use.options = use.options || {};
            use.options.additionalData = "@import '~@/styles/mixins.less';";
          }
        });
      }
    });
    return config;
  },
  routes: {
    ignoreFiles: ['**/models/**', '**/components/**'],
  },
  proxy: {
    '/mock/hojo-uiatools-user': {
      target: 'https://daily-www.hojoai.com',
      changeOrigin: true,
      pathRewrite: { '^/mock/hojo-uiatools-user': '/hojo-uiatools-user' },
    },
    '/hojo-uiatools-user': {
      target: 'https://daily-www.hojoai.com',
      changeOrigin: true,
    },
    '/mock': {
      target: envConfig.proxyApi,
      changeOrigin: true,
      pathRewrite: { '^/mock': '' },
    },
  },
}));
