# 架构说明

## 项目定位

RMS 是一个本地桌面追溯管理工具，面向软件项目过程数据管理。系统不依赖后端服务，所有数据都保存在本地 JSON 文件中。

## 运行结构

系统由两部分组成：

- Electron 主进程：创建窗口、处理本地文件读写 IPC
- Vue 渲染进程：渲染界面、维护业务状态、执行追溯规则

核心文件：

- `electron/main.ts`：窗口创建、数据文件读写
- `electron/preload.ts`：向渲染进程暴露 `ipcRenderer`
- `src/main.ts`：启动 Vue、加载和保存数据
- `src/stores/app.ts`：核心业务 store

## 数据模型

主要实体：

- `Software`
- `SoftwareTask`
- `SoftwareRequirement`
- `DesignModule`
- `DesignUnit`
- `CodeUnit`
- `UnitTest`
- `IntegrationTest`
- `ConfigTest`
- `SystemTest`

所有实体都挂在一个 `AppData` 下，并按 `softwareId` 分区。

## 追溯关系

追溯关系统一表示为：

```ts
{
  sourceId: string
  targetId: string
}
```

当前包含 9 类追溯：

- `requirementTask`
- `moduleRequirement`
- `unitModule`
- `unitRequirement`
- `codeUnit`
- `codeUnitTest`
- `moduleIntegrationTest`
- `requirementConfigTest`
- `taskSystemTest`

这些关系既用于追溯矩阵页面，也用于对象字段回填，例如：

- `SoftwareRequirement.taskId`
- `DesignModule.requirementId`
- `DesignUnit.moduleId`
- `DesignUnit.requirementId`
- `CodeUnit.designUnitId`
- `UnitTest.codeUnitId`
- `IntegrationTest.moduleId`
- `ConfigTest.requirementId`
- `SystemTest.taskId`

## 状态管理策略

`src/stores/app.ts` 是当前业务核心，负责：

- 所有实体 CRUD
- 业务 ID 生成
- 追溯关系增删
- 字段和追溯关系之间的同步
- 本地数据加载后的归一化
- 软件间迁移时的 ID 重映射

当前实现是“集中式 store + 规则函数”的风格，优点是逻辑集中、便于快速迭代；缺点是文件较大，后续修改需要小心回归。

## 页面组织

界面分成四类：

- 数据录入页：任务、需求、模块、单元、代码、测试
- 追溯页：用矩阵勾选建立关系
- 统计页：任务状态和需求变化统计
- 工具页：Excel 导出、数据迁移

大多数页面遵循相同模式：

- 表格展示
- 弹窗新增/编辑
- 直接调用 Pinia store

## 数据迁移

数据迁移以“复制”方式进行：

- 从源软件提取所有实体
- 为目标软件生成新 ID
- 按映射恢复字段关联
- 按映射恢复追溯关系
- 源软件数据保持不变

这是当前最容易出错的业务点之一，因为它要求实体字段和 trace 数据同时保持一致。

## 已知约束

- 目前无服务端，无多用户协作能力
- 数据一致性主要依赖前端 store 逻辑
- 仓库中包含构建产物目录，阅读和提交时需要避免误改
- README 原先是模板文档，已替换为项目说明，但更多业务说明仍可继续补充

## 后续建议

- 将 `app.ts` 中的追溯同步逻辑拆成独立模块
- 为所有追溯类型补充更系统的单元测试
- 为导出和迁移增加端到端验证
- 明确“对象字段为准”还是“trace 为准”的单一事实来源策略
