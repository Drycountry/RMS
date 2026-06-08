import type {
  AppData,
  ConfigTest,
  DesignModule,
  DesignUnit,
  IntegrationTest,
  Software,
  SoftwareRequirement,
  SoftwareTask,
  SystemTest,
  UnitTest,
  CodeUnit
} from '@/types'
import { ID_PREFIX } from '@/types'
import type { AppStoreDataRef } from './shared'
import { cloneDefaultData, getItemsByPrefix } from './shared'

type TraceSync = ReturnType<typeof import('./traceSync').createTraceSync>
type TraceHelpers = ReturnType<typeof import('./traceHelpers').createTraceHelpers>

export function createEntityActions(
  data: AppStoreDataRef,
  traceSync: TraceSync,
  traceHelpers: TraceHelpers
) {
  function generateId(prefix: string): string {
    const items = getItemsByPrefix(data.value, prefix)
    const maxNum = items.reduce((max, item) => {
      const num = parseInt(item.id.replace(prefix, ''))
      return isNaN(num) ? max : Math.max(max, num)
    }, 0)
    return `${prefix}${String(maxNum + 1).padStart(4, '0')}`
  }

  function setData(newData: AppData) {
    const normalizedData: AppData = {
      ...cloneDefaultData(),
      ...newData,
      traces: {
        ...cloneDefaultData().traces,
        ...(newData.traces ?? {})
      }
    }

    if (normalizedData.currentSoftwareId && !normalizedData.softwareList.some(s => s.id === normalizedData.currentSoftwareId)) {
      normalizedData.currentSoftwareId = normalizedData.softwareList[0]?.id || null
    }

    data.value = normalizedData
    traceSync.normalizeDataRelations()
  }

  function addSoftware(software: Omit<Software, 'id'>) {
    const id = `SW-${String(data.value.softwareList.length + 1).padStart(4, '0')}`
    data.value.softwareList.push({ ...software, id })
    return id
  }

  function updateSoftware(id: string, software: Partial<Software>) {
    const index = data.value.softwareList.findIndex(s => s.id === id)
    if (index !== -1) {
      data.value.softwareList[index] = { ...data.value.softwareList[index], ...software }
    }
  }

  function deleteSoftware(id: string) {
    const index = data.value.softwareList.findIndex(s => s.id === id)
    if (index !== -1) {
      data.value.softwareList.splice(index, 1)
      if (data.value.currentSoftwareId === id) {
        data.value.currentSoftwareId = data.value.softwareList[0]?.id || null
      }
    }
  }

  function setCurrentSoftware(id: string) {
    data.value.currentSoftwareId = id
  }

  function addRequirement(requirement: Omit<SoftwareRequirement, 'id'>) {
    const id = generateId(ID_PREFIX.REQUIREMENT)
    data.value.requirements.push({ ...requirement, id })
    if (requirement.taskIds && requirement.taskIds.length > 0) {
      traceSync.syncRequirementTaskTraces(id, requirement.taskIds)
    }
    if (requirement.moduleId) {
      traceSync.syncModuleRequirementTraceByRequirement(id, requirement.moduleId)
    }
    return id
  }

  function updateRequirement(id: string, requirement: Partial<SoftwareRequirement>) {
    const index = data.value.requirements.findIndex(r => r.id === id)
    if (index !== -1) {
      data.value.requirements[index] = { ...data.value.requirements[index], ...requirement }
      if (requirement.taskIds !== undefined) {
        traceSync.syncRequirementTaskTraces(id, requirement.taskIds)
      }
      if (requirement.moduleId !== undefined) {
        traceSync.syncModuleRequirementTraceByRequirement(id, requirement.moduleId)
      }
    }
  }

  function deleteRequirement(id: string) {
    const index = data.value.requirements.findIndex(r => r.id === id)
    if (index !== -1) {
      data.value.requirements.splice(index, 1)
      traceHelpers.removeTracesBySourceId('requirementTask', id)
      traceHelpers.removeTracesBySourceId('moduleRequirement', id)
      traceHelpers.removeTracesBySourceId('requirementConfigTest', id)
    }
  }

  function addModule(module: Omit<DesignModule, 'id'>) {
    const id = generateId(ID_PREFIX.MODULE)
    data.value.modules.push({ ...module, id })
    if (module.requirementIds && module.requirementIds.length > 0) {
      traceSync.syncModuleRequirementTraces(id, module.requirementIds)
    }
    return id
  }

  function updateModule(id: string, module: Partial<DesignModule>) {
    const index = data.value.modules.findIndex(m => m.id === id)
    if (index !== -1) {
      data.value.modules[index] = { ...data.value.modules[index], ...module }
      if (module.requirementIds !== undefined) {
        traceSync.syncModuleRequirementTraces(id, module.requirementIds)
      }
    }
  }

  function deleteModule(id: string) {
    const index = data.value.modules.findIndex(m => m.id === id)
    if (index !== -1) {
      data.value.modules.splice(index, 1)
      traceHelpers.removeTracesBySourceId('moduleRequirement', id)
      traceHelpers.removeTracesBySourceId('unitModule', id)
      traceHelpers.removeTracesBySourceId('moduleIntegrationTest', id)
    }
  }

  function addUnit(unit: Omit<DesignUnit, 'id'>) {
    const id = generateId(ID_PREFIX.UNIT)
    data.value.units.push({ ...unit, id })
    if (unit.moduleIds && unit.moduleIds.length > 0) {
      traceSync.syncUnitModuleTraces(id, unit.moduleIds)
    }
    if (unit.requirementId) {
      traceSync.syncUnitRequirementTrace(id, unit.requirementId)
    }
    return id
  }

  function updateUnit(id: string, unit: Partial<DesignUnit>) {
    const index = data.value.units.findIndex(u => u.id === id)
    if (index !== -1) {
      data.value.units[index] = { ...data.value.units[index], ...unit }
      if (unit.moduleIds !== undefined) {
        traceSync.syncUnitModuleTraces(id, unit.moduleIds)
      }
      if (unit.requirementId !== undefined) {
        traceSync.syncUnitRequirementTrace(id, unit.requirementId)
      }
    }
  }

  function deleteUnit(id: string) {
    const index = data.value.units.findIndex(u => u.id === id)
    if (index !== -1) {
      data.value.units.splice(index, 1)
      traceHelpers.removeTracesBySourceId('unitModule', id)
      traceHelpers.removeTracesBySourceId('codeUnit', id)
    }
  }

  function addCodeUnit(unit: Partial<CodeUnit>) {
    if (!unit.id) {
      unit.id = generateId(ID_PREFIX.CODE_UNIT)
    }
    const internalId = crypto.randomUUID()
    data.value.codeUnits.push({ ...unit, internalId } as CodeUnit)
    if (unit.designUnitId) {
      traceSync.syncCodeUnitTrace(unit.id, unit.designUnitId)
    }
    return unit.id
  }

  function updateCodeUnit(id: string, unit: Partial<CodeUnit>) {
    const index = data.value.codeUnits.findIndex(c => c.id === id)
    if (index !== -1) {
      data.value.codeUnits[index] = { ...data.value.codeUnits[index], ...unit }
      if (unit.designUnitId !== undefined) {
        traceSync.syncCodeUnitTrace(id, unit.designUnitId)
      }
    }
  }

  function deleteCodeUnit(id: string) {
    const index = data.value.codeUnits.findIndex(c => c.id === id)
    if (index !== -1) {
      data.value.codeUnits.splice(index, 1)
      traceHelpers.removeTracesBySourceId('codeUnit', id)
      traceHelpers.removeTracesBySourceId('codeUnitTest', id)
    }
  }

  function addUnitTest(test: Omit<UnitTest, 'id'>) {
    const id = generateId(ID_PREFIX.UNIT_TEST)
    data.value.unitTests.push({ ...test, id })
    if (test.codeUnitId) {
      traceSync.syncCodeUnitTestTrace(id, test.codeUnitId)
    }
    return id
  }

  function updateUnitTest(id: string, test: Partial<UnitTest>) {
    const index = data.value.unitTests.findIndex(t => t.id === id)
    if (index !== -1) {
      data.value.unitTests[index] = { ...data.value.unitTests[index], ...test }
      if (test.codeUnitId !== undefined) {
        traceSync.syncCodeUnitTestTrace(id, test.codeUnitId)
      }
    }
  }

  function deleteUnitTest(id: string) {
    const index = data.value.unitTests.findIndex(t => t.id === id)
    if (index !== -1) {
      data.value.unitTests.splice(index, 1)
      traceHelpers.removeTracesBySourceId('codeUnitTest', id)
    }
  }

  function addIntegrationTest(test: Omit<IntegrationTest, 'id'>) {
    const id = generateId(ID_PREFIX.INTEGRATION_TEST)
    data.value.integrationTests.push({ ...test, id })
    if (test.moduleIds && test.moduleIds.length > 0) {
      traceSync.syncModuleIntegrationTestTraces(id, test.moduleIds)
    }
    return id
  }

  function updateIntegrationTest(id: string, test: Partial<IntegrationTest>) {
    const index = data.value.integrationTests.findIndex(t => t.id === id)
    if (index !== -1) {
      data.value.integrationTests[index] = { ...data.value.integrationTests[index], ...test }
      if (test.moduleIds !== undefined) {
        traceSync.syncModuleIntegrationTestTraces(id, test.moduleIds)
      }
    }
  }

  function deleteIntegrationTest(id: string) {
    const index = data.value.integrationTests.findIndex(t => t.id === id)
    if (index !== -1) {
      data.value.integrationTests.splice(index, 1)
      traceHelpers.removeTracesBySourceId('moduleIntegrationTest', id)
    }
  }

  function addConfigTest(test: Omit<ConfigTest, 'id'>) {
    const id = generateId(ID_PREFIX.CONFIG_TEST)
    data.value.configTests.push({ ...test, id })
    if (test.requirementId) {
      traceSync.syncRequirementConfigTestTrace(id, test.requirementId)
    }
    return id
  }

  function updateConfigTest(id: string, test: Partial<ConfigTest>) {
    const index = data.value.configTests.findIndex(t => t.id === id)
    if (index !== -1) {
      data.value.configTests[index] = { ...data.value.configTests[index], ...test }
      if (test.requirementId !== undefined) {
        traceSync.syncRequirementConfigTestTrace(id, test.requirementId)
      }
    }
  }

  function deleteConfigTest(id: string) {
    const index = data.value.configTests.findIndex(t => t.id === id)
    if (index !== -1) {
      data.value.configTests.splice(index, 1)
      traceHelpers.removeTracesBySourceId('requirementConfigTest', id)
    }
  }

  function addSystemTest(test: Omit<SystemTest, 'id'>) {
    const id = generateId(ID_PREFIX.SYSTEM_TEST)
    data.value.systemTests.push({ ...test, id })
    if (test.taskId) {
      traceSync.syncTaskSystemTestTrace(id, test.taskId)
    }
    return id
  }

  function updateSystemTest(id: string, test: Partial<SystemTest>) {
    const index = data.value.systemTests.findIndex(t => t.id === id)
    if (index !== -1) {
      data.value.systemTests[index] = { ...data.value.systemTests[index], ...test }
      if (test.taskId !== undefined) {
        traceSync.syncTaskSystemTestTrace(id, test.taskId)
      }
    }
  }

  function deleteSystemTest(id: string) {
    const index = data.value.systemTests.findIndex(t => t.id === id)
    if (index !== -1) {
      data.value.systemTests.splice(index, 1)
      traceHelpers.removeTracesBySourceId('taskSystemTest', id)
    }
  }

  function addTask(task: Omit<SoftwareTask, 'id' | 'isInitial'>) {
    const id = generateId(ID_PREFIX.TASK)
    const isInitial = !task.lastChangeDate
    data.value.tasks.push({ ...task, id, isInitial })
    return id
  }

  function updateTask(id: string, task: Partial<SoftwareTask>) {
    const index = data.value.tasks.findIndex(t => t.id === id)
    if (index !== -1) {
      const oldTask = data.value.tasks[index]
      const updatedTask = { ...oldTask, ...task }
      if (task.lastChangeDate !== undefined) {
        updatedTask.isInitial = !task.lastChangeDate
      }
      data.value.tasks[index] = updatedTask
    }
  }

  function deleteTask(id: string) {
    const index = data.value.tasks.findIndex(t => t.id === id)
    if (index !== -1) {
      data.value.tasks.splice(index, 1)
      traceHelpers.removeTracesBySourceId('requirementTask', id)
      traceHelpers.removeTracesBySourceId('taskSystemTest', id)
    }
  }

  return {
    generateId,
    setData,
    addSoftware,
    updateSoftware,
    deleteSoftware,
    setCurrentSoftware,
    addRequirement,
    updateRequirement,
    deleteRequirement,
    addModule,
    updateModule,
    deleteModule,
    addUnit,
    updateUnit,
    deleteUnit,
    addCodeUnit,
    updateCodeUnit,
    deleteCodeUnit,
    addUnitTest,
    updateUnitTest,
    deleteUnitTest,
    addIntegrationTest,
    updateIntegrationTest,
    deleteIntegrationTest,
    addConfigTest,
    updateConfigTest,
    deleteConfigTest,
    addSystemTest,
    updateSystemTest,
    deleteSystemTest,
    addTask,
    updateTask,
    deleteTask
  }
}
