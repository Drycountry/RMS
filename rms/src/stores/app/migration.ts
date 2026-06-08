import type { AppStoreDataRef } from './shared'

type EntityActions = ReturnType<typeof import('./entityActions').createEntityActions>
type TraceSync = ReturnType<typeof import('./traceSync').createTraceSync>
type TraceHelpers = ReturnType<typeof import('./traceHelpers').createTraceHelpers>

export function createMigrationActions(
  data: AppStoreDataRef,
  actions: Pick<
    EntityActions,
    | 'addTask'
    | 'addRequirement'
    | 'addModule'
    | 'addUnit'
    | 'addCodeUnit'
    | 'addUnitTest'
    | 'addIntegrationTest'
    | 'addConfigTest'
    | 'addSystemTest'
  >,
  traceSync: Pick<
    TraceSync,
    | 'storeRequirementModuleLink'
    | 'syncRequirementFromTraces'
    | 'syncModuleFromTraces'
    | 'syncUnitFromTraces'
    | 'syncUnitRequirementFromTraces'
    | 'syncCodeUnitFromTraces'
    | 'syncUnitTestFromTraces'
    | 'syncIntegrationTestFromTraces'
    | 'syncConfigTestFromTraces'
    | 'syncSystemTestFromTraces'
  >,
  traceHelpers: Pick<TraceHelpers, 'addTrace'>
) {
  function migrateData(sourceSoftwareId: string, targetSoftwareId: string) {
    const softwareData = {
      requirements: data.value.requirements.filter(r => r.softwareId === sourceSoftwareId),
      modules: data.value.modules.filter(m => m.softwareId === sourceSoftwareId),
      units: data.value.units.filter(u => u.softwareId === sourceSoftwareId),
      codeUnits: data.value.codeUnits.filter(c => c.softwareId === sourceSoftwareId),
      unitTests: data.value.unitTests.filter(t => t.softwareId === sourceSoftwareId),
      integrationTests: data.value.integrationTests.filter(t => t.softwareId === sourceSoftwareId),
      configTests: data.value.configTests.filter(t => t.softwareId === sourceSoftwareId),
      systemTests: data.value.systemTests.filter(t => t.softwareId === sourceSoftwareId),
      tasks: data.value.tasks.filter(t => t.softwareId === sourceSoftwareId)
    }

    const idMapping: Record<string, string> = {}
    const remapId = (id?: string) => (id ? idMapping[id] : undefined)

    const sourceIds = new Set<string>([
      ...softwareData.requirements.map(item => item.id),
      ...softwareData.modules.map(item => item.id),
      ...softwareData.units.map(item => item.id),
      ...softwareData.codeUnits.map(item => item.id),
      ...softwareData.unitTests.map(item => item.id),
      ...softwareData.integrationTests.map(item => item.id),
      ...softwareData.configTests.map(item => item.id),
      ...softwareData.systemTests.map(item => item.id),
      ...softwareData.tasks.map(item => item.id)
    ])

    const hasSourcePair = (sourceId: string, targetId: string) =>
      sourceIds.has(sourceId) && sourceIds.has(targetId)

    const sourceTraces = {
      requirementTask: data.value.traces.requirementTask.filter(t => hasSourcePair(t.sourceId, t.targetId)),
      moduleRequirement: data.value.traces.moduleRequirement.filter(t => hasSourcePair(t.sourceId, t.targetId)),
      unitModule: data.value.traces.unitModule.filter(t => hasSourcePair(t.sourceId, t.targetId)),
      unitRequirement: data.value.traces.unitRequirement.filter(t => hasSourcePair(t.sourceId, t.targetId)),
      codeUnit: data.value.traces.codeUnit.filter(t => hasSourcePair(t.sourceId, t.targetId)),
      codeUnitTest: data.value.traces.codeUnitTest.filter(t => hasSourcePair(t.sourceId, t.targetId)),
      moduleIntegrationTest: data.value.traces.moduleIntegrationTest.filter(t => hasSourcePair(t.sourceId, t.targetId)),
      requirementConfigTest: data.value.traces.requirementConfigTest.filter(t => hasSourcePair(t.sourceId, t.targetId)),
      taskSystemTest: data.value.traces.taskSystemTest.filter(t => hasSourcePair(t.sourceId, t.targetId))
    }

    for (const task of softwareData.tasks) {
      const newId = actions.addTask({
        name: task.name,
        source: task.source,
        requirementType: task.requirementType,
        priority: task.priority,
        status: task.status,
        createDate: task.createDate,
        lastChangeDate: task.lastChangeDate,
        changeStatus: task.changeStatus,
        modifyCount: task.modifyCount,
        softwareId: targetSoftwareId
      })
      idMapping[task.id] = newId
    }

    for (const req of softwareData.requirements) {
      const newId = actions.addRequirement({
        name: req.name,
        softwareId: targetSoftwareId,
        taskIds: req.taskIds?.map(id => remapId(id)).filter((id): id is string => !!id)
      })
      idMapping[req.id] = newId
    }

    for (const mod of softwareData.modules) {
      const newId = actions.addModule({
        name: mod.name,
        softwareId: targetSoftwareId,
        requirementIds: mod.requirementIds?.map(id => remapId(id)).filter((id): id is string => !!id)
      })
      idMapping[mod.id] = newId
    }

    for (const req of softwareData.requirements) {
      const mappedModuleId = remapId(req.moduleId)
      if (mappedModuleId) {
        traceSync.storeRequirementModuleLink(idMapping[req.id], mappedModuleId)
      }
    }

    for (const unit of softwareData.units) {
      const newId = actions.addUnit({
        name: unit.name,
        moduleIds: unit.moduleIds?.map(id => remapId(id)).filter((id): id is string => !!id) || [],
        softwareId: targetSoftwareId,
        requirementId: remapId(unit.requirementId)
      })
      idMapping[unit.id] = newId
    }

    for (const code of softwareData.codeUnits) {
      const newId = actions.addCodeUnit({
        name: code.name,
        designUnitId: remapId(code.designUnitId) || '',
        softwareId: targetSoftwareId
      })
      idMapping[code.id] = newId
    }

    for (const test of softwareData.unitTests) {
      const newId = actions.addUnitTest({
        name: test.name,
        softwareId: targetSoftwareId,
        codeUnitId: remapId(test.codeUnitId)
      })
      idMapping[test.id] = newId
    }

    for (const test of softwareData.integrationTests) {
      const newId = actions.addIntegrationTest({
        name: test.name,
        softwareId: targetSoftwareId,
        moduleIds: test.moduleIds?.map(id => remapId(id)).filter((id): id is string => !!id)
      })
      idMapping[test.id] = newId
    }

    for (const test of softwareData.configTests) {
      const newId = actions.addConfigTest({
        name: test.name,
        softwareId: targetSoftwareId,
        requirementId: remapId(test.requirementId)
      })
      idMapping[test.id] = newId
    }

    for (const test of softwareData.systemTests) {
      const newId = actions.addSystemTest({
        name: test.name,
        softwareId: targetSoftwareId,
        taskId: remapId(test.taskId)
      })
      idMapping[test.id] = newId
    }

    for (const trace of sourceTraces.requirementTask) {
      traceHelpers.addTrace('requirementTask', idMapping[trace.sourceId], idMapping[trace.targetId])
    }
    for (const trace of sourceTraces.moduleRequirement) {
      traceHelpers.addTrace('moduleRequirement', idMapping[trace.sourceId], idMapping[trace.targetId])
    }
    for (const trace of sourceTraces.unitModule) {
      traceHelpers.addTrace('unitModule', idMapping[trace.sourceId], idMapping[trace.targetId])
    }
    for (const trace of sourceTraces.unitRequirement) {
      traceHelpers.addTrace('unitRequirement', idMapping[trace.sourceId], idMapping[trace.targetId])
    }
    for (const trace of sourceTraces.codeUnit) {
      traceHelpers.addTrace('codeUnit', idMapping[trace.sourceId], idMapping[trace.targetId])
    }
    for (const trace of sourceTraces.codeUnitTest) {
      traceHelpers.addTrace('codeUnitTest', idMapping[trace.sourceId], idMapping[trace.targetId])
    }
    for (const trace of sourceTraces.moduleIntegrationTest) {
      traceHelpers.addTrace('moduleIntegrationTest', idMapping[trace.sourceId], idMapping[trace.targetId])
    }
    for (const trace of sourceTraces.requirementConfigTest) {
      traceHelpers.addTrace('requirementConfigTest', idMapping[trace.sourceId], idMapping[trace.targetId])
    }
    for (const trace of sourceTraces.taskSystemTest) {
      traceHelpers.addTrace('taskSystemTest', idMapping[trace.sourceId], idMapping[trace.targetId])
    }

    data.value.requirements
      .filter(requirement => requirement.softwareId === targetSoftwareId)
      .forEach(requirement => traceSync.syncRequirementFromTraces(requirement.id))
    data.value.modules
      .filter(module => module.softwareId === targetSoftwareId)
      .forEach(module => traceSync.syncModuleFromTraces(module.id))
    data.value.units
      .filter(unit => unit.softwareId === targetSoftwareId)
      .forEach(unit => {
        traceSync.syncUnitFromTraces(unit.id)
        traceSync.syncUnitRequirementFromTraces(unit.id)
      })
    data.value.codeUnits
      .filter(codeUnit => codeUnit.softwareId === targetSoftwareId)
      .forEach(codeUnit => traceSync.syncCodeUnitFromTraces(codeUnit.id))
    data.value.unitTests
      .filter(unitTest => unitTest.softwareId === targetSoftwareId)
      .forEach(unitTest => traceSync.syncUnitTestFromTraces(unitTest.id))
    data.value.integrationTests
      .filter(test => test.softwareId === targetSoftwareId)
      .forEach(test => traceSync.syncIntegrationTestFromTraces(test.id))
    data.value.configTests
      .filter(test => test.softwareId === targetSoftwareId)
      .forEach(test => traceSync.syncConfigTestFromTraces(test.id))
    data.value.systemTests
      .filter(test => test.softwareId === targetSoftwareId)
      .forEach(test => traceSync.syncSystemTestFromTraces(test.id))
  }

  return {
    migrateData
  }
}
