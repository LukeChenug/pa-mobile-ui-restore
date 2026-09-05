# A new ice.js project

## 新页面query事例
Implement this design from Figma.
@https://www.figma.com/design/SdyJXsLV1ahpKSjrs5TOMe/430%E6%B5%B7%E5%A4%96PA%E8%AE%BE%E8%AE%A1%E6%96%87%E6%A1%A3?node-id=1599-13124&m=dev
还原到路由 <route_path>，记得使用 skill。
在layout左侧菜单栏里加一个主页的一级目录，把这个页面命名为首页，加入到主页的目录。
必须完成：六语 i18n、资源本地化、关键 SVG 自包含。
完成后给我：文件清单 + 自检结果 + 风险项。


## 添加 SSH 公钥，配置项目git权限 --
https://account-devops.aliyun.com/settings/ssh

## Usage npm

```bash
$ npm install --global yarn

$ npm install

$ npm start

```

## Usage - yarn

````bash
$ npm install --global yarn

$ yarn

$ yarn start


## Directories

```md
.
├── README.md
├── ice.config.mts                  # The project config.
├── package.json
├── .browserslistrc                 # Browsers that support.
├── public                          # Static files.
├── src                             # Application source code.
│   ├── app.ts                      # The app entry.
│   ├── assets                      # Assets directory.
│   ├── document.tsx                # The document entry.
│   ├── components                  # Components directory.
│   ├── pages                       # Pages directory.
│   │   ├── index.module.css        # Index page style.
│   │   └── index.tsx               # Index page component.
│   └── typings.d.ts                # The type definition.
└── tsconfig.json
````

> Note: The resources in `public` directory will be completely copied to the `output` directory during the build phase, and the filename will not be changed.

For more detail, please visit [docs](https://v3.ice.work/).

## 组件库

antd：https://ant.design/components/overview-cn
antd mobile：https://mobile.ant.design/zh/components/button

## 状态管理

https://v3.ice.work/docs/guide/advanced/store#%E5%88%9D%E5%A7%8B%E5%8C%96-store
注意： 目录结构不可变更，页面级store只能在页面文件夹内使用，外部组件不可使用。

## i18n

使用文档： https://react.i18next.com/
demo：https://github.com/i18next/react-i18next/blob/master/example/react-typescript/simple/src/App.tsx

tsx内使用

```
import { useTranslation } from 'react-i18next';
const { t } = useTranslation();
{t('common.welcome')}
```

ts内使用

```
import i18next from '@/i18n/i18next-config';

i18next.t('menu.agent.index');
```

dayjs:
https://dayjs.fenxianglu.cn/category/i18n.html#%E5%9C%A8nodejs%E4%B8%AD%E5%8A%A0%E8%BD%BD%E8%AF%AD%E8%A8%80%E9%85%8D%E7%BD%AE
https://unpkg.com/dayjs@1.11.13/locale.json

antd:
https://ant.design/docs/react/i18n-cn
https://ant.design/components/config-provider-cn#config-provider-demo-locale

## 状态管理

~~ ice store（已经弃用）： https://v3.ice.work/docs/guide/advanced/store#%E5%88%9D%E5%A7%8B%E5%8C%96-store
注意： 目录结构不可变更，页面级store只能在页面文件夹内使用，外部组件不可使用。~~

zustand：https://awesomedevin.github.io/zustand-vue/docs/introduce/start/zustand
