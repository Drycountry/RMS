# RMS — 软件需求追溯管理工具

RMS 是一个基于 Electron 的单机桌面工具，用于维护软件研制过程中的需求追溯数据。

当前版本围绕以下对象提供录入、编辑、统计、导出和迁移能力：

- **软件**（Software）— 作为所有数据的顶层隔离单元
- **软件任务**（SoftwareTask）— 来源、需求类型、优先级、实现状态、变更情况
- **软件需求**（SoftwareRequirement）
- **概设模块**（DesignModule）
- **详设单元**（DesignUnit）
- **代码单元**（CodeUnit）
- **测试**：单元测试、集成测试、配置项测试、系统测试
- **追溯关系**：9 类双向追溯，覆盖需求→任务、模块→需求、单元→模块、代码→单元、代码→单元测试、模块→集成测试、需求→配置项测试、任务→系统测试、单元→需求

## 技术栈

| 类别 | 技术 |
|------|------|
| 框架 | Vue 3（Composition API） |
| 语言 | TypeScript（strict 模式） |
| 状态管理 | Pinia |
| UI 组件库 | Element Plus + @element-plus/icons-vue |
| 路由 | Vue Router（Hash 模式、懒加载） |
| 构建工具 | Vite + vite-plugin-electron |
| 桌面壳 | Electron 30 |
| 打包 | electron-builder |
| 测试 | Vitest + jsdom + @vue/test-utils |
| Excel 导出 | xlsx（SheetJS） |

## 本地运行

```bash
# 安装依赖
npm install

# 启动 Vite 开发服务器（纯前端模式，可从浏览器访问）
npm run dev

# 启动 Electron 桌面窗口（需先 dev 启动 Vite，然后另开终端启动 Electron）
npm run dev:electron   # 如果有配置

# 运行测试
npm test               # 单次运行
npm run test:watch     # 持续监听

# 构建桌面应用
npm run build          # vue-tsc 类型检查 → vite build → electron-builder 打包
```

## 数据存储

- **主数据文件**：`user_data/rms-data.json` — 存储所有实体、追溯关系和当前选中软件
- **调试日志文件**：`user_data/runtime-debug.json` — 记录主进程/渲染进程数据加载阶段信息

**数据流**：

1. **Electron 环境**：主进程通过 IPC（`load-data` / `save-data`）读写 JSON 文件，渲染进程通过 preload 暴露的 `ipcRenderer.invoke` 调用
2. **浏览器环境**（`npm run dev`）：渲染进程通过 `fetch` 直接读取 `user_data/rms-data.json`，此模式下不持久化保存

数据在 Pinia store 中保持为单一响应式对象，页面关闭前通过 `beforeunload` 事件触发保存。

## 主要功能

| 功能 | 说明 |
|------|------|
| **实体 CRUD** | 对软件、任务、需求、模块、单元、代码、测试提供表格展示 + 弹窗新增/编辑 |
| **追溯矩阵** | 复用 `TraceMatrix` 组件，以矩阵勾选形式建立/解除追溯关系，实时显示未关联项统计 |
| **统计面板** | 按实现状态和优先级统计任务分布；统计初始需求 vs 变更需求数量 |
| **Excel 导出** | 支持 9 种导出选项（含追溯矩阵），使用 xlsx 库生成 `.xlsx` 文件，自动高亮未关联列 |
| **数据迁移** | 跨软件复制实体数据，重新生成 ID，按映射恢复字段关联和追溯关系，源数据不变 |

## 路由结构

