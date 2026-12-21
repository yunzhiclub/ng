# Angular 22

基于 `angular19` 的目录结构，包含示例应用及四个独立发布的库：

| 项目 | npm 包 | 输出目录 |
| --- | --- | --- |
| common | @yunzhi/ng-common | dist/common |
| theme | @yunzhi/ng-theme | dist/theme |
| mock-api | @yunzhi/ng-mock-api | dist/mock-api |
| mock-api-testing | @yunzhi/ng-mock-api-testing | dist/mock-api-testing |

## 环境及安装

Angular 22.3.4、TypeScript 6.0，Node.js 要求 `^22.22.3 || ^24.15.0 || >=26.0.0`。
使用 nvm 时，在本目录执行：

```bash
nvm use
npm ci
```

依赖安装在本目录，使用独立的 `package-lock.json`。无需在仓库根目录安装或执行 `npm link`。

## 构建及开发

```bash
npm run build         # 按依赖顺序构建四个库，再构建示例应用
npm start             # 构建本地库并启动示例应用
npm run build:libs    # 只构建四个库
npm run build:testing # 构建 Mock API 及测试库
```

`mock-api-testing` 通过 TypeScript 路径映射使用本地 `dist/mock-api`，不依赖 npm 上的旧版本。
修改 Mock API 库后，请重新构建该库。

构建使用 `@angular/build:application` 和 `@angular/build:library`。
库入口由各自 `package.json` 的 `exports` 配置，输出为可发布的 Angular Package Format，默认生产配置使用 partial compilation。
模板使用 `@if` / `@for`。组件显式使用 `ChangeDetectionStrategy.Eager`，应用保留 Zone.js，以兼容既有普通字段及异步订阅的更新行为。

## 测试

```bash
npm run build:libs
npm run test:ci       # 所有项目，无头 Chrome，单次执行
npm test -- common   # 构建本地库后，交互运行指定项目
```

测试需要本机安装 Chrome。无法自动发现时设置 `CHROME_BIN`，例如 macOS：

```bash
export CHROME_BIN="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
```

保留 Jasmine、Karma 和 jasmine-marbles，支持现有 `fakeAsync`、`tick` 和 `getTestScheduler().flush()` 用法。
CI 配置位于仓库 `.github/workflows/angular22.yml`。

## 发布

四个库版本从 `22.0.0` 开始，Angular peerDependencies 为 `^22.0.0`。
先完成构建和测试，再在对应的 `dist` 子目录执行 `npm publish --access public`。
发布顺序为 `mock-api`、`mock-api-testing`，其余两个库可独立发布。
