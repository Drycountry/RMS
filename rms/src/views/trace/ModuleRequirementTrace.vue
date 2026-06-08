<template>
  <TraceMatrix
    title="【双向追溯表】需求-概设模块"
    :enabled="Boolean(currentSoftwareId)"
    empty-message="请先选择软件"
    source-label="模块ID"
    target-label="模块名称"
    source-count-label="个概设模块"
    :source-items="modules"
    :target-items="requirements"
    :traces="traces"
    source-id-key="moduleId"
    source-name-key="moduleName"
    source-missing-text="未追溯需求"
    target-missing-text="未追溯概设模块"
    target-id-prefix="RQ-"
    target-count-label="个模块"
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
const modules = computed(() =>
  data.value.modules
    .filter(item => item.softwareId === data.value.currentSoftwareId)
    .map(item => ({ id: item.id, name: item.name }))
)
const requirements = computed(() =>
  data.value.requirements
    .filter(item => item.softwareId === data.value.currentSoftwareId)
    .map(item => ({ id: item.id, name: item.name }))
)
const traces = computed(() => data.value.traces.moduleRequirement)

function toggleTrace(moduleId: string, requirementId: string) {
  const hasTrace = traces.value.some(trace => trace.sourceId === moduleId && trace.targetId === requirementId)
  if (hasTrace) {
    store.removeTrace('moduleRequirement', moduleId, requirementId)
  } else {
    store.addTrace('moduleRequirement', moduleId, requirementId)
  }
  store.syncModuleFromTraces(moduleId)
}
</script>
