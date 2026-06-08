<template>
  <TraceMatrix
    title="【双向追溯表】详设单元-代码单元"
    :enabled="Boolean(currentSoftwareId)"
    empty-message="请先选择软件"
    source-label="代码单元ID"
    target-label="代码单元名称"
    source-count-label="个详设单元"
    :source-items="codeUnits"
    :target-items="units"
    :traces="traces"
    source-id-key="codeUnitId"
    source-name-key="codeUnitName"
    source-missing-text="未追溯详设单元"
    target-missing-text="未追溯代码单元"
    target-id-prefix="XU-"
    target-count-label="个代码单元"
    @toggle="toggleTrace"
  />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useAppStore } from '@/stores/app'
import { storeToRefs } from 'pinia'
import TraceMatrix from '@/components/trace/TraceMatrix.vue'

const store = useAppStore()
const { data } = storeToRefs(store)

const currentSoftwareId = computed(() => data.value.currentSoftwareId)
const codeUnits = computed(() =>
  data.value.codeUnits
    .filter(item => item.softwareId === data.value.currentSoftwareId)
    .map(item => ({ id: item.id, name: item.name }))
)
const units = computed(() =>
  data.value.units
    .filter(item => item.softwareId === data.value.currentSoftwareId)
    .map(item => ({ id: item.id, name: item.name }))
)
const traces = computed(() => data.value.traces.codeUnit)

function toggleTrace(codeUnitId: string, unitId: string) {
  const hasTrace = traces.value.some(trace => trace.sourceId === codeUnitId && trace.targetId === unitId)
  if (hasTrace) {
    store.removeTrace('codeUnit', codeUnitId, unitId)
  } else {
    store.addTrace('codeUnit', codeUnitId, unitId)
  }
  store.syncCodeUnitFromTraces(codeUnitId)
}
</script>
