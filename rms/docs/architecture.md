# 架构说明

## 项目定位

RMS（软件需求追溯管理工具）是一个本地桌面应用，面向软件研制过程的数据管理与追溯。系统不依赖后端服务，所有数据保存在本地 JSON 文件中。主题为 Material Design 3 绿色调，窗口无边框带自定义最小化/最大化/关闭按钮。

## 运行结构

```
┌─────────────────────────────────────────────────┐
│  Electron Main Process (electron/main.ts)        │
│  - 创建 BrowserWindow（无边框、最大化）            │
│  - IPC: load-data / save-data / debug-log        │
│  - IPC: window-minimize/maximize/close           │
│  - 图标: nativeImage.createFromPath(favicon.ico)  │
└────────────┬────────────────────────────────────┘
             │ IPC (contextBridge)
┌────────────▼────────────────────────────────────┐
│  Preload (electron/preload.ts)                   │
│  - ipcRenderer (invoke/on/off/send)              │
│  - windowControls (minimize/maximize/close/...)  │
└────────────┬────────────────────────────────────┘
             │
┌────────────▼────────────────────────────────────┐
│  Vue Renderer Process (src/main.ts → App.vue)    │
│  - 标题栏: favicon.ico + 标题 + 窗口控制按钮       │
│  - Pinia Store + Vue Router (Hash, 24 条懒加载)  │
│  - Element Plus UI（绿色主题）                    │
└─────────────────────────────────────────────────┘
```

核心文件：

- `electron/main.ts`：窗口创建、IPC 注册（数据 + 窗口控制）、nativeImage 图标
- `electron/preload.ts`：contextBridge 暴露 ipcRenderer + windowControls API
- `src/main.ts`：Vue 入口，初始化 Pinia / ElementPlus / Router，数据加载与保存
- `src/stores/app.ts`：Pinia store 入口，组合 4 个子模块
- `src/components/trace/TraceMatrix.vue`：可复用追溯矩阵组件
- `src/style.css`：全局样式，MD3 绿色 CSS 变量，表单标签居中，name-cell

## 数据模型

### 实体一览

| 实体 | ID 前缀 | 关键关联字段 | 基数 |
|------|---------|-------------|------|
| 软件 `Software` | `SW-` | `owner`（负责人） | — |
| 软件任务 `SoftwareTask` | `RW-` | 含来源/优先级/状态/变更 | — |
| 软件需求 `SoftwareRequirement` | `RQ-` | `taskIds[]`、`moduleId` | 多对多（任务） |
| 概设模块 `DesignModule` | `MOD-` | `requirementIds[]` | 多对多（需求） |
| 详设单元 `DesignUnit` | `XU-` | `moduleIds[]`、`requirementId` | 多对多（模块） |
| 代码单元 `CodeUnit` | `CU-` | `designUnitId`、`internalId` | 一对一 |
| 单元测试 `UnitTest` | `TU-` | `codeUnitId` | 一对一 |
| 集成测试 `IntegrationTest` | `TIU-` | `moduleIds[]` | 多对多 |
| 配置项测试 `ConfigTest` | `CTU-` | `requirementId` | 一对一 |
| 系统测试 `SystemTest` | `STU-` | `taskId` | 一对一 |

## 追溯关系

### 9 类追溯

| 追溯类型 | source → target | 基数 |
|----------|-----------------|------|
| `requirementTask` | 需求 → 任务 | 多对多 |
| `moduleRequirement` | 模块 → 需求 | 多对多 |
| `unitModule` | 单元 → 模块 | 多对多 |
| `unitRequirement` | 单元 → 需求 | 一对一 |
| `codeUnit` | 代码 → 单元 | 一对一 |
| `codeUnitTest` | 代码 → 单元测试 | 一对一 |
| `moduleIntegrationTest` | 模块 → 集成测试 | 多对多 |
| `requirementConfigTest` | 需求 → 配置项测试 | 一对一 |
| `taskSystemTest` | 任务 → 系统测试 | 一对一 |

### 同步机制

数组字段使用「移除不在列表中的 + 添加新的」算法（`syncRequirementTaskTraces` / `syncModuleRequirementTraces` / `syncUnitModuleTraces` / `syncModuleIntegrationTestTraces`）。`normalizeDataRelations()` 加载后对每类实体执行 fromTraces 回写，通过替换数组元素引用保证 Vue 响应式。

## 状态管理架构

```
src/stores/app/
├── shared.ts        # 默认数据、cloneDefaultData、getItemsByPrefix
├── traceHelpers.ts  # 追溯关系增删查
├── traceSync.ts     # 归一化/去重 + 双向同步（数组版，替换引用保响应式）
├── entityActions.ts # CRUD + ID 生成 + 数组字段同步
└── migration.ts     # 跨软件迁移（数组字段逐项 remapId 再 filter）
```

## 页面组织

### 路由（24 条懒加载）

数据录入 11 条 + 追溯矩阵 8 条 + 统计 1 条 + 导出/迁移 2 条 + 测试总览 1 条 + 设计（双 tab）1 条。

### 通用模式

- 名称列显示 `<el-tag>N个X</el-tag>` 计数标签
- 关联列统一「ID 名称」格式，关联 ID 升序排列
- 对话框关闭按钮已移除（`:show-close="false"`）
- 表单标签通过 `.el-form-item { align-items: center }` 垂直居中
- 多选关系使用 `multiple collapse-tags`，对话框宽度 `620px`

### TraceMatrix 组件

增强项：
- `targetIdPrefix` + `targetCountLabel`：列头显示 scoped ID tooltip + 关联计数
- 未追溯源行红色文字，未追溯目标列红色列头
- 格式 `formatTargetId()` 按前缀 + 索引补零

## 窗口控制

`windowControls` API 由 preload 暴露。标题栏 `-webkit-app-region: drag` 支持拖拽，按钮区域 `no-drag`。关闭按钮弹出确认框并保存数据后退出。

## 主题

全局 CSS 变量为绿色 MD3 调色板（`--md-primary: #2e6b2f`），Element Plus 通过 `--el-color-primary` 联动。表面色为绿灰调，其中 `scrollbar-gutter` 已移除以避免表格与工具栏宽度不一致。

## 已知约束

- 无服务端，无多用户协作
- 数据一致性依赖前端 store 逻辑
- 浏览器模式不持久化
- 迁移缺乏事务保护
- `dist/`、`release/`、`dist-release2/` 已加入 `.gitignore`

## 后续建议

- 补充 traceSync 和 migration 单元测试
- 明确字段/Trace 单一事实来源
- 导出和迁移端到端验证
- 进一步拆分 entityActions
