import type { Ref } from 'vue'
import type { AppData } from '@/types'

export type AppStoreDataRef = Ref<AppData>

export const defaultData: AppData = {
  softwareList: [
    { id: 'SW-001', name: '订单管理系统', code: 'OMS', owner: '张三' }
  ],
  requirements: [
    { id: 'RQ-0001', name: '用户登录功能', softwareId: 'SW-001', taskIds: ['RW-0001'] },
    { id: 'RQ-0002', name: '订单查询功能', softwareId: 'SW-001', taskIds: ['RW-0001'] },
    { id: 'RQ-0003', name: '订单创建功能', softwareId: 'SW-001', taskIds: ['RW-0002'] },
    { id: 'RQ-0004', name: '订单修改功能', softwareId: 'SW-001', taskIds: ['RW-0002'] },
    { id: 'RQ-0005', name: '订单删除功能', softwareId: 'SW-001' }
  ],
  modules: [
    { id: 'MOD-001', name: '用户管理模块', softwareId: 'SW-001', requirementIds: ['RQ-0001'] },
    { id: 'MOD-002', name: '订单管理模块', softwareId: 'SW-001', requirementIds: ['RQ-0002'] },
    { id: 'MOD-003', name: '报表统计模块', softwareId: 'SW-001', requirementIds: ['RQ-0003'] }
  ],
  units: [
    { id: 'XU-001', name: '登录验证单元', softwareId: 'SW-001', moduleIds: ['MOD-001'], requirementId: 'RQ-0001' },
    { id: 'XU-002', name: '用户信息管理单元', softwareId: 'SW-001', moduleIds: ['MOD-001'], requirementId: 'RQ-0001' },
    { id: 'XU-003', name: '订单查询单元', softwareId: 'SW-001', moduleIds: ['MOD-002'], requirementId: 'RQ-0002' },
    { id: 'XU-004', name: '订单创建单元', softwareId: 'SW-001', moduleIds: ['MOD-002'], requirementId: 'RQ-0003' },
    { id: 'XU-005', name: '数据统计单元', softwareId: 'SW-001', moduleIds: ['MOD-003'] }
  ],
  codeUnits: [
    { id: 'CU-001', name: 'LoginController', softwareId: 'SW-001', designUnitId: 'XU-001', internalId: 'internal-cu-001' },
    { id: 'CU-002', name: 'UserService', softwareId: 'SW-001', designUnitId: 'XU-002', internalId: 'internal-cu-002' },
    { id: 'CU-003', name: 'OrderQueryDao', softwareId: 'SW-001', designUnitId: 'XU-003', internalId: 'internal-cu-003' },
    { id: 'CU-004', name: 'OrderCreateService', softwareId: 'SW-001', designUnitId: 'XU-004', internalId: 'internal-cu-004' },
    { id: 'CU-005', name: 'StatisticsUtil', softwareId: 'SW-001', designUnitId: 'XU-005', internalId: 'internal-cu-005' }
  ],
  unitTests: [
    { id: 'TU-001', name: '登录验证测试', softwareId: 'SW-001' },
    { id: 'TU-002', name: '用户信息测试', softwareId: 'SW-001' },
    { id: 'TU-003', name: '订单查询测试', softwareId: 'SW-001' }
  ],
  integrationTests: [
    { id: 'TIU-001', name: '用户模块集成测试', softwareId: 'SW-001', moduleIds: ['MOD-001'] },
    { id: 'TIU-002', name: '订单模块集成测试', softwareId: 'SW-001', moduleIds: ['MOD-002'] }
  ],
  configTests: [
    { id: 'CTU-001', name: '数据库配置测试', softwareId: 'SW-001' },
    { id: 'CTU-002', name: '缓存配置测试', softwareId: 'SW-001' }
  ],
  systemTests: [
    { id: 'STU-001', name: '用户登录系统测试', softwareId: 'SW-001' },
    { id: 'STU-002', name: '订单管理全流程测试', softwareId: 'SW-001' }
  ],
  tasks: [
    { id: 'RW-0001', name: '用户模块开发', softwareId: 'SW-001', source: '系统方案', requirementType: '功能需求', priority: '高', status: '已设计', createDate: '2024-01-01', lastChangeDate: '2024-01-15', isInitial: true, changeStatus: '无', modifyCount: 0 },
    { id: 'RW-0002', name: '订单模块开发', softwareId: 'SW-001', source: '系统方案', requirementType: '功能需求', priority: '高', status: '已接受', createDate: '2024-01-01', lastChangeDate: '2024-01-10', isInitial: true, changeStatus: '无', modifyCount: 0 },
    { id: 'RW-0003', name: '报表模块开发', softwareId: 'SW-001', source: '上级系统', requirementType: '功能需求', priority: '中', status: '已接受', createDate: '2024-01-01', lastChangeDate: '2024-01-05', isInitial: true, changeStatus: '无', modifyCount: 0 }
  ],
  traces: {
    requirementTask: [
      { sourceId: 'RQ-0001', targetId: 'RW-0001' },
      { sourceId: 'RQ-0002', targetId: 'RW-0001' },
      { sourceId: 'RQ-0003', targetId: 'RW-0002' },
      { sourceId: 'RQ-0004', targetId: 'RW-0002' }
    ],
    moduleRequirement: [
      { sourceId: 'MOD-001', targetId: 'RQ-0001' },
      { sourceId: 'MOD-002', targetId: 'RQ-0002' },
      { sourceId: 'MOD-003', targetId: 'RQ-0003' }
    ],
    unitModule: [
      { sourceId: 'XU-001', targetId: 'MOD-001' },
      { sourceId: 'XU-002', targetId: 'MOD-001' },
      { sourceId: 'XU-003', targetId: 'MOD-002' },
      { sourceId: 'XU-004', targetId: 'MOD-002' },
      { sourceId: 'XU-005', targetId: 'MOD-003' }
    ],
    unitRequirement: [
      { sourceId: 'XU-001', targetId: 'RQ-0001' },
      { sourceId: 'XU-002', targetId: 'RQ-0001' },
      { sourceId: 'XU-003', targetId: 'RQ-0002' },
      { sourceId: 'XU-004', targetId: 'RQ-0003' }
    ],
    codeUnit: [
      { sourceId: 'CU-001', targetId: 'XU-001' },
      { sourceId: 'CU-002', targetId: 'XU-002' },
      { sourceId: 'CU-003', targetId: 'XU-003' },
      { sourceId: 'CU-004', targetId: 'XU-004' },
      { sourceId: 'CU-005', targetId: 'XU-005' }
    ],
    codeUnitTest: [
      { sourceId: 'CU-001', targetId: 'TU-001' },
      { sourceId: 'CU-002', targetId: 'TU-002' },
      { sourceId: 'CU-003', targetId: 'TU-003' }
    ],
    moduleIntegrationTest: [
      { sourceId: 'MOD-001', targetId: 'TIU-001' },
      { sourceId: 'MOD-002', targetId: 'TIU-002' }
    ],
    requirementConfigTest: [
      { sourceId: 'RQ-0001', targetId: 'CTU-001' },
      { sourceId: 'RQ-0002', targetId: 'CTU-002' }
    ],
    taskSystemTest: [
      { sourceId: 'RW-0001', targetId: 'STU-001' },
      { sourceId: 'RW-0002', targetId: 'STU-002' }
    ]
  },
  currentSoftwareId: 'SW-001'
}

export function cloneDefaultData(): AppData {
  return JSON.parse(JSON.stringify(defaultData))
}

export function getItemsByPrefix(data: AppData, prefix: string): any[] {
  switch (prefix) {
    case 'RQ-': return data.requirements
    case 'MOD-': return data.modules
    case 'XU-': return data.units
    case 'CU-': return data.codeUnits
    case 'TU-': return data.unitTests
    case 'TIU-': return data.integrationTests
    case 'CTU-': return data.configTests
    case 'STU-': return data.systemTests
    case 'RW-': return data.tasks
    default: return []
  }
}
