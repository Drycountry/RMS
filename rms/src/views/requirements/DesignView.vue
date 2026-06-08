<template>
  <div class="design-view page-shell">
    <div class="workspace-toolbar">
      <div class="workspace-toolbar__title">
        <h2 class="workspace-toolbar__headline">设计</h2>
      </div>
      <div class="workspace-toolbar__actions">
        <el-button type="primary" @click="handleAddByTab">新增</el-button>
      </div>
    </div>

    <el-alert
      v-if="!currentSoftwareId"
      title="请先选择软件"
      type="warning"
      :closable="false"
      show-icon
    />

    <template v-else>
      <div class="tabs-surface">
      <el-tabs v-model="activeTab">
        <el-tab-pane label="概设模块" name="modules">
          <div class="tab-pane-shell">
            <div class="table-surface">
              <el-table :data="modules" table-layout="auto" :fit="false" border style="width: max-content; min-width: 100%">
                <el-table-column prop="id" label="ID" />
                <el-table-column label="模块名称">
                  <template #default="scope">
                    <div class="name-cell">
                      <span>{{ scope.row.name }}</span>
                      <el-tag size="small" type="info">{{ getModuleRequirementIds(scope.row).length }}个需求</el-tag>
                    </div>
                  </template>
                </el-table-column>
                <el-table-column label="关联需求">
                  <template #default="scope">
                    <div v-if="getModuleRequirementIds(scope.row).length === 0">-</div>
                    <div v-for="reqId in getModuleRequirementIds(scope.row)" :key="reqId">
                      {{ getRequirementName(reqId) }}
                    </div>
                  </template>
                </el-table-column>
                <el-table-column label="操作">
                  <template #default="scope">
                    <el-button size="small" @click="editItem('module', scope.row)">编辑</el-button>
                    <el-button size="small" type="danger" @click="deleteItem('module', scope.row)">删除</el-button>
                  </template>
                </el-table-column>
              </el-table>
            </div>
          </div>
        </el-tab-pane>

        <el-tab-pane label="详设单元" name="units">
          <div class="tab-pane-shell">
            <div class="table-surface">
              <el-table :data="units" table-layout="auto" :fit="false" border style="width: max-content; min-width: 100%">
                <el-table-column prop="id" label="ID" />
                <el-table-column label="单元名称">
                  <template #default="scope">
                    <div class="name-cell">
                      <span>{{ scope.row.name }}</span>
                      <el-tag size="small" type="info">{{ getUnitModuleIds(scope.row).length }}个模块</el-tag>
                    </div>
                  </template>
                </el-table-column>
                <el-table-column label="关联概设模块">
                  <template #default="scope">
                    <div v-if="getUnitModuleIds(scope.row).length === 0">-</div>
                    <div v-for="modId in getUnitModuleIds(scope.row)" :key="modId">
                      {{ getModuleName(modId) }}
                    </div>
                  </template>
                </el-table-column>
                <el-table-column label="操作">
                  <template #default="scope">
                    <el-button size="small" @click="editItem('unit', scope.row)">编辑</el-button>
                    <el-button size="small" type="danger" @click="deleteItem('unit', scope.row)">删除</el-button>
                  </template>
                </el-table-column>
              </el-table>
            </div>
          </div>
        </el-tab-pane>
      </el-tabs>
      </div>
    </template>

    <el-dialog v-model="dialogVisible" :title="dialogTitle" width="620px" :show-close="false">
      <el-form :model="form" :rules="rules" ref="formRef" label-width="100px">
        <el-form-item label="ID" v-if="isEdit && form.id">
          <el-input v-model="form.id" disabled />
        </el-form-item>
        <el-form-item label="名称" prop="name">
          <el-input v-model="form.name" placeholder="请输入名称" />
        </el-form-item>
        <el-form-item label="关联需求" v-if="activeTab === 'modules' || editingType === 'module'">
          <el-select v-model="form.requirementIds" placeholder="请选择需求" multiple clearable collapse-tags>
            <el-option v-for="r in requirements" :key="r.id" :label="`${r.id} ${r.name}`" :value="r.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="关联概设模块" v-if="activeTab === 'units' || editingType === 'unit'">
          <el-select v-model="form.moduleIds" placeholder="请选择模块" multiple clearable collapse-tags>
            <el-option v-for="m in modules" :key="m.id" :label="`${m.id} ${m.name}`" :value="m.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="关联需求" v-if="activeTab === 'units' || editingType === 'unit'">
          <el-select v-model="form.unitRequirementId" placeholder="请选择需求" clearable>
            <el-option v-for="r in requirements" :key="r.id" :label="`${r.id} ${r.name}`" :value="r.id" />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useAppStore } from '@/stores/app'
import { storeToRefs } from 'pinia'
import { ElMessage, ElMessageBox } from 'element-plus'

