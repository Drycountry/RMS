# RMS

RMS 是一个基于 Electron 的单机桌面工具，用于维护软件研制过程中的需求追溯数据。

当前版本围绕以下对象提供录入、编辑、统计、导出和迁移能力：

- 软件
- 软件任务
- 软件需求
- 概设模块
- 详设单元
- 代码单元
- 单元测试、集成测试、配置项测试、系统测试
- 上述对象之间的追溯关系

## 技术栈

- Vue 3
- TypeScript
- Pinia
- Element Plus
- Vite
- Electron
- Vitest

## 本地运行

安装依赖：

```bash
npm install
```

启动前端开发服务器：

```bash
npm run dev
```

运行测试：

```bash
npm test
```

构建桌面应用：

```bash
npm run build
```

## 数据存储

应用数据保存在本地文件：

`user_data/rms-data.json`

Electron 主进程通过 IPC 暴露加载和保存能力，渲染进程在应用启动时读取数据，在关闭窗口前保存数据。

## 主要功能

- 维护任务、需求、设计、代码和测试数据
- 使用追溯矩阵建立和检查双向追溯关系
- 统计任务状态、优先级和初始/变更需求数量
- 导出 Excel 追溯报表
- 在不同软件项目之间迁移数据，并保留关联关系

## 目录说明

- `electron/`：Electron 主进程与 preload
- `src/`：Vue 前端代码
- `src/stores/app.ts`：核心业务状态和追溯规则
- `src/views/`：业务页面和追溯矩阵页面
- `user_data/`：本地数据文件
- `dist*`、`release*`：构建产物

## 文档

- 架构说明见 [docs/architecture.md](./docs/architecture.md)
