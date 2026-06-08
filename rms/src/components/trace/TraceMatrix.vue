<template>
  <div class="trace-view page-shell">
    <div class="workspace-toolbar">
      <div class="workspace-toolbar__title">
        <h2 class="workspace-toolbar__headline">{{ title }}</h2>
      </div>
    </div>

    <el-alert v-if="!enabled" :title="emptyMessage" type="warning" :closable="false" show-icon />

    <template v-else>
      <div class="stats-info">
        <el-tag :type="untracedSourceCount === 0 ? 'success' : 'danger'">
          {{ sourceMissingText }}: {{ untracedSourceCount }}
        </el-tag>
        <el-tag :type="untracedTargetCount === 0 ? 'success' : 'danger'">
          {{ targetMissingText }}: {{ untracedTargetCount }}
        </el-tag>
      </div>

      <div class="table-surface">
        <el-table
          :data="matrixRows"
          table-layout="auto"
          :fit="false"
          border
          style="width: max-content; min-width: 100%"
          :header-cell-class-name="getHeaderCellClassName"
          :row-class-name="getRowClassName"
        >
          <el-table-column :prop="sourceNameKey" :label="targetLabel">
            <template #default="scope">
              <div class="source-cell">
                <span class="source-name-label">{{ scope.row[sourceNameKey] }}</span>
                <el-tag size="small" type="info" class="source-count-tag">
                  {{ getTargetCount(scope.row[sourceIdKey]) }}{{ sourceCountLabel }}
                </el-tag>
              </div>
            </template>
          </el-table-column>
          <el-table-column v-for="(target, tIndex) in targetItems" :key="target.id" align="center">
            <template #header>
              <div class="target-header-cell">
                <el-tooltip :content="formatTargetId(tIndex)" placement="top">
                  <span class="target-header-label">{{ target.name }}</span>
                </el-tooltip>
                <el-tag v-if="targetCountLabel" size="small" type="info" class="target-count-tag">
                  {{ getSourceCount(target.id) }}{{ targetCountLabel }}
                </el-tag>
              </div>
            </template>
            <template #default="scope">
              <el-checkbox
                :model-value="isTraced(scope.row[sourceIdKey], target.id)"
                @change="toggle(scope.row[sourceIdKey], target.id)"
              />
            </template>
          </el-table-column>
        </el-table>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
  import { computed } from "vue";

  type MatrixItem = { id: string; name: string };
  type TraceRelation = { sourceId: string; targetId: string };

  const props = defineProps<{
    title: string;
    enabled: boolean;
    emptyMessage: string;
    sourceLabel: string;
    targetLabel: string;
    sourceCountLabel: string;
    sourceItems: MatrixItem[];
    targetItems: MatrixItem[];
    traces: TraceRelation[];
    sourceIdKey: string;
    sourceNameKey: string;
    sourceMissingText: string;
    targetMissingText: string;
    targetIdPrefix?: string;
    targetCountLabel?: string;
  }>();

  const emit = defineEmits<{
    toggle: [sourceId: string, targetId: string];
  }>();

  const matrixRows = computed(() => {
    return props.sourceItems.map((item) => ({
      [props.sourceIdKey]: item.id,
      [props.sourceNameKey]: item.name,
    }));
  });

  const untracedSourceCount = computed(() => {
    return props.sourceItems.filter((item) => {
      return !props.traces.some((trace) => trace.sourceId === item.id);
    }).length;
  });

  const untracedTargetCount = computed(() => {
    return props.targetItems.filter((item) => {
      return !props.traces.some((trace) => trace.targetId === item.id);
    }).length;
  });

  function isTraced(sourceId: string, targetId: string): boolean {
    return props.traces.some((trace) => trace.sourceId === sourceId && trace.targetId === targetId);
  }

  function toggle(sourceId: string, targetId: string) {
    emit("toggle", sourceId, targetId);
  }

  function getTargetCount(sourceId: string): number {
    return props.traces.filter((trace) => trace.sourceId === sourceId).length;
  }

  function formatTargetId(index: number): string {
    if (!props.targetIdPrefix) return props.targetItems[index]?.id ?? "";
    return `${props.targetIdPrefix}${String(index).padStart(4, "0")}`;
  }

  function getSourceCount(targetId: string): number {
    return props.traces.filter((trace) => trace.targetId === targetId).length;
  }

  function getHeaderCellClassName({ columnIndex }: { columnIndex: number }) {
    if (columnIndex < 1 || columnIndex > props.targetItems.length) return "";
    const targetIndex = columnIndex - 1;
    const targetId = props.targetItems[targetIndex]?.id;
    if (!targetId) return "";
    return props.traces.some((trace) => trace.targetId === targetId) ? "" : "untraced-target-header";
  }

  function getRowClassName({ row }: { row: Record<string, string> }) {
    const sourceId = row[props.sourceIdKey];
    if (!sourceId) return "";
    return props.traces.some((trace) => trace.sourceId === sourceId) ? "" : "untraced-source-row";
  }
</script>

<style scoped>
  .stats-info {
    display: flex;
    gap: 12px;
    flex-wrap: wrap;
    align-items: center;
  }

  .source-cell {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }

  .source-name-label {
    display: inline-block;
    white-space: nowrap;
  }

  .source-count-tag {
    flex-shrink: 0;
  }

  .target-header-cell {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2px;
  }

  .target-header-label {
    display: inline-block;
    white-space: nowrap;
    cursor: help;
  }

  .target-count-tag {
    flex-shrink: 0;
  }

  :deep(.untraced-target-header) {
    color: red !important;
  }

  :deep(.untraced-source-row .source-name-label) {
    color: red;
  }
</style>

