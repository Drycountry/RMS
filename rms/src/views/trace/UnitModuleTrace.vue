<template>
  <TraceMatrix
    title="【双向追溯表】概设模块-详设单元"
    :enabled="Boolean(currentSoftwareId)"
    empty-message="请先选择软件"
    source-label="单元ID"
    target-label="单元名称"
    source-count-label="个详设单元"
    :source-items="units"
    :target-items="modules"
    :traces="traces"
    source-id-key="unitId"
    source-name-key="unitName"
    source-missing-text="未追溯概设模块"
    target-missing-text="未追溯详设单元"
    target-id-prefix="MOD-"
    target-count-label="个单元"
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
const units = computed(() =>
  data.value.units
    .filter(item => item.softwareId === data.value.currentSoftwareId)
    .map(item => ({ id: item.id, name: item.name }))
)
const modules = computed(() =>
  data.value.modules
    .filter(item => item.softwareId === data.value.currentSoftwareId)
    .map(item => ({ id: item.id, name: item.name }))
)
const traces = computed(() => data.value.traces.unitModule)

function toggleTrace(unitId: string, moduleId: string) {
  const hasTrace = traces.value.some(trace => trace.sourceId === unitId && trace.targetId === moduleId)
  if (hasTrace) {
    store.removeTrace('unitModule', unitId, moduleId)
  } else {
    store.addTrace('unitModule', unitId, moduleId)
  }
  store.syncUnitFromTraces(unitId)
}
</script>
