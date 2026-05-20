# 架构说明

## 项目定位

RMS（软件需求追溯管理工具）是一个本地桌面应用，面向软件研制过程的数据管理与追溯。系统不依赖后端服务，所有数据保存在本地 JSON 文件中，支持 Electron 桌面模式和浏览器开发模式两种运行方式。

## 运行结构

系统采用 Electron 主进程 + Vue 渲染进程的经典架构：

```
┌─────────────────────────────────────────────────┐
│  Electron Main Process (electron/main.ts)        │
│  - 创建 BrowserWindow（无边框、最大化）            │
│  - IPC: load-data / save-data / debug-log        │
│  - 文件读写: user_data/rms-data.json              │
│  - 调试日志: user_data/runtime-debug.json         │
└────────────┬────────────────────────────────────┘
             │ IPC (contextBridge)
┌────────────▼────────────────────────────────────┐
│  Preload (electron/preload.ts)                   │
│  - 安全暴露 ipcRenderer (invoke/on/off/send)     │
└────────────┬────────────────────────────────────┘
             │ window.ipcRenderer
┌────────────▼────────────────────────────────────┐
│  Vue Renderer Process (src/main.ts → App.vue)    │
│  - Pinia Store (全局状态)                         │
│  - Vue Router (Hash 路由, 24 条懒加载路由)         │
│  - Element Plus UI                                │
│  - 数据加载: IPC (Electron) / fetch (浏览器)       │
│  - 数据保存: beforeunload → IPC save-data         │
└─────────────────────────────────────────────────┘
```

**双模式数据加载**：

- **Electron 模式**：`src/main.ts` 通过 `ipcRenderer.invoke('load-data')` 获取主进程读取的 JSON 数据，并在 `beforeunload` 时通过 `ipcRenderer.invoke('save-data', ...)` 回写
- **浏览器模式**（`npm run dev`）：通过 `fetch` 直接读取 `user_data/rms-data.json`，此模式下不持久化保存

核心文件：

- `electron/main.ts`：窗口创建、IPC 注册（load-data / save-data / debug-log）
- `electron/preload.ts`：通过 contextBridge 向渲染进程安全暴露 `ipcRenderer`
- `src/main.ts`：Vue 应用入口，初始化 Pinia / ElementPlus / Router，处理数据加载与保存
- `src/stores/app.ts`：Pinia store 入口，组合 4 个子模块并暴露 computed 属性
- `src/components/trace/TraceMatrix.vue`：可复用的追溯矩阵组件

## 数据模型

所有数据聚合在 `AppData` 接口中（定义在 `src/types/index.ts`）：

```ts
interface AppData {
  softwareList: Software[]
  requirements: SoftwareRequirement[]
  modules: DesignModule[]
  units: DesignUnit[]
  codeUnits: CodeUnit[]
  unitTests: UnitTest[]
  integrationTests: IntegrationTest[]
  configTests: ConfigTest[]
  systemTests: SystemTest[]
  tasks: SoftwareTask[]
  traces: TraceRelations
  currentSoftwareId: string | null
}
```

### 实体一览

| 实体 | 接口 | ID 前缀 | 关键关联字段 |
|------|------|---------|-------------|
| 软件 | `Software` | `SW-` | — |
| 软件任务 | `SoftwareTask` | `RW-` | `softwareId`，含来源/优先级/状态/变更等属性 |
| 软件需求 | `SoftwareRequirement` | `RQ-` | `softwareId`, `taskId` |
| 概设模块 | `DesignModule` | `MOD-` | `softwareId`, `requirementId` |
| 详设单元 | `DesignUnit` | `XU-` | `softwareId`, `moduleId`, `requirementId` |
| 代码单元 | `CodeUnit` | `CU-` | `softwareId`, `designUnitId`, `internalId` |
| 单元测试 | `UnitTest` | `TU-` | `softwareId`, `codeUnitId` |
| 集成测试 | `IntegrationTest` | `TIU-` | `softwareId`, `moduleId` |
| 配置项测试 | `ConfigTest` | `CTU-` | `softwareId`, `requirementId` |
| 系统测试 | `SystemTest` | `STU-` | `softwareId`, `taskId` |

所有实体按 `softwareId` 分区，通过 `currentSoftwareId` 切换当前工作软件。

## 追溯关系

追溯关系统一表示为 `{ sourceId: string, targetId: string }`，存储在 `AppData.traces` 下。

