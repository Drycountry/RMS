<template>
  <div class="modules-view page-shell">
    <div class="workspace-toolbar">
      <div class="workspace-toolbar__title">
        <h2 class="workspace-toolbar__headline">概设模块</h2>
      </div>
      <div class="workspace-toolbar__actions">
        <el-button type="primary" @click="showAddDialog" :disabled="!currentSoftwareId">新增</el-button>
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
      <div class="table-surface">
          <el-table :data="modules" table-layout="auto" :fit="false" border style="width: max-content; min-width: 100%">
            <el-table-column prop="id" label="ID" />
            <el-table-column label="模块名称">
              <template #default="scope">
                <div class="name-cell">
                  <span>{{ scope.row.name }}</span>
                  <el-tag size="small" type="info">{{ getRequirementIds(scope.row).length }}个需求</el-tag>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="关联需求">
              <template #default="scope">
                <div v-if="getRequirementIds(scope.row).length === 0">-</div>
                <div v-for="reqId in getRequirementIds(scope.row)" :key="reqId">
                  {{ getRequirementName(reqId) }}
                </div>
              </template>
            </el-table-column>
            <el-table-column label="操作">
              <template #default="scope">
                <el-button size="small" @click="editItem(scope.row)">编辑</el-button>
                <el-button size="small" type="danger" @click="deleteItem(scope.row)">删除</el-button>
              </template>
            </el-table-column>
          </el-table>
      </div>
    </template>

    <el-dialog v-model="dialogVisible" :title="dialogTitle" width="620px" :show-close="false">
      <el-form :model="form" :rules="rules" ref="formRef" label-width="80px">
        <el-form-item label="ID" v-if="isEdit && form.id">
          <el-input v-model="form.id" disabled />
        </el-form-item>
        <el-form-item label="名称" prop="name">
          <el-input v-model="form.name" placeholder="请输入名称" />
        </el-form-item>
        <el-form-item label="关联需求">
          <el-select v-model="form.requirementIds" placeholder="请选择需求" multiple clearable collapse-tags>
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
const requirements = computed(() => data.value.requirements.filter(r => r.softwareId === data.value.currentSoftwareId))

const dialogVisible = ref(false)
const isEdit = ref(false)
const editingId = ref('')
const formRef = ref()

const form = ref({
  id: '',
  name: '',
  requirementIds: [] as string[]
})

const rules = {
  name: [{ required: true, message: '请输入名称', trigger: 'blur' }]
}

const dialogTitle = computed(() => isEdit.value ? '编辑模块' : '新增模块')

function showAddDialog() {
  isEdit.value = false
  form.value = { id: '', name: '', requirementIds: [] }
  dialogVisible.value = true
}

function editItem(row: any) {
  isEdit.value = true
  editingId.value = row.id
  form.value = { id: row.id, name: row.name, requirementIds: [...getRequirementIds(row)] }
  dialogVisible.value = true
}

function getRequirementIds(row: any): string[] {
  const ids = row.requirementIds || data.value.traces.moduleRequirement
    .filter(t => t.sourceId === row.id)
    .map(t => t.targetId)
  return ids.sort()
}

async function handleSubmit() {
  if (!formRef.value) return
  await formRef.value.validate()

  const softwareId = data.value.currentSoftwareId!

  if (isEdit.value) {
    store.updateModule(editingId.value, { name: form.value.name, requirementIds: form.value.requirementIds.length > 0 ? form.value.requirementIds : undefined })
  } else {
    store.addModule({ name: form.value.name, softwareId, requirementIds: form.value.requirementIds.length > 0 ? form.value.requirementIds : undefined })
  }

  ElMessage.success(isEdit.value ? '更新成功' : '添加成功')
  dialogVisible.value = false
}

function deleteItem(row: any) {
  ElMessageBox.confirm('确定要删除吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    store.deleteModule(row.id)
    ElMessage.success('删除成功')
  }).catch(() => {})
}

function getRequirementName(requirementId: string): string {
  const req = requirements.value.find(r => r.id === requirementId)
  return req ? `${req.id} ${req.name}` : requirementId
}
</script>

<style scoped>
</style>
