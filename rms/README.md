# RMS — 软件需求追溯管理工具

RMS 是一个基于 Electron 的单机桌面工具，用于维护软件研制过程中的需求追溯数据。主题色为绿色，窗口无边框带自定义最小化/最大化/关闭按钮。

当前版本围绕以下对象提供录入、编辑、统计、导出和迁移能力：

- **软件**（Software）— 顶层隔离单元，含负责人字段
- **软件任务**（SoftwareTask）— 来源、需求类型、优先级、实现状态、变更情况
- **软件需求**（SoftwareRequirement）— 可关联多个任务
- **概设模块**（DesignModule）— 可关联多个需求
- **详设单元**（DesignUnit）— 可关联多个概设模块
- **代码单元**（CodeUnit）— ID 可编辑
- **测试**：单元测试、集成测试（可关联多个模块）、配置项测试、系统测试
- **追溯关系**：9 类双向追溯，多对多——需求↔任务、模块↔需求、单元↔模块、集成测试↔模块；一对一——单元↔需求、代码↔单元、代码↔单元测试、需求↔配置项测试、任务↔系统测试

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
| 图标 | favicon.ico（标题栏 + 任务栏 + 浏览器标签页） |
| 主题 | Material Design 3 绿色调 |

## 本地运行

```bash
npm install        # 安装依赖
npm run dev        # 启动 Vite 开发服务器
npm test           # 运行测试
npm run test:watch # 持续监听
npm run build      # vue-tsc 类型检查 → vite build → electron-builder 打包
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
| **实体 CRUD** | 表格展示 + 弹窗新增/编辑，所有对话框关闭按钮（×）已移除，名称列显示关联计数标签 |
| **追溯矩阵** | 复用 `TraceMatrix` 组件，矩阵勾选，行列均显示关联计数，未追溯行列红色高亮 |
| **统计面板** | 实现状态、优先级（含零值列）、需求变更统计 |
| **Excel 导出** | 9 种导出选项，追溯矩阵二维呈现，未关联列自动高亮 |
| **数据迁移** | 跨软件复制实体，ID 重映射，数组字段逐项 remap 恢复关联 |
| **窗口控制** | 右上角最小化/最大化/关闭按钮，关闭弹确认框并保存数据后退出 |
| **关联格式** | 所有关联列统一「ID 名称」格式，关联 ID 按升序排列 |

## 路由结构（24 条懒加载路由）

| 路由路径 | 页面 | 说明 |
|----------|------|------|
| `/software` | SoftwareList | 软件列表（含负责人列） |
| `/tasks` | TaskList | 任务管理（表宽与工具栏对齐） |
| `/requirements` | RequirementList | 需求管理（多选任务，未关联红色标注） |
| `/design` | DesignView | 概设模块 & 详设单元（多选关联） |
| `/modules` | ModulesView | 概设模块 |
| `/units` | UnitsView | 详设单元 |
| `/code` | CodeView | 代码单元（ID 可编辑，模块级联过滤单元） |
| `/unit-tests` | UnitTestsView | 单元测试 |
| `/integration-tests` | IntegrationTestsView | 集成测试 |
| `/config-tests` | ConfigTestsView | 配置项测试 |
| `/system-tests` | SystemTestsView | 系统测试 |
| `/tests` | TestsView | 测试总览 |
| `/statistics` | StatisticsView | 统计面板 |
| `/trace/requirement-task` | RequirementTaskTrace | 需求↔任务 |
| `/trace/module-requirement` | ModuleRequirementTrace | 模块↔需求 |
| `/trace/unit-module` | UnitModuleTrace | 单元↔模块 |
| `/trace/code-unit` | CodeUnitTrace | 代码↔单元 |
| `/trace/code-unit-test` | CodeUnitTestTrace | 代码↔单元测试 |
| `/trace/module-integration-test` | ModuleIntegrationTestTrace | 模块↔集成测试 |
| `/trace/requirement-config-test` | RequirementConfigTestTrace | 需求↔配置项测试 |
| `/trace/task-system-test` | TaskSystemTestTrace | 任务↔系统测试 |
| `/export` | ExportView | Excel 导出 |
| `/migration` | MigrationView | 数据迁移 |

## 目录说明

```
rms/
├── electron/                  # Electron 主进程与 preload
│   ├── main.ts                # 窗口创建、IPC（含 window-minimize/maximize/close）、nativeImage 图标
│   ├── preload.ts             # contextBridge 暴露 ipcRenderer + windowControls API
│   └── electron-env.d.ts
├── public/                    # 静态资源
│   ├── favicon.ico            # 标题栏 + 任务栏 + 浏览器标签页图标
│   └── rms-icon.svg
├── src/
│   ├── main.ts                # Vue 入口：Pinia/ElementPlus/Router/数据加载与保存
│   ├── App.vue                # 根组件：favicon + 标题 + 窗口控制按钮 + 侧边导航菜单
│   ├── style.css              # 全局样式（MD3 绿色主题、表单标签居中、name-cell）
│   ├── router/index.ts        # Hash 路由配置（24 条，懒加载）
│   ├── types/
│   │   ├── index.ts           # 实体接口（含 taskIds[]/requirementIds[]/moduleIds[]/owner）
│   │   └── trace.ts           # 追溯矩阵和导出类型
│   ├── stores/app/
│   │   ├── shared.ts          # 默认种子数据、cloneDefaultData、getItemsByPrefix
│   │   ├── traceHelpers.ts    # 追溯关系增删查辅助函数
│   │   ├── traceSync.ts       # 归一化/去重 + 双向同步（数组版）
│   │   ├── entityActions.ts   # 实体 CRUD（含数组字段同步）
│   │   └── migration.ts       # 跨软件迁移（数组字段逐项 remapId 再 filter）
│   ├── views/                 # 业务页面（14 个目录）
│   ├── components/trace/
│   │   └── TraceMatrix.vue    # 可复用矩阵（targetCountLabel/targetIdPrefix/红标未追溯）
│   └── utils/
│       ├── exportSheets.ts    # Excel 导出逻辑
│       └── scopedIds.ts       # ID 格式化
├── user_data/                 # 本地数据文件
├── .gitignore                 # 已排除 node_modules/dist/release 等
└── 配置文件 (package.json, vite.config.ts, tsconfig.json, electron-builder.json5)
```

## 文档

- 架构说明见 [docs/architecture.md](./docs/architecture.md)
- 创新大赛汇报材料见 [docs/presentation.md](./docs/presentation.md)