### 9 类追溯关系

| 追溯类型 | source → target | 对应字段同步 |
|----------|-----------------|-------------|
| `requirementTask` | 需求 → 任务 | `SoftwareRequirement.taskId` |
| `moduleRequirement` | 模块 → 需求 | `DesignModule.requirementId` |
| `unitModule` | 单元 → 模块 | `DesignUnit.moduleId` |
| `unitRequirement` | 单元 → 需求 | `DesignUnit.requirementId` |
| `codeUnit` | 代码 → 单元 | `CodeUnit.designUnitId` |
| `codeUnitTest` | 代码 → 单元测试 | `UnitTest.codeUnitId` |
| `moduleIntegrationTest` | 模块 → 集成测试 | `IntegrationTest.moduleId` |
| `requirementConfigTest` | 需求 → 配置项测试 | `ConfigTest.requirementId` |
| `taskSystemTest` | 任务 → 系统测试 | `SystemTest.taskId` |

### 字段与追溯的双向同步

实体上的关联字段（如 `DesignModule.requirementId`）与 `traces` 中的追溯记录保持双向同步：

- **字段 → 追溯**：当用户编辑实体设置关联字段时，`traceSync` 模块自动创建/更新对应的 trace 记录
- **追溯 → 字段**：当用户在追溯矩阵中勾选/取消勾选时，自动回填实体上的关联字段

数据加载后会执行 `normalizeDataRelations()`：对每类 trace 去重，并按合法 ID 集合过滤掉无效记录，确保 trace 数据与实体数据一致。

## 状态管理架构

Store 已拆分为 5 个独立模块，通过 `src/stores/app.ts` 组合：

```
src/stores/app/
├── shared.ts        # 默认种子数据、cloneDefaultData、getItemsByPrefix
├── traceHelpers.ts  # 追溯关系增删查纯函数
├── traceSync.ts     # 追溯方向归一化/去重 + 实体字段↔追溯关系双向同步
├── entityActions.ts # 实体 CRUD + ID 自动生成（按前缀取最大编号+1）
└── migration.ts     # 跨软件数据迁移（提取→重映射→插入→恢复关联）
```

### 模块职责

| 模块 | 关键导出 | 说明 |
|------|---------|------|
| `shared.ts` | `cloneDefaultData()`, `getItemsByPrefix()` | 提供默认数据骨架（含示例数据）和按 ID 前缀查找实体的工具函数 |
| `traceHelpers.ts` | `addTrace()`, `removeTrace()`, `removeTracesBySourceId()`, `getTracesByType()` | 纯操作函数，不涉及字段回填 |
| `traceSync.ts` | `normalizeDataRelations()`, `syncModuleRequirementTraceByRequirement()`, … | 数据加载后的清洗（去重+过滤），以及各类型字段↔trace 的双向同步逻辑 |
| `entityActions.ts` | `addTask()`, `updateTask()`, `deleteTask()`, `setData()`, … | 实体 CRUD，新增时自动生成 ID（按前缀取最大编号+1并补齐4位），删除时级联清理关联 trace |
| `migration.ts` | `migrateData(sourceId, targetId)` | 提取源软件所有实体→生成新 ID→重建字段关联→重建追溯→源数据不变 |

`app.ts` 使用 Pinia 的 Composition API 风格（`defineStore` + `setup` 函数），组合上述模块并暴露按 `currentSoftwareId` 过滤的 computed 属性（`currentRequirements`、`currentTasks` 等）。

各模块之间通过函数参数传递依赖（如 `entityActions` 接收 `data`, `traceSync`, `traceHelpers`），便于理解和测试。

## 页面组织

### 路由概览（24 条路由，全部懒加载）

