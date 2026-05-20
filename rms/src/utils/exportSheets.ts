import * as XLSX from 'xlsx'
import type { AppData } from '@/types'
import type { ExportSheetDefinition } from '@/types/trace'
import { getScopedDisplayId } from '@/utils/scopedIds'

export const EXPORT_OPTIONS = [
  '软件任务列表',
  '需求-任务追溯',
  '模块-需求追溯',
  '单元-模块追溯',
  '代码-单元追溯',
  '代码-单元测试追溯',
  '概设模块-集成测试追溯',
  '需求-配置项测试追溯',
  '任务-系统测试追溯'
] as const

function buildTraceSheetRows(
  rowLabel: [string, string],
  rowItems: Array<{ id: string; name: string }>,
  columnItems: Array<{ id: string; name: string }>,
  traces: Array<{ sourceId: string; targetId: string }>,
  rowPrefix: string,
  columnPrefix: string,
  includeCount = true
) {
  const idHeader = [
    rowLabel[0],
    rowLabel[1],
    ...columnItems.map(item => getScopedDisplayId(columnItems, item.id, columnPrefix)),
    ...(includeCount ? ['关联数量'] : [])
  ]
  const nameHeader = [
    '',
    '',
    ...columnItems.map(item => item.name),
    ...(includeCount ? [''] : [])
  ]
  const rows = rowItems.map(item => ([
    getScopedDisplayId(rowItems, item.id, rowPrefix),
    item.name,
    ...columnItems.map(column => traces.some(trace => trace.sourceId === item.id && trace.targetId === column.id) ? '√' : ''),
    ...(includeCount ? [String(traces.filter(trace => trace.sourceId === item.id).length)] : [])
  ]))

  return [idHeader, nameHeader, ...rows]
}

function highlightUnlinkedTaskColumns(
  worksheet: XLSX.WorkSheet,
  tasks: Array<{ id: string }>,
  requirementTaskTraces: Array<{ sourceId: string; targetId: string }>
) {
  const rangeRef = worksheet['!ref']
  if (!rangeRef) {
    return
  }

  const unlinkedTaskIds = new Set(
    tasks
      .filter(task => !requirementTaskTraces.some(trace => trace.targetId === task.id))
      .map(task => task.id)
  )
  if (unlinkedTaskIds.size === 0) {
    return
  }

  const range = XLSX.utils.decode_range(rangeRef)
  const highlightStyle = {
    fill: {
      patternType: 'solid',
      fgColor: { rgb: 'FFF2CC' }
    },
    font: {
      bold: true,
      color: { rgb: '9C0006' }
    }
  }

  for (let columnIndex = 2; columnIndex <= range.e.c; columnIndex += 1) {
    const headerAddress = XLSX.utils.encode_cell({ r: 0, c: columnIndex })
    const headerCell = worksheet[headerAddress]
    if (!headerCell || !unlinkedTaskIds.has(String(headerCell.v ?? ''))) {
      continue
    }

    for (let rowIndex = 0; rowIndex <= range.e.r; rowIndex += 1) {
      const cellAddress = XLSX.utils.encode_cell({ r: rowIndex, c: columnIndex })
      const cell = worksheet[cellAddress] ?? { t: 's', v: '' }
      cell.s = highlightStyle
      worksheet[cellAddress] = cell
    }
  }
}

