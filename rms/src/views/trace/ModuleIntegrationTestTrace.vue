<template>
  <TraceMatrix
    title="【双向追溯表】概设模块-集成测试用例"
    :enabled="Boolean(currentSoftwareId)"
    empty-message="请先选择软件"
    source-label="模块ID"
    target-label="模块名称"
    source-count-label="个概设模块"
    :source-items="modules"
    :target-items="integrationTests"
    :traces="traces"
    source-id-key="moduleId"
    source-name-key="moduleName"
    source-missing-text="未追溯概设模块"
    target-missing-text="未追溯集成测试用例"
    target-id-prefix="TIU-"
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
const integrationTests = computed(() =>
  data.value.integrationTests
    .filter(item => item.softwareId === data.value.currentSoftwareId)
    .map(item => ({ id: item.id, name: item.name }))
)
const traces = computed(() => data.value.traces.moduleIntegrationTest)

function toggleTrace(moduleId: string, testId: string) {
  const hasTrace = traces.value.some(trace => trace.sourceId === moduleId && trace.targetId === testId)
  if (hasTrace) {
    store.removeTrace('moduleIntegrationTest', moduleId, testId)
  } else {
    store.addTrace('moduleIntegrationTest', moduleId, testId)
  }
  store.syncIntegrationTestFromTraces(testId)
}
</script>
