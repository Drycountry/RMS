<template>
  <div class="trace-view">
    <div class="page-header">
      <h2>{{ title }}</h2>
    </div>

    <el-alert
      v-if="!enabled"
      :title="emptyMessage"
      type="warning"
      :closable="false"
      show-icon
    />

    <template v-else>
      <div class="stats-info">
        <el-tag :type="untracedSourceCount === 0 ? 'success' : 'danger'">
          {{ sourceMissingText }}: {{ untracedSourceCount }}
        </el-tag>
        <el-tag :type="untracedTargetCount === 0 ? 'success' : 'danger'">
          {{ targetMissingText }}: {{ untracedTargetCount }}
        </el-tag>
      </div>

      <el-table
        :data="matrixRows"
        border
        style="width: 100%; margin-top: 20px; overflow-x: auto;"
        :cell-class-name="getCellClassName"
        :header-cell-class-name="getHeaderCellClassName"
      >
        <el-table-column :prop="sourceNameKey" :label="targetLabel" :width="sourceColumnWidth" fixed>
          <template #default="scope">
            <div class="source-cell">
              <span class="source-name-label">{{ scope.row[sourceNameKey] }}</span>
              <el-tag size="small" type="info" class="source-count-tag">
                {{ getTargetCount(scope.row[sourceIdKey]) }}{{ sourceCountLabel }}
              </el-tag>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          v-for="(target, index) in targetItems"
          :key="target.id"
          :width="targetColumnWidths[index]"
          align="center"
        >
          <template #header>
            <el-tooltip :content="target.id" placement="top">
              <span class="target-header-label">{{ target.name }}</span>
            </el-tooltip>
          </template>
          <template #default="scope">
            <el-checkbox
              :model-value="isTraced(scope.row[sourceIdKey], target.id)"
              @change="toggle(scope.row[sourceIdKey], target.id)"
            />
          </template>
        </el-table-column>
        <el-table-column v-if="showCountColumn" :label="`关联${sourceCountLabel}`" width="120" fixed="right">
          <template #default="scope">
            <el-tag size="small">{{ getTargetCount(scope.row[sourceIdKey]) }}</el-tag>
          </template>
        </el-table-column>
      </el-table>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

type MatrixItem = { id: string; name: string }
type TraceRelation = { sourceId: string; targetId: string }

const props = defineProps<{
  title: string
  enabled: boolean
  emptyMessage: string
  sourceLabel: string
  targetLabel: string
  sourceCountLabel: string
  sourceItems: MatrixItem[]
  targetItems: MatrixItem[]
  traces: TraceRelation[]
  sourceIdKey: string
  sourceNameKey: string
  sourceMissingText: string
  targetMissingText: string
  showCountColumn?: boolean
  highlightTraceCells?: boolean
}>()

const emit = defineEmits<{
  toggle: [sourceId: string, targetId: string]
}>()

const showCountColumn = computed(() => props.showCountColumn ?? false)

const targetColumnWidths = computed(() => {
  return props.targetItems.map(item => Math.max(50, (item.id.length + item.name.length) * 12))
})

const sourceColumnWidth = computed(() => {
  const maxNameWidth = props.sourceItems.reduce((max, item) => {
    return Math.max(max, item.name.length * 14)
  }, 0)

  return Math.max(220, Math.min(520, maxNameWidth + 120))
})

const matrixRows = computed(() => {
  return props.sourceItems.map(item => ({
    [props.sourceIdKey]: item.id,
    [props.sourceNameKey]: item.name
  }))
})

const untracedSourceCount = computed(() => {
  return props.sourceItems.filter(item => {
    return !props.traces.some(trace => trace.sourceId === item.id)
  }).length
})

const untracedTargetCount = computed(() => {
  return props.targetItems.filter(item => {
    return !props.traces.some(trace => trace.targetId === item.id)
  }).length
})

function isTraced(sourceId: string, targetId: string): boolean {
  return props.traces.some(trace => trace.sourceId === sourceId && trace.targetId === targetId)
}

function toggle(sourceId: string, targetId: string) {
  emit('toggle', sourceId, targetId)
}

function getTargetCount(sourceId: string): number {
  return props.traces.filter(trace => trace.sourceId === sourceId).length
}

function getCellClassName({ row, columnIndex }: { row: Record<string, string>; columnIndex: number }) {
  if (props.highlightTraceCells !== true) return ''
  if (columnIndex < 1 || columnIndex > props.targetItems.length) return ''
  const targetIndex = columnIndex - 1
  if (targetIndex >= props.targetItems.length) return ''
  const targetId = props.targetItems[targetIndex]?.id
  if (!targetId) return ''
  const sourceId = row[props.sourceIdKey]
  if (!isTraced(sourceId, targetId)) {
    return 'untraced-cell'
  }
  return ''
}

function getHeaderCellClassName({ columnIndex }: { columnIndex: number }) {
  if (columnIndex < 1 || columnIndex > props.targetItems.length) return ''
  const targetIndex = columnIndex - 1
  const targetId = props.targetItems[targetIndex]?.id
  if (!targetId) return ''
  return props.traces.some(trace => trace.targetId === targetId) ? '' : 'untraced-target-header'
}
</script>

<style scoped>
.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.page-header h2 {
  margin: 0;
}

.stats-info {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.source-cell {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.source-name-label {
  display: inline-block;
  flex: 1;
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.source-count-tag {
  flex-shrink: 0;
}

.target-header-label {
  display: inline-block;
  max-width: 100%;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  cursor: help;
}

:deep(.untraced-target-header) {
  background-color: #f9dedc !important;
  color: #8c1d18;
  font-weight: 700;
}
</style>
