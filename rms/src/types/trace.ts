import type * as XLSX from 'xlsx'
import type { TraceRelations } from '@/types'

export type TraceSummaryItem = {
  label: string
  count: number
  successType?: boolean
}

export type TraceRow = Record<string, string>

export interface TraceMatrixConfig<
  TRow extends { id: string; name: string },
  TColumn extends { id: string; name: string }
> {
  title: string
  emptySourceLabel: string
  sourceLabel: string
  targetLabel: string
  sourceCountLabel: string
  traceType: keyof TraceRelations
  sourceItems: TRow[]
  targetItems: TColumn[]
  sourceIdKey: string
  sourceNameKey: string
  sourceMissingText: string
  targetMissingText: string
}

export interface ExportSheetDefinition {
  label: string
  sheetName: string
  buildRows: () => string[][]
  decorateWorksheet?: (worksheet: XLSX.WorkSheet) => void
}
