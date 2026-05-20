<template>
  <div class="requirement-list page-shell">
    <div class="workspace-toolbar">
      <div class="workspace-toolbar__title">
        <h2 class="workspace-toolbar__headline">需求</h2>
      </div>
      <div class="workspace-toolbar__actions">
        <el-button type="primary" @click="handleAdd" :disabled="!currentSoftwareId">
          新增
        </el-button>
      </div>
    </div>

    <el-alert
      v-if="!currentSoftwareId"
      title="请先选择软件"
      type="warning"
      :closable="false"
      show-icon
    />

    <div v-else class="table-surface">
        <el-table :data="requirements" table-layout="auto" :fit="false" border style="width: max-content; min-width: 100%">
          <el-table-column label="ID">
            <template #default="scope">
              {{ getDisplayRequirementId(scope.row.id) }}
            </template>
          </el-table-column>
          <el-table-column prop="name" label="需求名称" />
          <el-table-column label="关联任务">
            <template #default="scope">
              <span>{{ getTaskName(scope.row.taskId) }}</span>
            </template>
          </el-table-column>
          <el-table-column label="操作">
            <template #default="scope">
              <el-button size="small" @click="handleEdit(scope.row)">编辑</el-button>
              <el-button size="small" type="danger" @click="handleDelete(scope.row)">删除</el-button>
            </template>
          </el-table-column>
        </el-table>
    </div>

    <el-dialog
      v-model="dialogVisible"
      :title="isEdit ? '编辑需求' : '新增需求'"
      width="500px"
    >
      <el-form :model="form" :rules="rules" ref="formRef" label-width="100px">
        <el-form-item label="需求ID" v-if="isEdit">
          <el-input :model-value="getDisplayRequirementId(form.id)" disabled />
        </el-form-item>
        <el-form-item label="需求名称" prop="name">
          <el-input v-model="form.name" placeholder="请输入需求名称" />
        </el-form-item>
        <el-form-item label="关联任务">
          <el-select v-model="form.taskId" placeholder="请选择任务" clearable>
            <el-option v-for="t in tasks" :key="t.id" :label="`${getDisplayTaskId(t.id)} - ${t.name}`" :value="t.id" />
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
import type { SoftwareRequirement } from '@/types'
import { getScopedDisplayId } from '@/utils/scopedIds'

const store = useAppStore()
const { data } = storeToRefs(store)

const currentSoftwareId = computed(() => data.value.currentSoftwareId)
const tasks = computed(() => data.value.tasks.filter(t => t.softwareId === data.value.currentSoftwareId))
const requirements = computed(() => currentRequirements.value)

const currentRequirements = computed(() =>
  data.value.requirements.filter(r => r.softwareId === data.value.currentSoftwareId)
)

const dialogVisible = ref(false)
const isEdit = ref(false)
const editingId = ref('')
const formRef = ref()

const form = ref({
  id: '',
  name: '',
  taskId: ''
})

const rules = {
  name: [{ required: true, message: '请输入需求名称', trigger: 'blur' }]
}

function handleAdd() {
  isEdit.value = false
  form.value = { id: '', name: '', taskId: '' }
  dialogVisible.value = true
}

function handleEdit(row: SoftwareRequirement) {
  isEdit.value = true
  editingId.value = row.id
  form.value = { id: row.id, name: row.name, taskId: row.taskId || '' }
  dialogVisible.value = true
}

function getTaskName(taskId?: string): string {
  if (!taskId) return '-'
  const task = tasks.value.find(t => t.id === taskId)
  return task ? `${getDisplayTaskId(task.id)} ${task.name}` : '-'
}

function getDisplayTaskId(taskId: string): string {
  return getScopedDisplayId(tasks.value, taskId, 'RW-')
}

function getDisplayRequirementId(requirementId: string): string {
  return getScopedDisplayId(requirements.value, requirementId, 'RQ-')
}

async function handleSubmit() {
  if (!formRef.value) return
  await formRef.value.validate()

  if (isEdit.value) {
    store.updateRequirement(editingId.value, { name: form.value.name, taskId: form.value.taskId || undefined })
    ElMessage.success('更新成功')
  } else {
    store.addRequirement({
      name: form.value.name,
      taskId: form.value.taskId || undefined,
      softwareId: data.value.currentSoftwareId!
    })
    ElMessage.success('添加成功')
  }
  dialogVisible.value = false
}

function handleDelete(row: SoftwareRequirement) {
  ElMessageBox.confirm('确定要删除该需求吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    store.deleteRequirement(row.id)
    ElMessage.success('删除成功')
  }).catch(() => {})
}
</script>

<style scoped>
</style>
