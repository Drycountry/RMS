<template>
  <TraceMatrix
    title="【双向追溯表】代码单元-单测用例"
    :enabled="Boolean(currentSoftwareId)"
    empty-message="请先选择软件"
    source-label="代码单元ID"
    target-label="代码单元名称"
    source-count-label="个单测用例"
    :source-items="codeUnits"
    :target-items="unitTests"
    :traces="traces"
    source-id-key="codeUnitId"
    source-name-key="codeUnitName"
    source-missing-text="未追溯代码单元"
    target-missing-text="未追溯单测用例"
    target-id-prefix="TU-"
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
const unitTests = computed(() =>
  data.value.unitTests
    .filter(item => item.softwareId === data.value.currentSoftwareId)
    .map(item => ({ id: item.id, name: item.name }))
)
const traces = computed(() => data.value.traces.codeUnitTest)

function toggleTrace(codeUnitId: string, testId: string) {
  const hasTrace = traces.value.some(trace => trace.sourceId === codeUnitId && trace.targetId === testId)
  if (hasTrace) {
    store.removeTrace('codeUnitTest', codeUnitId, testId)
  } else {
    store.addTrace('codeUnitTest', codeUnitId, testId)
  }
  store.syncUnitTestFromTraces(testId)
}
</script>
