import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { AppData } from '@/types'
import { cloneDefaultData } from './app/shared'
import { createTraceHelpers } from './app/traceHelpers'
import { createTraceSync } from './app/traceSync'
import { createEntityActions } from './app/entityActions'
import { createMigrationActions } from './app/migration'

export const useAppStore = defineStore('app', () => {
  const data = ref<AppData>(cloneDefaultData())

  const currentSoftware = computed(() => {
    return data.value.softwareList.find(s => s.id === data.value.currentSoftwareId)
  })

  const currentRequirements = computed(() => {
    return data.value.requirements.filter(r => r.softwareId === data.value.currentSoftwareId)
  })

  const currentModules = computed(() => {
    return data.value.modules.filter(m => m.softwareId === data.value.currentSoftwareId)
  })

  const currentUnits = computed(() => {
    return data.value.units.filter(u => u.softwareId === data.value.currentSoftwareId)
  })

  const currentCodeUnits = computed(() => {
    return data.value.codeUnits.filter(c => c.softwareId === data.value.currentSoftwareId)
  })

  const currentUnitTests = computed(() => {
    return data.value.unitTests.filter(t => t.softwareId === data.value.currentSoftwareId)
  })

  const currentIntegrationTests = computed(() => {
    return data.value.integrationTests.filter(t => t.softwareId === data.value.currentSoftwareId)
  })

  const currentConfigTests = computed(() => {
    return data.value.configTests.filter(t => t.softwareId === data.value.currentSoftwareId)
  })

  const currentSystemTests = computed(() => {
    return data.value.systemTests.filter(t => t.softwareId === data.value.currentSoftwareId)
  })

  const currentTasks = computed(() => {
    return data.value.tasks.filter(t => t.softwareId === data.value.currentSoftwareId)
  })

  const traceHelpers = createTraceHelpers(data)
  const traceSync = createTraceSync(data)
  const entityActions = createEntityActions(data, traceSync, traceHelpers)
  const migrationActions = createMigrationActions(data, entityActions, traceSync, traceHelpers)

  return {
    data,
    currentSoftware,
    currentRequirements,
    currentModules,
    currentUnits,
    currentCodeUnits,
    currentUnitTests,
    currentIntegrationTests,
    currentConfigTests,
    currentSystemTests,
    currentTasks,
    ...entityActions,
    ...traceHelpers,
    ...traceSync,
    ...migrationActions
  }
})
