<template>
  <TraceMatrix
    title="【双向追溯表】需求-任务"
    :enabled="Boolean(currentSoftwareId)"
    empty-message="请先选择软件"
    source-label="需求ID"
    target-label="需求名称"
    source-count-label="个任务"
    :source-items="requirements"
    :target-items="tasks"
    :traces="traces"
    source-id-key="requirementId"
    source-name-key="requirementName"
    source-missing-text="未追溯需求"
    target-missing-text="未追溯任务"
    target-id-prefix="RW-"
    target-count-label="个需求"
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
const requirements = computed(() =>
  data.value.requirements
    .filter(item => item.softwareId === data.value.currentSoftwareId)
    .map(item => ({ id: item.id, name: item.name }))
)
const tasks = computed(() =>
  data.value.tasks
    .filter(item => item.softwareId === data.value.currentSoftwareId)
    .map(item => ({ id: item.id, name: item.name }))
)
const traces = computed(() => data.value.traces.requirementTask)

function toggleTrace(requirementId: string, taskId: string) {
  const hasTrace = traces.value.some(trace => trace.sourceId === requirementId && trace.targetId === taskId)
  if (hasTrace) {
    store.removeTrace('requirementTask', requirementId, taskId)
  } else {
    store.addTrace('requirementTask', requirementId, taskId)
  }
  store.syncRequirementFromTraces(requirementId)
}
</script>