export function createExportSheetDefinitions(data: AppData, currentSoftwareId: string | null): ExportSheetDefinition[] {
  const tasks = data.tasks.filter(item => item.softwareId === currentSoftwareId)
  const requirements = data.requirements.filter(item => item.softwareId === currentSoftwareId)
  const modules = data.modules.filter(item => item.softwareId === currentSoftwareId)
  const units = data.units.filter(item => item.softwareId === currentSoftwareId)
  const codeUnits = data.codeUnits.filter(item => item.softwareId === currentSoftwareId)
  const unitTests = data.unitTests.filter(item => item.softwareId === currentSoftwareId)
  const integrationTests = data.integrationTests.filter(item => item.softwareId === currentSoftwareId)
  const configTests = data.configTests.filter(item => item.softwareId === currentSoftwareId)
  const systemTests = data.systemTests.filter(item => item.softwareId === currentSoftwareId)

  return [
    {
      label: '软件任务列表',
      sheetName: '软件任务列表',
      buildRows: () => [
        ['ID', '名称', '来源', '需求类型', '优先级', '实现状态', '创建日期', '最近变更日期', '是否初始需求', '变更情况', '修改次数'],
        ...tasks.map(task => [
          getScopedDisplayId(tasks, task.id, 'RW-'),
          task.name,
          task.source,
          task.requirementType,
          task.priority,
          task.status,
          task.createDate,
          task.lastChangeDate,
          task.isInitial ? '是' : '否',
          task.changeStatus,
          String(task.modifyCount)
        ])
      ]
    },
    {
      label: '需求-任务追溯',
      sheetName: '需求-任务追溯',
      buildRows: () => buildTraceSheetRows(['需求ID', '需求名称'], requirements, tasks, data.traces.requirementTask, 'RQ-', 'RW-', false),
      decorateWorksheet: worksheet => highlightUnlinkedTaskColumns(worksheet, tasks, data.traces.requirementTask)
    },
    {
      label: '模块-需求追溯',
      sheetName: '模块-需求追溯',
      buildRows: () => buildTraceSheetRows(['模块ID', '模块名称'], modules, requirements, data.traces.moduleRequirement, 'MOD-', 'RQ-')
    },
    {
      label: '单元-模块追溯',
      sheetName: '单元-模块追溯',
      buildRows: () => buildTraceSheetRows(['单元ID', '单元名称'], units, modules, data.traces.unitModule, 'XU-', 'MOD-')
    },
    {
      label: '代码-单元追溯',
      sheetName: '代码-单元追溯',
      buildRows: () => buildTraceSheetRows(['代码单元ID', '代码单元名称'], codeUnits, units, data.traces.codeUnit, 'CU-', 'XU-')
    },
    {
      label: '代码-单元测试追溯',
      sheetName: '代码-单元测试追溯',
      buildRows: () => buildTraceSheetRows(['代码单元ID', '代码单元名称'], codeUnits, unitTests, data.traces.codeUnitTest, 'CU-', 'TU-')
    },
    {
      label: '概设模块-集成测试追溯',
      sheetName: '概设模块-集成测试追溯',
      buildRows: () => buildTraceSheetRows(['模块ID', '模块名称'], modules, integrationTests, data.traces.moduleIntegrationTest, 'MOD-', 'TIU-')
    },
    {
      label: '需求-配置项测试追溯',
      sheetName: '需求-配置项测试追溯',
      buildRows: () => buildTraceSheetRows(['需求ID', '需求名称'], requirements, configTests, data.traces.requirementConfigTest, 'RQ-', 'CTU-')
    },
    {
      label: '任务-系统测试追溯',
      sheetName: '任务-系统测试追溯',
      buildRows: () => buildTraceSheetRows(['任务ID', '任务名称'], tasks, systemTests, data.traces.taskSystemTest, 'RW-', 'STU-')
    }
  ]
}

export function exportSheets(
  currentSoftwareName: string | undefined,
  selectedLabels: string[],
  definitions: ExportSheetDefinition[]
) {
  const workbook = XLSX.utils.book_new()

  for (const definition of definitions) {
    if (!selectedLabels.includes(definition.label)) {
      continue
    }
    const worksheet = XLSX.utils.aoa_to_sheet(definition.buildRows())
    definition.decorateWorksheet?.(worksheet)
    XLSX.utils.book_append_sheet(workbook, worksheet, definition.sheetName)
  }

  XLSX.writeFile(workbook, `${currentSoftwareName || '导出数据'}_追溯数据.xlsx`)
}
