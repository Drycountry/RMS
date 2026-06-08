export interface Software {
  id: string
  name: string
  code: string
  owner?: string
}

export interface SoftwareRequirement {
  id: string
  name: string
  softwareId: string
  taskIds?: string[]
  moduleId?: string
}

export interface DesignModule {
  id: string
  name: string
  softwareId: string
  requirementIds?: string[]
}

export interface DesignUnit {
  id: string
  name: string
  moduleIds?: string[]
  softwareId: string
  requirementId?: string
}

export interface CodeUnit {
  id: string
  internalId: string
  name: string
  designUnitId: string
  softwareId: string
}

export interface UnitTest {
  id: string
  name: string
  softwareId: string
  codeUnitId?: string
}

export interface IntegrationTest {
  id: string
  name: string
  softwareId: string
  moduleIds?: string[]
}

export interface ConfigTest {
  id: string
  name: string
  softwareId: string
  requirementId?: string
}

export interface SystemTest {
  id: string
  name: string
  softwareId: string
  taskId?: string
}

export type TaskSource = '系统方案' | '上级系统' | '内部分解'
export type RequirementType = '功能需求' | '非功能性需求'
export type Priority = '高' | '中' | '低'
export type ImplementationStatus = '已接受' | '已设计' | '已实现' | '已验证'
export type ChangeStatus = '无' | '新增' | '删除' | '修改'

export interface SoftwareTask {
  id: string
  name: string
  source: TaskSource
  requirementType: RequirementType
  priority: Priority
  status: ImplementationStatus
  createDate: string
  lastChangeDate: string
  isInitial: boolean
  changeStatus: ChangeStatus
  modifyCount: number
  softwareId: string
}

export interface TraceRelation {
  sourceId: string
  targetId: string
}

export interface TraceRelations {
  requirementTask: TraceRelation[]
  moduleRequirement: TraceRelation[]
  unitModule: TraceRelation[]
  unitRequirement: TraceRelation[]
  codeUnit: TraceRelation[]
  codeUnitTest: TraceRelation[]
  moduleIntegrationTest: TraceRelation[]
  requirementConfigTest: TraceRelation[]
  taskSystemTest: TraceRelation[]
}

export interface AppData {
  softwareList: Software[]
  requirements: SoftwareRequirement[]
  modules: DesignModule[]
  units: DesignUnit[]
  codeUnits: CodeUnit[]
  unitTests: UnitTest[]
  integrationTests: IntegrationTest[]
  configTests: ConfigTest[]
  systemTests: SystemTest[]
  tasks: SoftwareTask[]
  traces: TraceRelations
  currentSoftwareId: string | null
}

export const ID_PREFIX = {
  REQUIREMENT: 'RQ-',
  MODULE: 'MOD-',
  UNIT: 'XU-',
  CODE_UNIT: 'CU-',
  UNIT_TEST: 'TU-',
  INTEGRATION_TEST: 'TIU-',
  CONFIG_TEST: 'CTU-',
  SYSTEM_TEST: 'STU-',
  TASK: 'RW-'
} as const

export const SOURCE_OPTIONS: TaskSource[] = ['系统方案', '上级系统', '内部分解']
export const REQUIREMENT_TYPE_OPTIONS: RequirementType[] = ['功能需求', '非功能性需求']
export const PRIORITY_OPTIONS: Priority[] = ['高', '中', '低']
export const STATUS_OPTIONS: ImplementationStatus[] = ['已接受', '已设计', '已实现', '已验证']
export const CHANGE_STATUS_OPTIONS: ChangeStatus[] = ['无', '新增', '删除', '修改']
