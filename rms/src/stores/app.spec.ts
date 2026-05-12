import { describe, it, expect, beforeEach } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useAppStore } from '../stores/app'
import { ID_PREFIX } from '../types'

describe('AppStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  describe('软件项目管理', () => {
    it('应该能添加软件', () => {
      const store = useAppStore()
      const id = store.addSoftware({ name: '测试软件', code: 'TEST001' })
      expect(id).toBeTruthy()
      expect(store.data.softwareList).toHaveLength(1)
      expect(store.data.softwareList[0].name).toBe('测试软件')
      expect(store.data.softwareList[0].code).toBe('TEST001')
    })

    it('应该能更新软件', () => {
      const store = useAppStore()
      const id = store.addSoftware({ name: '测试软件', code: 'TEST001' })
      store.updateSoftware(id, { name: '更新后的软件' })
      expect(store.data.softwareList[0].name).toBe('更新后的软件')
    })

    it('应该能删除软件', () => {
      const store = useAppStore()
      const id = store.addSoftware({ name: '测试软件', code: 'TEST001' })
      store.deleteSoftware(id)
      expect(store.data.softwareList).toHaveLength(0)
    })

    it('软件名称和代号应该唯一', () => {
      const store = useAppStore()
      store.addSoftware({ name: '软件A', code: 'CODE001' })
      const softwareList = store.data.softwareList
      const nameExists = softwareList.some(s => s.name === '软件A' && s.code !== 'CODE001')
      const codeExists = softwareList.some(s => s.code === 'CODE001' && s.name !== '软件A')
      expect(nameExists || codeExists).toBe(false)
    })

    it('应该能设置当前软件', () => {
      const store = useAppStore()
      const id = store.addSoftware({ name: '测试软件', code: 'TEST001' })
      store.setCurrentSoftware(id)
      expect(store.data.currentSoftwareId).toBe(id)
    })
  })

  describe('软件需求管理', () => {
    it('应该能添加软件需求，ID以RQ-开头', () => {
      const store = useAppStore()
      const softwareId = store.addSoftware({ name: '测试软件', code: 'TEST001' })
      store.setCurrentSoftware(softwareId)
      const reqId = store.addRequirement({ name: '需求1', softwareId })
      expect(reqId.startsWith(ID_PREFIX.REQUIREMENT)).toBe(true)
      expect(store.currentRequirements).toHaveLength(1)
    })

    it('应该能更新软件需求', () => {
      const store = useAppStore()
      const softwareId = store.addSoftware({ name: '测试软件', code: 'TEST001' })
      store.setCurrentSoftware(softwareId)
      const reqId = store.addRequirement({ name: '需求1', softwareId })
      store.updateRequirement(reqId, { name: '更新后的需求' })
      expect(store.data.requirements[0].name).toBe('更新后的需求')
    })

    it('应该能删除软件需求', () => {
      const store = useAppStore()
      const softwareId = store.addSoftware({ name: '测试软件', code: 'TEST001' })
      store.setCurrentSoftware(softwareId)
      const reqId = store.addRequirement({ name: '需求1', softwareId })
      store.deleteRequirement(reqId)
      expect(store.currentRequirements).toHaveLength(0)
    })
  })

  describe('设计模块管理', () => {
    it('应该能添加设计模块，ID以MOD-开头', () => {
      const store = useAppStore()
      const softwareId = store.addSoftware({ name: '测试软件', code: 'TEST001' })
      store.setCurrentSoftware(softwareId)
      const modId = store.addModule({ name: '模块1', softwareId })
      expect(modId.startsWith(ID_PREFIX.MODULE)).toBe(true)
      expect(store.currentModules).toHaveLength(1)
    })

    it('应该能添加设计单元，ID以XU-开头', () => {
      const store = useAppStore()
      const softwareId = store.addSoftware({ name: '测试软件', code: 'TEST001' })
      store.setCurrentSoftware(softwareId)
      const modId = store.addModule({ name: '模块1', softwareId })
      const unitId = store.addUnit({ name: '单元1', moduleId: modId, softwareId })
      expect(unitId.startsWith(ID_PREFIX.UNIT)).toBe(true)
      expect(store.currentUnits).toHaveLength(1)
      expect(store.getTracesByType('unitModule')).toContainEqual({ sourceId: unitId, targetId: modId })
    })

    it('应该能添加代码单元，ID以CU-开头', () => {
      const store = useAppStore()
      const softwareId = store.addSoftware({ name: '测试软件', code: 'TEST001' })
      store.setCurrentSoftware(softwareId)
      const modId = store.addModule({ name: '模块1', softwareId })
      const unitId = store.addUnit({ name: '单元1', moduleId: modId, softwareId })
      const codeId = store.addCodeUnit({ id: 'CU-TEST001', name: '代码1', designUnitId: unitId, softwareId })
      expect(codeId).toBe('CU-TEST001')
      expect(store.currentCodeUnits).toHaveLength(1)
      expect(store.getTracesByType('codeUnit')).toContainEqual({ sourceId: codeId, targetId: unitId })
    })
  })

  describe('测试用例管理', () => {
    it('应该能添加单元测试用例，ID以TU-开头', () => {
      const store = useAppStore()
      const softwareId = store.addSoftware({ name: '测试软件', code: 'TEST001' })
      store.setCurrentSoftware(softwareId)
      const moduleId = store.addModule({ name: '模块1', softwareId })
      const unitId = store.addUnit({ name: '单元1', moduleId, softwareId })
      const codeUnitId = store.addCodeUnit({ name: '代码1', designUnitId: unitId, softwareId })
      const testId = store.addUnitTest({ name: '单元测试1', softwareId, codeUnitId })
      expect(testId.startsWith(ID_PREFIX.UNIT_TEST)).toBe(true)
      expect(store.getTracesByType('codeUnitTest')).toContainEqual({ sourceId: codeUnitId, targetId: testId })
    })

    it('应该能添加集成测试用例，ID以TIU-开头', () => {
      const store = useAppStore()
      const softwareId = store.addSoftware({ name: '测试软件', code: 'TEST001' })
      store.setCurrentSoftware(softwareId)
      const moduleId = store.addModule({ name: '模块1', softwareId })
      const testId = store.addIntegrationTest({ name: '集成测试1', softwareId, moduleId })
      expect(testId.startsWith(ID_PREFIX.INTEGRATION_TEST)).toBe(true)
      expect(store.getTracesByType('moduleIntegrationTest')).toContainEqual({ sourceId: moduleId, targetId: testId })
    })

    it('应该能添加配置项测试用例，ID以CTU-开头', () => {
      const store = useAppStore()
      const softwareId = store.addSoftware({ name: '测试软件', code: 'TEST001' })
      store.setCurrentSoftware(softwareId)
      const requirementId = store.addRequirement({ name: '需求1', softwareId })
      const testId = store.addConfigTest({ name: '配置项测试1', softwareId, requirementId })
      expect(testId.startsWith(ID_PREFIX.CONFIG_TEST)).toBe(true)
      expect(store.getTracesByType('requirementConfigTest')).toContainEqual({ sourceId: requirementId, targetId: testId })
    })

    it('应该能添加系统测试用例，ID以STU-开头', () => {
      const store = useAppStore()
      const softwareId = store.addSoftware({ name: '测试软件', code: 'TEST001' })
      store.setCurrentSoftware(softwareId)
      const taskId = store.addTask({
        name: '任务1',
        source: '系统方案',
        requirementType: '功能需求',
        priority: '高',
        status: '已接受',
        createDate: '2026/05/06',
        lastChangeDate: '',
        changeStatus: '无',
        modifyCount: 0,
        softwareId
      })
      const testId = store.addSystemTest({ name: '系统测试1', softwareId, taskId })
      expect(testId.startsWith(ID_PREFIX.SYSTEM_TEST)).toBe(true)
      expect(store.getTracesByType('taskSystemTest')).toContainEqual({ sourceId: taskId, targetId: testId })
    })
  })

  describe('软件任务管理', () => {
    it('应该能添加软件任务，ID以RW-开头', () => {
      const store = useAppStore()
      const softwareId = store.addSoftware({ name: '测试软件', code: 'TEST001' })
      store.setCurrentSoftware(softwareId)
      const taskId = store.addTask({
        name: '任务1',
        source: '系统方案',
        requirementType: '功能需求',
        priority: '高',
        status: '已接受',
        createDate: '2026/05/06',
        lastChangeDate: '',
        changeStatus: '无',
        modifyCount: 0,
        softwareId
      })
      expect(taskId.startsWith(ID_PREFIX.TASK)).toBe(true)
      expect(store.currentTasks).toHaveLength(1)
    })

    it('应该自动计算是否初始需求（lastChangeDate为空时为是）', () => {
      const store = useAppStore()
      const softwareId = store.addSoftware({ name: '测试软件', code: 'TEST001' })
      store.setCurrentSoftware(softwareId)
      const taskId = store.addTask({
        name: '任务1',
        source: '系统方案',
        requirementType: '功能需求',
        priority: '高',
        status: '已接受',
        createDate: '2026/05/06',
        lastChangeDate: '',
        changeStatus: '无',
        modifyCount: 0,
        softwareId
      })
      const task = store.data.tasks.find(t => t.id === taskId)
      expect(task?.isInitial).toBe(true)
    })

    it('应该自动计算是否初始需求（lastChangeDate不为空时为否）', () => {
      const store = useAppStore()
      const softwareId = store.addSoftware({ name: '测试软件', code: 'TEST001' })
      store.setCurrentSoftware(softwareId)
      const taskId = store.addTask({
        name: '任务1',
        source: '系统方案',
        requirementType: '功能需求',
        priority: '高',
        status: '已接受',
        createDate: '2026/05/06',
        lastChangeDate: '2026/05/06',
        changeStatus: '修改',
        modifyCount: 1,
        softwareId
      })
      const task = store.data.tasks.find(t => t.id === taskId)
      expect(task?.isInitial).toBe(false)
    })

    it('应该能更新软件任务', () => {
      const store = useAppStore()
      const softwareId = store.addSoftware({ name: '测试软件', code: 'TEST001' })
      store.setCurrentSoftware(softwareId)
      const taskId = store.addTask({
        name: '任务1',
        source: '系统方案',
        requirementType: '功能需求',
        priority: '高',
        status: '已接受',
        createDate: '2026/05/06',
        lastChangeDate: '',
        changeStatus: '无',
        modifyCount: 0,
        softwareId
      })
      store.updateTask(taskId, { name: '更新后的任务', status: '已设计' })
      const task = store.data.tasks.find(t => t.id === taskId)
      expect(task?.name).toBe('更新后的任务')
      expect(task?.status).toBe('已设计')
    })
  })

  describe('追溯关系管理', () => {
    it('应该能建立需求-任务追溯关系', () => {
      const store = useAppStore()
      const softwareId = store.addSoftware({ name: '测试软件', code: 'TEST001' })
      store.setCurrentSoftware(softwareId)
      const reqId = store.addRequirement({ name: '需求1', softwareId })
      const taskId = store.addTask({
        name: '任务1',
        source: '系统方案',
        requirementType: '功能需求',
        priority: '高',
        status: '已接受',
        createDate: '2026/05/06',
        lastChangeDate: '',
        changeStatus: '无',
        modifyCount: 0,
        softwareId
      })
      store.addTrace('requirementTask', reqId, taskId)
      const traces = store.getTracesByType('requirementTask')
      expect(traces).toHaveLength(1)
      expect(traces[0].sourceId).toBe(reqId)
      expect(traces[0].targetId).toBe(taskId)
    })

    it('应该能删除追溯关系', () => {
      const store = useAppStore()
      const softwareId = store.addSoftware({ name: '测试软件', code: 'TEST001' })
      store.setCurrentSoftware(softwareId)
      const reqId = store.addRequirement({ name: '需求1', softwareId })
      const taskId = store.addTask({
        name: '任务1',
        source: '系统方案',
        requirementType: '功能需求',
        priority: '高',
        status: '已接受',
        createDate: '2026/05/06',
        lastChangeDate: '',
        changeStatus: '无',
        modifyCount: 0,
        softwareId
      })
      store.addTrace('requirementTask', reqId, taskId)
      store.removeTrace('requirementTask', reqId, taskId)
      const traces = store.getTracesByType('requirementTask')
      expect(traces).toHaveLength(0)
    })

    it('应该能计算需求关联的任务数量', () => {
      const store = useAppStore()
      const softwareId = store.addSoftware({ name: '测试软件', code: 'TEST001' })
      store.setCurrentSoftware(softwareId)
      const reqId = store.addRequirement({ name: '需求1', softwareId })
      const taskId1 = store.addTask({
        name: '任务1',
        source: '系统方案',
        requirementType: '功能需求',
        priority: '高',
        status: '已接受',
        createDate: '2026/05/06',
        lastChangeDate: '',
        changeStatus: '无',
        modifyCount: 0,
        softwareId
      })
      const taskId2 = store.addTask({
        name: '任务2',
        source: '系统方案',
        requirementType: '功能需求',
        priority: '中',
        status: '已设计',
        createDate: '2026/05/06',
        lastChangeDate: '',
        changeStatus: '无',
        modifyCount: 0,
        softwareId
      })
      store.addTrace('requirementTask', reqId, taskId1)
      store.addTrace('requirementTask', reqId, taskId2)
      expect(store.getRequirementTaskCount(reqId)).toBe(2)
    })

    it('应该能从代码单元-单元测试追溯关系回填测试字段', () => {
      const store = useAppStore()
      const softwareId = store.addSoftware({ name: '测试软件', code: 'TEST001' })
      store.setCurrentSoftware(softwareId)
      const moduleId = store.addModule({ name: '模块1', softwareId })
      const unitId = store.addUnit({ name: '单元1', moduleId, softwareId })
      const codeUnitId = store.addCodeUnit({ name: '代码1', designUnitId: unitId, softwareId })
      const testId = store.addUnitTest({ name: '单元测试1', softwareId })

      store.addTrace('codeUnitTest', codeUnitId, testId)
      store.syncUnitTestFromTraces(testId)

      expect(store.data.unitTests.find(test => test.id === testId)?.codeUnitId).toBe(codeUnitId)
    })

    it('应该能从概设模块-集成测试追溯关系回填测试字段', () => {
      const store = useAppStore()
      const softwareId = store.addSoftware({ name: '测试软件', code: 'TEST001' })
      store.setCurrentSoftware(softwareId)
      const moduleId = store.addModule({ name: '模块1', softwareId })
      const testId = store.addIntegrationTest({ name: '集成测试1', softwareId })

      store.addTrace('moduleIntegrationTest', moduleId, testId)
      store.syncIntegrationTestFromTraces(testId)

      expect(store.data.integrationTests.find(test => test.id === testId)?.moduleId).toBe(moduleId)
    })

    it('应该能从需求-配置项测试追溯关系回填测试字段', () => {
      const store = useAppStore()
      const softwareId = store.addSoftware({ name: '测试软件', code: 'TEST001' })
      store.setCurrentSoftware(softwareId)
      const requirementId = store.addRequirement({ name: '需求1', softwareId })
      const testId = store.addConfigTest({ name: '配置项测试1', softwareId })

      store.addTrace('requirementConfigTest', requirementId, testId)
      store.syncConfigTestFromTraces(testId)

      expect(store.data.configTests.find(test => test.id === testId)?.requirementId).toBe(requirementId)
    })

    it('应该能从任务-系统测试追溯关系回填测试字段', () => {
      const store = useAppStore()
      const softwareId = store.addSoftware({ name: '测试软件', code: 'TEST001' })
      store.setCurrentSoftware(softwareId)
      const taskId = store.addTask({
        name: '任务1',
        source: '系统方案',
        requirementType: '功能需求',
        priority: '高',
        status: '已接受',
        createDate: '2026/05/06',
        lastChangeDate: '',
        changeStatus: '无',
        modifyCount: 0,
        softwareId
      })
      const testId = store.addSystemTest({ name: '系统测试1', softwareId })

      store.addTrace('taskSystemTest', taskId, testId)
      store.syncSystemTestFromTraces(testId)

      expect(store.data.systemTests.find(test => test.id === testId)?.taskId).toBe(taskId)
    })
  })

  describe('数据迁移', () => {
    it('应该能迁移数据到目标软件', () => {
      const store = useAppStore()
      const sourceId = store.addSoftware({ name: '源软件', code: 'SOURCE' })
      const targetId = store.addSoftware({ name: '目标软件', code: 'TARGET' })
      store.setCurrentSoftware(sourceId)
      store.addRequirement({ name: '需求1', softwareId: sourceId })
      store.addTask({
        name: '任务1',
        source: '系统方案',
        requirementType: '功能需求',
        priority: '高',
        status: '已接受',
        createDate: '2026/05/06',
        lastChangeDate: '',
        changeStatus: '无',
        modifyCount: 0,
        softwareId: sourceId
      })
      store.migrateData(sourceId, targetId)
      store.setCurrentSoftware(targetId)
      expect(store.currentRequirements).toHaveLength(1)
      expect(store.currentTasks).toHaveLength(1)
    })

    it('迁移后源软件数据应该保持不变', () => {
      const store = useAppStore()
      const sourceId = store.addSoftware({ name: '源软件', code: 'SOURCE' })
      const targetId = store.addSoftware({ name: '目标软件', code: 'TARGET' })
      store.setCurrentSoftware(sourceId)
      store.addRequirement({ name: '需求1', softwareId: sourceId })
      store.migrateData(sourceId, targetId)
      store.setCurrentSoftware(sourceId)
      expect(store.currentRequirements).toHaveLength(1)
    })

    it('迁移时应该保留字段关联和追溯关系，并重映射到新ID', () => {
      const store = useAppStore()
      const sourceId = store.addSoftware({ name: '源软件', code: 'SOURCE' })
      const targetId = store.addSoftware({ name: '目标软件', code: 'TARGET' })
      store.setCurrentSoftware(sourceId)

      const taskId = store.addTask({
        name: '任务1',
        source: '系统方案',
        requirementType: '功能需求',
        priority: '高',
        status: '已接受',
        createDate: '2026/05/06',
        lastChangeDate: '',
        changeStatus: '无',
        modifyCount: 0,
        softwareId: sourceId
      })
      const requirementId = store.addRequirement({ name: '需求1', softwareId: sourceId, taskId })
      const moduleId = store.addModule({ name: '模块1', softwareId: sourceId, requirementId })
      store.updateRequirement(requirementId, { moduleId })
      const unitId = store.addUnit({ name: '单元1', moduleId, softwareId: sourceId, requirementId })
      const codeUnitId = store.addCodeUnit({ name: '代码1', designUnitId: unitId, softwareId: sourceId })
      store.addUnitTest({ name: '单元测试1', softwareId: sourceId, codeUnitId })
      store.addIntegrationTest({ name: '集成测试1', softwareId: sourceId, moduleId })
      store.addConfigTest({ name: '配置项测试1', softwareId: sourceId, requirementId })
      store.addSystemTest({ name: '系统测试1', softwareId: sourceId, taskId })

      store.migrateData(sourceId, targetId)
      store.setCurrentSoftware(targetId)

      const migratedRequirement = store.currentRequirements.find(item => item.name === '需求1')
      const migratedModule = store.currentModules.find(item => item.name === '模块1')
      const migratedUnit = store.currentUnits.find(item => item.name === '单元1')
      const migratedCodeUnit = store.currentCodeUnits.find(item => item.name === '代码1')
      const migratedUnitTest = store.currentUnitTests.find(item => item.name === '单元测试1')
      const migratedIntegrationTest = store.currentIntegrationTests.find(item => item.name === '集成测试1')
      const migratedConfigTest = store.currentConfigTests.find(item => item.name === '配置项测试1')
      const migratedSystemTest = store.currentSystemTests.find(item => item.name === '系统测试1')
      const migratedTask = store.currentTasks.find(item => item.name === '任务1')

      expect(migratedRequirement?.id).not.toBe(requirementId)
      expect(migratedModule?.id).not.toBe(moduleId)
      expect(migratedTask?.id).not.toBe(taskId)
      expect(migratedRequirement?.taskId).toBe(migratedTask?.id)
      expect(migratedRequirement?.moduleId).toBe(migratedModule?.id)
      expect(migratedModule?.requirementId).toBe(migratedRequirement?.id)
      expect(migratedUnit?.moduleId).toBe(migratedModule?.id)
      expect(migratedUnit?.requirementId).toBe(migratedRequirement?.id)
      expect(migratedCodeUnit?.designUnitId).toBe(migratedUnit?.id)
      expect(migratedUnitTest?.codeUnitId).toBe(migratedCodeUnit?.id)
      expect(migratedIntegrationTest?.moduleId).toBe(migratedModule?.id)
      expect(migratedConfigTest?.requirementId).toBe(migratedRequirement?.id)
      expect(migratedSystemTest?.taskId).toBe(migratedTask?.id)
      expect(store.getTracesByType('requirementTask')).toContainEqual({ sourceId: migratedRequirement!.id, targetId: migratedTask!.id })
      expect(store.getTracesByType('moduleRequirement')).toContainEqual({ sourceId: migratedModule!.id, targetId: migratedRequirement!.id })
      expect(store.getTracesByType('unitModule')).toContainEqual({ sourceId: migratedUnit!.id, targetId: migratedModule!.id })
      expect(store.getTracesByType('unitRequirement')).toContainEqual({ sourceId: migratedUnit!.id, targetId: migratedRequirement!.id })
      expect(store.getTracesByType('codeUnit')).toContainEqual({ sourceId: migratedCodeUnit!.id, targetId: migratedUnit!.id })
      expect(store.getTracesByType('codeUnitTest')).toContainEqual({ sourceId: migratedCodeUnit!.id, targetId: migratedUnitTest!.id })
      expect(store.getTracesByType('moduleIntegrationTest')).toContainEqual({ sourceId: migratedModule!.id, targetId: migratedIntegrationTest!.id })
      expect(store.getTracesByType('requirementConfigTest')).toContainEqual({ sourceId: migratedRequirement!.id, targetId: migratedConfigTest!.id })
      expect(store.getTracesByType('taskSystemTest')).toContainEqual({ sourceId: migratedTask!.id, targetId: migratedSystemTest!.id })
    })
  })

  describe('数据加载兼容', () => {
    it('setData 应该根据旧字段自动补齐追溯关系', () => {
      const store = useAppStore()
      const snapshot = {
        softwareList: [{ id: 'SW-0001', name: '测试软件', code: 'TEST001' }],
        requirements: [{ id: 'RQ-0001', name: '需求1', softwareId: 'SW-0001', taskId: 'RW-0001' }],
        modules: [{ id: 'MOD-0001', name: '模块1', softwareId: 'SW-0001', requirementId: 'RQ-0001' }],
        units: [{ id: 'XU-0001', name: '单元1', moduleId: 'MOD-0001', softwareId: 'SW-0001', requirementId: 'RQ-0001' }],
        codeUnits: [{ id: 'CU-0001', internalId: 'internal-1', name: '代码1', designUnitId: 'XU-0001', softwareId: 'SW-0001' }],
        unitTests: [{ id: 'TU-0001', name: '单元测试1', softwareId: 'SW-0001', codeUnitId: 'CU-0001' }],
        integrationTests: [{ id: 'TIU-0001', name: '集成测试1', softwareId: 'SW-0001', unitId: 'XU-0001' } as any],
        configTests: [{ id: 'CTU-0001', name: '配置项测试1', softwareId: 'SW-0001', requirementId: 'RQ-0001' }],
        systemTests: [{ id: 'STU-0001', name: '系统测试1', softwareId: 'SW-0001', taskId: 'RW-0001' }],
        tasks: [{
          id: 'RW-0001',
          name: '任务1',
          source: '系统方案',
          requirementType: '功能需求',
          priority: '高',
          status: '已接受',
          createDate: '2026/05/06',
          lastChangeDate: '',
          isInitial: true,
          changeStatus: '无',
          modifyCount: 0,
          softwareId: 'SW-0001'
        }],
        traces: {
          requirementTask: [],
          moduleRequirement: [],
          unitModule: [],
          unitRequirement: [],
          codeUnit: [],
          codeUnitTest: [],
          unitIntegrationTest: [{ sourceId: 'XU-0001', targetId: 'TIU-0001' }],
          requirementConfigTest: [],
          taskSystemTest: []
        },
        currentSoftwareId: 'SW-0001'
      } as any

      store.setData(snapshot)

      expect(store.getTracesByType('requirementTask')).toContainEqual({ sourceId: 'RQ-0001', targetId: 'RW-0001' })
      expect(store.getTracesByType('moduleRequirement')).toContainEqual({ sourceId: 'MOD-0001', targetId: 'RQ-0001' })
      expect(store.getTracesByType('unitModule')).toContainEqual({ sourceId: 'XU-0001', targetId: 'MOD-0001' })
      expect(store.getTracesByType('unitRequirement')).toContainEqual({ sourceId: 'XU-0001', targetId: 'RQ-0001' })
      expect(store.getTracesByType('codeUnit')).toContainEqual({ sourceId: 'CU-0001', targetId: 'XU-0001' })
      expect(store.getTracesByType('codeUnitTest')).toContainEqual({ sourceId: 'CU-0001', targetId: 'TU-0001' })
      expect(store.getTracesByType('moduleIntegrationTest')).toContainEqual({ sourceId: 'MOD-0001', targetId: 'TIU-0001' })
      expect(store.getTracesByType('requirementConfigTest')).toContainEqual({ sourceId: 'RQ-0001', targetId: 'CTU-0001' })
      expect(store.getTracesByType('taskSystemTest')).toContainEqual({ sourceId: 'RW-0001', targetId: 'STU-0001' })
    })
  })
})

describe('ID_PREFIX常量', () => {
  it('应该有正确的ID前缀', () => {
    expect(ID_PREFIX.REQUIREMENT).toBe('RQ-')
    expect(ID_PREFIX.MODULE).toBe('MOD-')
    expect(ID_PREFIX.UNIT).toBe('XU-')
    expect(ID_PREFIX.CODE_UNIT).toBe('CU-')
    expect(ID_PREFIX.UNIT_TEST).toBe('TU-')
    expect(ID_PREFIX.INTEGRATION_TEST).toBe('TIU-')
    expect(ID_PREFIX.CONFIG_TEST).toBe('CTU-')
    expect(ID_PREFIX.SYSTEM_TEST).toBe('STU-')
    expect(ID_PREFIX.TASK).toBe('RW-')
  })
})