const store = useAppStore()
const { data } = storeToRefs(store)

const currentSoftwareId = computed(() => data.value.currentSoftwareId)
const modules = computed(() => data.value.modules.filter(m => m.softwareId === data.value.currentSoftwareId))
const units = computed(() => data.value.units.filter(u => u.softwareId === data.value.currentSoftwareId))
const requirements = computed(() => data.value.requirements.filter(r => r.softwareId === data.value.currentSoftwareId))

const activeTab = ref('modules')
const dialogVisible = ref(false)
const isEdit = ref(false)
const editingId = ref('')
const editingType = ref('')
const formRef = ref()

const form = ref({
  id: '',
  name: '',
  moduleIds: [] as string[],
  designUnitId: '',
  requirementIds: [] as string[],
  unitRequirementId: ''
})

const rules = {
  name: [{ required: true, message: '请输入名称', trigger: 'blur' }]
}

const dialogTitle = computed(() => {
  const titles: Record<string, string> = {
    module: isEdit.value ? '编辑概设模块' : '新增概设模块',
    unit: isEdit.value ? '编辑详设单元' : '新增详设单元'
  }
  return titles[editingType.value] || '新增'
})

function getModuleName(moduleId: string): string {
  const mod = modules.value.find(m => m.id === moduleId)
  return mod ? `${mod.id} ${mod.name}` : moduleId
}

function getRequirementName(requirementId: string): string {
  const req = requirements.value.find(r => r.id === requirementId)
  return req ? `${req.id} ${req.name}` : requirementId
}

function getModuleRequirementIds(row: any): string[] {
  const ids = row.requirementIds || data.value.traces.moduleRequirement
    .filter(t => t.sourceId === row.id)
    .map(t => t.targetId)
  return ids.sort()
}

function getUnitModuleIds(row: any): string[] {
  const ids = row.moduleIds || data.value.traces.unitModule
    .filter(t => t.sourceId === row.id)
    .map(t => t.targetId)
  return ids.sort()
}

function handleAddByTab() {
  const typeMap: Record<string, string> = {
    modules: 'module',
    units: 'unit'
  }
  showAddDialog(typeMap[activeTab.value] || 'module')
}

function showAddDialog(type: string) {
  editingType.value = type
  isEdit.value = false
  form.value = { id: '', name: '', moduleIds: [], designUnitId: '', requirementIds: [], unitRequirementId: '' }
  dialogVisible.value = true
}

function editItem(type: string, row: any) {
  editingType.value = type
  isEdit.value = true
  editingId.value = row.id
  form.value = {
    id: row.id,
    name: row.name,
    moduleIds: type === 'unit' ? [...getUnitModuleIds(row)] : [],
    designUnitId: row.designUnitId || '',
    requirementIds: type === 'module' ? [...getModuleRequirementIds(row)] : [],
    unitRequirementId: row.requirementId || ''
  }
  dialogVisible.value = true
}

async function handleSubmit() {
  if (!formRef.value) return
  await formRef.value.validate()

  const softwareId = data.value.currentSoftwareId!

  if (editingType.value === 'module') {
    if (isEdit.value) {
      store.updateModule(editingId.value, { name: form.value.name, requirementIds: form.value.requirementIds.length > 0 ? form.value.requirementIds : undefined })
    } else {
      store.addModule({ name: form.value.name, softwareId, requirementIds: form.value.requirementIds.length > 0 ? form.value.requirementIds : undefined })
    }
  } else if (editingType.value === 'unit') {
    if (isEdit.value) {
      store.updateUnit(editingId.value, { name: form.value.name, moduleIds: form.value.moduleIds.length > 0 ? form.value.moduleIds : undefined, requirementId: form.value.unitRequirementId || undefined })
    } else {
      store.addUnit({ name: form.value.name, moduleIds: form.value.moduleIds.length > 0 ? form.value.moduleIds : undefined, softwareId, requirementId: form.value.unitRequirementId || undefined })
    }
  }

  ElMessage.success(isEdit.value ? '更新成功' : '添加成功')
  dialogVisible.value = false
}

function deleteItem(type: string, row: any) {
  ElMessageBox.confirm('确定要删除吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    if (type === 'module') store.deleteModule(row.id)
    else if (type === 'unit') store.deleteUnit(row.id)
    ElMessage.success('删除成功')
  }).catch(() => {})
}
</script>

<style scoped>
.tabs-surface {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
}

.tab-pane-shell {
  height: 100%;
  min-height: 0;
  display: flex;
  flex-direction: column;
}

:deep(.el-tabs) {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
}

:deep(.el-tabs__content) {
  flex: 1;
  min-height: 0;
  overflow: hidden;
}

:deep(.el-tab-pane) {
  height: 100%;
}
</style>
