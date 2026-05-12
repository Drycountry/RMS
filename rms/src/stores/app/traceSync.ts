import type { IntegrationTest } from '@/types'
import type { AppStoreDataRef } from './shared'

export function createTraceSync(data: AppStoreDataRef) {
  function dedupeTraces(traces: Array<{ sourceId: string; targetId: string }>) {
    const seen = new Set<string>()
    return traces.filter(trace => {
      const key = `${trace.sourceId}|${trace.targetId}`
      if (seen.has(key)) {
        return false
      }
      seen.add(key)
      return true
    })
  }

  function normalizeTraceDirections() {
    const requirementIds = new Set(data.value.requirements.map(item => item.id))
    const moduleIds = new Set(data.value.modules.map(item => item.id))
    const unitIds = new Set(data.value.units.map(item => item.id))
    const codeUnitIds = new Set(data.value.codeUnits.map(item => item.id))
    const unitTestIds = new Set(data.value.unitTests.map(item => item.id))
    const integrationTestIds = new Set(data.value.integrationTests.map(item => item.id))
    const configTestIds = new Set(data.value.configTests.map(item => item.id))
    const systemTestIds = new Set(data.value.systemTests.map(item => item.id))
    const taskIds = new Set(data.value.tasks.map(item => item.id))

    data.value.traces.requirementTask = dedupeTraces(
      data.value.traces.requirementTask.filter(trace => requirementIds.has(trace.sourceId) && taskIds.has(trace.targetId))
    )
    data.value.traces.moduleRequirement = dedupeTraces(
      data.value.traces.moduleRequirement.filter(trace => moduleIds.has(trace.sourceId) && requirementIds.has(trace.targetId))
    )
    data.value.traces.unitModule = dedupeTraces(
      data.value.traces.unitModule.filter(trace => unitIds.has(trace.sourceId) && moduleIds.has(trace.targetId))
    )
    data.value.traces.unitRequirement = dedupeTraces(
      data.value.traces.unitRequirement.filter(trace => unitIds.has(trace.sourceId) && requirementIds.has(trace.targetId))
    )
    data.value.traces.codeUnit = dedupeTraces(
      data.value.traces.codeUnit.filter(trace => codeUnitIds.has(trace.sourceId) && unitIds.has(trace.targetId))
    )
    data.value.traces.codeUnitTest = dedupeTraces(
      data.value.traces.codeUnitTest.filter(trace => codeUnitIds.has(trace.sourceId) && unitTestIds.has(trace.targetId))
    )
    data.value.traces.moduleIntegrationTest = dedupeTraces(
      data.value.traces.moduleIntegrationTest.filter(trace => moduleIds.has(trace.sourceId) && integrationTestIds.has(trace.targetId))
    )
    data.value.traces.requirementConfigTest = dedupeTraces(
      data.value.traces.requirementConfigTest.filter(trace => requirementIds.has(trace.sourceId) && configTestIds.has(trace.targetId))
    )
    data.value.traces.taskSystemTest = dedupeTraces(
      data.value.traces.taskSystemTest.filter(trace => taskIds.has(trace.sourceId) && systemTestIds.has(trace.targetId))
    )
  }

  function syncModuleRequirementTraceByRequirement(requirementId: string, moduleId: string | undefined) {
    const existingTraces = data.value.traces.moduleRequirement.filter(t => t.targetId === requirementId)
    if (moduleId) {
      if (existingTraces.length === 0) {
        data.value.traces.moduleRequirement.push({
          sourceId: moduleId,
          targetId: requirementId
        })
      } else if (existingTraces[0].sourceId !== moduleId) {
        const idx = data.value.traces.moduleRequirement.indexOf(existingTraces[0])
        if (idx !== -1) data.value.traces.moduleRequirement.splice(idx, 1)
        data.value.traces.moduleRequirement.push({
          sourceId: moduleId,
          targetId: requirementId
        })
      }
    } else {
      existingTraces.forEach(t => {
        const idx = data.value.traces.moduleRequirement.indexOf(t)
        if (idx !== -1) data.value.traces.moduleRequirement.splice(idx, 1)
      })
    }
  }

  function syncRequirementTaskTrace(requirementId: string, taskId: string | undefined) {
    const existingTraces = data.value.traces.requirementTask.filter(t => t.sourceId === requirementId)
    if (taskId) {
      if (existingTraces.length === 0) {
        data.value.traces.requirementTask.push({
          sourceId: requirementId,
          targetId: taskId
        })
      } else if (existingTraces[0].targetId !== taskId) {
        existingTraces[0].targetId = taskId
      }
    } else {
      existingTraces.forEach(t => {
        const idx = data.value.traces.requirementTask.indexOf(t)
        if (idx !== -1) data.value.traces.requirementTask.splice(idx, 1)
      })
    }
  }

  function syncRequirementFromTraces(requirementId: string) {
    const traces = data.value.traces.requirementTask.filter(t => t.sourceId === requirementId)
    const index = data.value.requirements.findIndex(r => r.id === requirementId)
    if (index !== -1) {
      if (traces.length > 0) {
        data.value.requirements[index].taskId = traces[0].targetId
      } else {
        delete data.value.requirements[index].taskId
      }
    }
  }

  function syncModuleRequirementTrace(moduleId: string, requirementId: string | undefined) {
    const existingTraces = data.value.traces.moduleRequirement.filter(t => t.sourceId === moduleId)
    if (requirementId) {
      if (existingTraces.length === 0) {
        data.value.traces.moduleRequirement.push({
          sourceId: moduleId,
          targetId: requirementId
        })
      } else if (existingTraces[0].targetId !== requirementId) {
        existingTraces[0].targetId = requirementId
      }
    } else {
      existingTraces.forEach(t => {
        const idx = data.value.traces.moduleRequirement.indexOf(t)
        if (idx !== -1) data.value.traces.moduleRequirement.splice(idx, 1)
      })
    }
  }

  function syncModuleFromTraces(moduleId: string) {
    const traces = data.value.traces.moduleRequirement.filter(t => t.sourceId === moduleId)
    const index = data.value.modules.findIndex(m => m.id === moduleId)
    if (index !== -1) {
      if (traces.length > 0) {
        data.value.modules[index].requirementId = traces[0].targetId
      } else {
        delete data.value.modules[index].requirementId
      }
    }
  }

  function syncUnitModuleTrace(unitId: string, moduleId: string | undefined) {
    const existingTraces = data.value.traces.unitModule.filter(t => t.sourceId === unitId)
    if (moduleId) {
      if (existingTraces.length === 0) {
        data.value.traces.unitModule.push({
          sourceId: unitId,
          targetId: moduleId
        })
      } else if (existingTraces[0].targetId !== moduleId) {
        existingTraces[0].targetId = moduleId
      }
    } else {
      existingTraces.forEach(t => {
        const idx = data.value.traces.unitModule.indexOf(t)
        if (idx !== -1) data.value.traces.unitModule.splice(idx, 1)
      })
    }
  }

  function syncUnitFromTraces(unitId: string) {
    const traces = data.value.traces.unitModule.filter(t => t.sourceId === unitId)
    const index = data.value.units.findIndex(u => u.id === unitId)
    if (index !== -1) {
      if (traces.length > 0) {
        data.value.units[index].moduleId = traces[0].targetId
      } else {
        data.value.units[index].moduleId = ''
      }
    }
  }

  function syncUnitRequirementTrace(unitId: string, requirementId: string | undefined) {
    const existingTraces = data.value.traces.unitRequirement.filter(t => t.sourceId === unitId)
    if (requirementId) {
      if (existingTraces.length === 0) {
        data.value.traces.unitRequirement.push({
          sourceId: unitId,
          targetId: requirementId
        })
      } else if (existingTraces[0].targetId !== requirementId) {
        existingTraces[0].targetId = requirementId
      }
    } else {
      existingTraces.forEach(t => {
        const idx = data.value.traces.unitRequirement.indexOf(t)
        if (idx !== -1) data.value.traces.unitRequirement.splice(idx, 1)
      })
    }
  }

  function syncUnitRequirementFromTraces(unitId: string) {
    const traces = data.value.traces.unitRequirement.filter(t => t.sourceId === unitId)
    const index = data.value.units.findIndex(u => u.id === unitId)
    if (index !== -1) {
      if (traces.length > 0) {
        data.value.units[index].requirementId = traces[0].targetId
      } else {
        delete data.value.units[index].requirementId
      }
    }
  }

  function syncCodeUnitTrace(codeUnitId: string, designUnitId: string | undefined) {
    const existingTraces = data.value.traces.codeUnit.filter(t => t.sourceId === codeUnitId)
    if (designUnitId) {
      if (existingTraces.length === 0) {
        data.value.traces.codeUnit.push({
          sourceId: codeUnitId,
          targetId: designUnitId
        })
      } else if (existingTraces[0].targetId !== designUnitId) {
        existingTraces[0].targetId = designUnitId
      }
    } else {
      existingTraces.forEach(t => {
        const idx = data.value.traces.codeUnit.indexOf(t)
        if (idx !== -1) data.value.traces.codeUnit.splice(idx, 1)
      })
    }
  }

  function syncCodeUnitFromTraces(codeUnitId: string) {
    const traces = data.value.traces.codeUnit.filter(t => t.sourceId === codeUnitId)
    const index = data.value.codeUnits.findIndex(c => c.id === codeUnitId)
    if (index !== -1) {
      if (traces.length > 0) {
        data.value.codeUnits[index].designUnitId = traces[0].targetId
      } else {
        data.value.codeUnits[index].designUnitId = ''
      }
    }
  }

  function syncCodeUnitTestTrace(testId: string, codeUnitId: string | undefined) {
    const existingTraces = data.value.traces.codeUnitTest.filter(t => t.targetId === testId)
    existingTraces.forEach(t => {
      const idx = data.value.traces.codeUnitTest.indexOf(t)
      if (idx !== -1) data.value.traces.codeUnitTest.splice(idx, 1)
    })

    if (codeUnitId) {
      data.value.traces.codeUnitTest.push({
        sourceId: codeUnitId,
        targetId: testId
      })
    }
  }

  function syncUnitTestFromTraces(testId: string) {
    const traces = data.value.traces.codeUnitTest.filter(t => t.targetId === testId)
    const index = data.value.unitTests.findIndex(t => t.id === testId)
    if (index !== -1) {
      if (traces.length > 0) {
        data.value.unitTests[index].codeUnitId = traces[0].sourceId
      } else {
        delete data.value.unitTests[index].codeUnitId
      }
    }
  }

  function syncModuleIntegrationTestTrace(testId: string, moduleId: string | undefined) {
    const existingTraces = data.value.traces.moduleIntegrationTest.filter(t => t.targetId === testId)
    existingTraces.forEach(t => {
      const idx = data.value.traces.moduleIntegrationTest.indexOf(t)
      if (idx !== -1) data.value.traces.moduleIntegrationTest.splice(idx, 1)
    })

    if (moduleId) {
      data.value.traces.moduleIntegrationTest.push({
        sourceId: moduleId,
        targetId: testId
      })
    }
  }

  function syncIntegrationTestFromTraces(testId: string) {
    const traces = data.value.traces.moduleIntegrationTest.filter(t => t.targetId === testId)
    const index = data.value.integrationTests.findIndex(t => t.id === testId)
    if (index !== -1) {
      if (traces.length > 0) {
        data.value.integrationTests[index].moduleId = traces[0].sourceId
      } else {
        delete data.value.integrationTests[index].moduleId
      }
    }
  }

  function syncRequirementConfigTestTrace(testId: string, requirementId: string | undefined) {
    const existingTraces = data.value.traces.requirementConfigTest.filter(t => t.targetId === testId)
    existingTraces.forEach(t => {
      const idx = data.value.traces.requirementConfigTest.indexOf(t)
      if (idx !== -1) data.value.traces.requirementConfigTest.splice(idx, 1)
    })

    if (requirementId) {
      data.value.traces.requirementConfigTest.push({
        sourceId: requirementId,
        targetId: testId
      })
    }
  }

  function syncConfigTestFromTraces(testId: string) {
    const traces = data.value.traces.requirementConfigTest.filter(t => t.targetId === testId)
    const index = data.value.configTests.findIndex(t => t.id === testId)
    if (index !== -1) {
      if (traces.length > 0) {
        data.value.configTests[index].requirementId = traces[0].sourceId
      } else {
        delete data.value.configTests[index].requirementId
      }
    }
  }

  function syncTaskSystemTestTrace(testId: string, taskId: string | undefined) {
    const existingTraces = data.value.traces.taskSystemTest.filter(t => t.targetId === testId)
    existingTraces.forEach(t => {
      const idx = data.value.traces.taskSystemTest.indexOf(t)
      if (idx !== -1) data.value.traces.taskSystemTest.splice(idx, 1)
    })

    if (taskId) {
      data.value.traces.taskSystemTest.push({
        sourceId: taskId,
        targetId: testId
      })
    }
  }

  function syncSystemTestFromTraces(testId: string) {
    const traces = data.value.traces.taskSystemTest.filter(t => t.targetId === testId)
    const index = data.value.systemTests.findIndex(t => t.id === testId)
    if (index !== -1) {
      if (traces.length > 0) {
        data.value.systemTests[index].taskId = traces[0].sourceId
      } else {
        delete data.value.systemTests[index].taskId
      }
    }
  }

  function storeRequirementModuleLink(requirementId: string, moduleId: string) {
    syncModuleRequirementTraceByRequirement(requirementId, moduleId)
    const requirementIndex = data.value.requirements.findIndex(requirement => requirement.id === requirementId)
    if (requirementIndex !== -1) {
      data.value.requirements[requirementIndex].moduleId = moduleId
    }
  }

  function normalizeDataRelations() {
    normalizeTraceDirections()

    for (const requirement of data.value.requirements) {
      if (requirement.taskId) {
        syncRequirementTaskTrace(requirement.id, requirement.taskId)
      }
      if (requirement.moduleId) {
        syncModuleRequirementTraceByRequirement(requirement.id, requirement.moduleId)
      }
    }

    for (const module of data.value.modules) {
      if (module.requirementId) {
        syncModuleRequirementTrace(module.id, module.requirementId)
      }
    }

    for (const unit of data.value.units) {
      if (unit.moduleId) {
        syncUnitModuleTrace(unit.id, unit.moduleId)
      }
      if (unit.requirementId) {
        syncUnitRequirementTrace(unit.id, unit.requirementId)
      }
    }

    for (const codeUnit of data.value.codeUnits) {
      if (codeUnit.designUnitId) {
        syncCodeUnitTrace(codeUnit.id, codeUnit.designUnitId)
      }
    }

    for (const unitTest of data.value.unitTests) {
      if (unitTest.codeUnitId) {
        syncCodeUnitTestTrace(unitTest.id, unitTest.codeUnitId)
      }
    }

    for (const integrationTest of data.value.integrationTests) {
      const linkedModuleId =
        integrationTest.moduleId ??
        (integrationTest as IntegrationTest & { unitId?: string }).unitId ??
        data.value.units.find(unit => unit.id === (integrationTest as IntegrationTest & { unitId?: string }).unitId)?.moduleId
      if (linkedModuleId) {
        integrationTest.moduleId = linkedModuleId
        delete (integrationTest as IntegrationTest & { unitId?: string }).unitId
        syncModuleIntegrationTestTrace(integrationTest.id, linkedModuleId)
      }
    }

    const legacyIntegrationTraces = (data.value.traces as typeof data.value.traces & {
      unitIntegrationTest?: Array<{ sourceId: string; targetId: string }>
    }).unitIntegrationTest
    if (legacyIntegrationTraces?.length) {
      for (const trace of legacyIntegrationTraces) {
        const unit = data.value.units.find(item => item.id === trace.sourceId)
        if (unit?.moduleId) {
          syncModuleIntegrationTestTrace(trace.targetId, unit.moduleId)
        }
      }
      delete (data.value.traces as typeof data.value.traces & {
        unitIntegrationTest?: Array<{ sourceId: string; targetId: string }>
      }).unitIntegrationTest
    }

    for (const configTest of data.value.configTests) {
      if (configTest.requirementId) {
        syncRequirementConfigTestTrace(configTest.id, configTest.requirementId)
      }
    }

    for (const systemTest of data.value.systemTests) {
      if (systemTest.taskId) {
        syncTaskSystemTestTrace(systemTest.id, systemTest.taskId)
      }
    }

    data.value.requirements.forEach(requirement => syncRequirementFromTraces(requirement.id))
    data.value.modules.forEach(module => syncModuleFromTraces(module.id))
    data.value.units.forEach(unit => {
      syncUnitFromTraces(unit.id)
      syncUnitRequirementFromTraces(unit.id)
    })
    data.value.codeUnits.forEach(codeUnit => syncCodeUnitFromTraces(codeUnit.id))
    data.value.unitTests.forEach(unitTest => syncUnitTestFromTraces(unitTest.id))
    data.value.integrationTests.forEach(integrationTest => syncIntegrationTestFromTraces(integrationTest.id))
    data.value.configTests.forEach(configTest => syncConfigTestFromTraces(configTest.id))
    data.value.systemTests.forEach(systemTest => syncSystemTestFromTraces(systemTest.id))
  }

  return {
    syncModuleRequirementTraceByRequirement,
    syncRequirementTaskTrace,
    syncRequirementFromTraces,
    syncModuleRequirementTrace,
    syncModuleFromTraces,
    syncUnitModuleTrace,
    syncUnitFromTraces,
    syncUnitRequirementTrace,
    syncUnitRequirementFromTraces,
    syncCodeUnitTrace,
    syncCodeUnitFromTraces,
    syncCodeUnitTestTrace,
    syncUnitTestFromTraces,
    syncModuleIntegrationTestTrace,
    syncIntegrationTestFromTraces,
    syncRequirementConfigTestTrace,
    syncConfigTestFromTraces,
    syncTaskSystemTestTrace,
    syncSystemTestFromTraces,
    storeRequirementModuleLink,
    normalizeDataRelations
  }
}
