<template>
  <TraceMatrix
    title="【双向追溯表】任务-系统测试用例"
    :enabled="Boolean(currentSoftwareId)"
    empty-message="请先选择软件"
    source-label="任务ID"
    target-label="任务名称"
    source-count-label="个系统测试用例"
    :source-items="tasks"
    :target-items="systemTests"
    :traces="traces"
    source-id-key="taskId"
    source-name-key="taskName"
    source-missing-text="未追溯任务"
    target-missing-text="未追溯系统测试用例"
    target-id-prefix="STU-"
    target-count-label="个任务"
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
const tasks = computed(() =>
  data.value.tasks
    .filter(item => item.softwareId === data.value.currentSoftwareId)
    .map(item => ({ id: item.id, name: item.name }))
)
const systemTests = computed(() =>
  data.value.systemTests
    .filter(item => item.softwareId === data.value.currentSoftwareId)
    .map(item => ({ id: item.id, name: item.name }))
)
const traces = computed(() => data.value.traces.taskSystemTest)

function toggleTrace(taskId: string, testId: string) {
  const hasTrace = traces.value.some(trace => trace.sourceId === taskId && trace.targetId === testId)
  if (hasTrace) {
    store.removeTrace('taskSystemTest', taskId, testId)
  } else {
    store.addTrace('taskSystemTest', taskId, testId)
  }
  store.syncSystemTestFromTraces(testId)
}
</script>