| 路由路径 | 页面 | 说明 |
|----------|------|------|
| `/software` | SoftwareList | 软件列表（默认首页） |
| `/tasks` | TaskList | 任务管理 |
| `/requirements` | RequirementList | 需求管理 |
| `/design` | DesignView | 概设模块 & 详设单元 |
| `/modules` | ModulesView | 概设模块 |
| `/units` | UnitsView | 详设单元 |
| `/code` | CodeView | 代码单元 |
| `/unit-tests` | UnitTestsView | 单元测试 |
| `/integration-tests` | IntegrationTestsView | 集成测试 |
| `/config-tests` | ConfigTestsView | 配置项测试 |
| `/system-tests` | SystemTestsView | 系统测试 |
| `/tests` | TestsView | 测试总览 |
| `/statistics` | StatisticsView | 统计面板 |
| `/trace/requirement-task` | RequirementTaskTrace | 需求↔任务追溯 |
| `/trace/module-requirement` | ModuleRequirementTrace | 模块↔需求追溯 |
| `/trace/unit-module` | UnitModuleTrace | 单元↔模块追溯 |
| `/trace/code-unit` | CodeUnitTrace | 代码↔单元追溯 |
| `/trace/code-unit-test` | CodeUnitTestTrace | 代码↔单元测试追溯 |
| `/trace/module-integration-test` | ModuleIntegrationTestTrace | 模块↔集成测试追溯 |
| `/trace/requirement-config-test` | RequirementConfigTestTrace | 需求↔配置项测试追溯 |
| `/trace/task-system-test` | TaskSystemTestTrace | 任务↔系统测试追溯 |
| `/export` | ExportView | Excel 导出 |
| `/migration` | MigrationView | 数据迁移 |

## 目录说明

```
rms/
├── electron/                  # Electron 主进程与 preload
│   ├── main.ts                # 窗口创建、IPC 注册（load-data / save-data / debug-log）
│   ├── preload.ts             # 向渲染进程安全暴露 ipcRenderer（invoke/on/off/send）
│   └── electron-env.d.ts      # Electron 环境类型声明
├── src/
│   ├── main.ts                # Vue 应用入口：初始化 Pinia/ElementPlus/Router/数据加载/保存
│   ├── App.vue                # 根组件：顶部导航栏（软件选择器 + 侧边导航菜单）
│   ├── style.css              # 全局样式（Material Design 3 风格 CSS 变量）
│   ├── router/index.ts        # Hash 路由配置（24 条路由，全部懒加载）
│   ├── types/
│   │   ├── index.ts           # 核心类型定义：实体接口、AppData、TraceRelations、常量
│   │   └── trace.ts           # 追溯矩阵和导出相关类型
│   ├── stores/
│   │   └── app/
│   │       ├── shared.ts      # 默认数据、cloneDefaultData、getItemsByPrefix
│   │       ├── traceHelpers.ts # 追溯关系增删查辅助函数
│   │       ├── traceSync.ts   # 追溯方向归一化、去重、实体字段↔追溯关系双向同步
│   │       ├── entityActions.ts # 实体 CRUD 操作（含 ID 自动生成）
│   │       └── migration.ts  # 跨软件数据迁移（ID 重映射 + 字段 + 追溯关系同步迁移）
│   ├── views/                 # 业务页面（按领域分目录）
│   │   ├── software/          # 软件列表
│   │   ├── tasks/             # 任务列表
│   │   ├── requirements/      # 需求列表 + 设计视图 + 测试视图
│   │   ├── modules/           # 概设模块
│   │   ├── units/             # 详设单元
│   │   ├── code/              # 代码单元
│   │   ├── unit-tests/        # 单元测试
│   │   ├── integration-tests/ # 集成测试
│   │   ├── config-tests/      # 配置项测试
│   │   ├── system-tests/      # 系统测试
│   │   ├── trace/             # 8 个追溯矩阵页面（均复用 TraceMatrix 组件）
│   │   ├── statistics/        # 统计面板
│   │   ├── export/            # Excel 导出
│   │   └── migration/         # 数据迁移
│   ├── components/
│   │   └── trace/
│   │       └── TraceMatrix.vue # 可复用追溯矩阵组件（勾选式双向追溯）
│   └── utils/
│       ├── exportSheets.ts    # Excel 导出逻辑（9 种导出定义、单元格高亮）
│       └── scopedIds.ts       # 范围内 ID 显示格式化（如 RQ-0001）
├── user_data/                 # 本地数据文件
│   ├── rms-data.json          # 业务数据
│   └── runtime-debug.json     # 运行时调试日志
└── 配置文件
    ├── package.json           # 依赖与脚本
    ├── vite.config.ts         # Vite + Electron 插件 + 路径别名
    ├── tsconfig.json          # TypeScript 配置（strict、路径映射 @/）
    ├── tsconfig.node.json     # Node 端 TS 配置
    └── electron-builder.json5 # Electron 打包配置
```

## 文档

- 架构说明见 [docs/architecture.md](./docs/architecture.md)