| 类别 | 路由 | 页面组件 |
|------|------|---------|
| 数据录入 | `/software` | `SoftwareList.vue` |
| | `/tasks` | `TaskList.vue` |
| | `/requirements` | `RequirementList.vue` |
| | `/design` | `DesignView.vue` |
| | `/modules` | `ModulesView.vue` |
| | `/units` | `UnitsView.vue` |
| | `/code` | `CodeView.vue` |
| | `/unit-tests` | `UnitTestsView.vue` |
| | `/integration-tests` | `IntegrationTestsView.vue` |
| | `/config-tests` | `ConfigTestsView.vue` |
| | `/system-tests` | `SystemTestsView.vue` |
| 追溯矩阵 | `/trace/requirement-task` | `RequirementTaskTrace.vue` |
| | `/trace/module-requirement` | `ModuleRequirementTrace.vue` |
| | `/trace/unit-module` | `UnitModuleTrace.vue` |
| | `/trace/code-unit` | `CodeUnitTrace.vue` |
| | `/trace/code-unit-test` | `CodeUnitTestTrace.vue` |
| | `/trace/module-integration-test` | `ModuleIntegrationTestTrace.vue` |
| | `/trace/requirement-config-test` | `RequirementConfigTestTrace.vue` |
| | `/trace/task-system-test` | `TaskSystemTestTrace.vue` |
| 统计 | `/statistics` | `StatisticsView.vue` |
| 工具 | `/export` | `ExportView.vue` |
| | `/migration` | `MigrationView.vue` |

### 页面通用模式

大多数数据录入页遵循相同结构：

```
page-shell
├── workspace-toolbar (标题 + 新增按钮)
├── el-alert (未选软件时的警告提示)
├── el-table (数据表格，含 ID/名称/关联/操作列)
└── el-dialog (新增/编辑弹窗，含 el-form 表单)
```

### 可复用追溯矩阵组件（`TraceMatrix.vue`）

`src/components/trace/TraceMatrix.vue` 是核心可复用组件，通过 props 接收配置：

```ts
{
  title: string              // 页面标题
  enabled: boolean           // 是否可用（有数据时才启用）
  emptyMessage: string       // 无数据时的提示
  sourceLabel / targetLabel  // 行列标签
  sourceItems / targetItems  // 行/列实体列表
  sourceIdKey / sourceNameKey
  traces: TraceRelation[]    // 当前追溯关系
  sourceMissingText / targetMissingText  // 未关联统计标签
}
```

以矩阵勾选方式建立/解除追溯关系，实时显示每行的关联数量和未关联的行列统计。

## 数据迁移

数据迁移采用复制策略，源软件数据不受影响：

1. 从源软件提取所有实体（按 `softwareId` 过滤）
2. 提取源软件涉及的所有追溯关系（双方均在源软件内的）
3. 为目标软件中的每个实体生成新 ID，建立 `idMapping`
4. 通过 `remapId()` 重映射实体上的关联字段（`taskId`、`moduleId` 等）
5. 通过 `remapId()` 重映射追溯关系中的 `sourceId` / `targetId`
6. 将新实体和追溯关系插入目标软件

**风险点**：迁移要求实体字段和 trace 数据同时保持一致性，目前依赖迁移函数中按步骤顺序保证，缺乏事务性保护。

## 导出机制

`src/utils/exportSheets.ts` 定义了 9 种导出选项，每种为一个 `ExportSheetDefinition`：

```ts
{ label: string, sheetName: string, buildRows: () => string[][], decorateWorksheet? }
```

- 普通列表导出：直接取实体字段拼装行数据
- 追溯矩阵导出：使用 `buildTraceSheetRows()` 构建二维勾选矩阵（含 ID 行 + 名称行 + 数据行）
- 自动高亮：`highlightUnlinkedTaskColumns()` 对未关联的列设置黄色背景高亮

导出使用 `xlsx` 库（SheetJS）生成 `.xlsx` 文件。

## 已知约束

- 无服务端，无多用户协作能力
- 数据一致性完全依赖前端 store 逻辑，无后端校验
- 浏览器开发模式（`npm run dev`）下数据不会持久化保存
- 仓库中包含 `dist/`、`dist-release2/`、`release/` 等构建产物目录，需注意 `.gitignore` 配置
- Store 虽已模块化拆分，但各模块通过函数参数传递依赖，测试时需构造完整的 `Ref<AppData>`
- 迁移功能缺乏回滚/事务机制，中途失败可能导致目标软件数据不完整

## 后续建议

- 为 `traceSync` 和 `migration` 模块补充单元测试（当前仅有 `app.spec.ts`）
- 明确实体字段为准还是 trace 为准的单一事实来源策略（当前是双向同步，存在冲突可能性）
- 为导出和迁移增加端到端验证
- 考虑将 `entityActions.ts` 中的 CRUD 按实体类型进一步拆分
- 添加 `.gitignore` 规则排除构建产物目录（`dist/`、`release/`、`dist-release2/`）
