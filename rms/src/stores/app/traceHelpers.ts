import type { TraceRelations } from '@/types'
import type { AppStoreDataRef } from './shared'

export function createTraceHelpers(data: AppStoreDataRef) {
  function addTrace(traceType: keyof TraceRelations, sourceId: string, targetId: string) {
    const traces = data.value.traces[traceType]
    if (!traces.find(t => t.sourceId === sourceId && t.targetId === targetId)) {
      traces.push({ sourceId, targetId })
    }
  }

  function removeTrace(traceType: keyof TraceRelations, sourceId: string, targetId: string) {
    const traces = data.value.traces[traceType]
    const index = traces.findIndex(t => t.sourceId === sourceId && t.targetId === targetId)
    if (index !== -1) {
      traces.splice(index, 1)
    }
  }

  function removeTracesBySourceId(traceType: keyof TraceRelations, sourceId: string) {
    const traces = data.value.traces[traceType]
    for (let i = traces.length - 1; i >= 0; i--) {
      if (traces[i].sourceId === sourceId || traces[i].targetId === sourceId) {
        traces.splice(i, 1)
      }
    }
  }

  function getTracesByType(traceType: keyof TraceRelations) {
    return data.value.traces[traceType]
  }

  function getRequirementTaskTraces() {
    return data.value.traces.requirementTask.filter(trace => {
      const req = data.value.requirements.find(r => r.id === trace.sourceId)
      const task = data.value.tasks.find(t => t.id === trace.targetId)
      return req?.softwareId === data.value.currentSoftwareId || task?.softwareId === data.value.currentSoftwareId
    })
  }

  function getTaskRequirementCount(taskId: string): number {
    return data.value.traces.requirementTask.filter(t => t.targetId === taskId).length
  }

  function getRequirementTaskCount(requirementId: string): number {
    return data.value.traces.requirementTask.filter(t => t.sourceId === requirementId).length
  }

  return {
    addTrace,
    removeTrace,
    removeTracesBySourceId,
    getTracesByType,
    getRequirementTaskTraces,
    getTaskRequirementCount,
    getRequirementTaskCount
  }
}
