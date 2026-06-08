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
          <el-table-column label="需求名称">
            <template #default="scope">
              <div class="name-cell">
                <span :class="{ 'untraced-name': getTaskIds(scope.row).length === 0 }">
                  {{ scope.row.name }}
                </span>
                <el-tag size="small" type="info">{{ getTaskIds(scope.row).length }}个任务</el-tag>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="关联任务">
            <template #default="scope">
              <div v-if="getTaskIds(scope.row).length === 0">-</div>
              <div v-for="taskId in getTaskIds(scope.row)" :key="taskId">
                {{ getTaskName(taskId) }}
              </div>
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
      width="620px"
      :show-close="false"
    >
      <el-form :model="form" :rules="rules" ref="formRef" label-width="100px">
        <el-form-item label="需求ID" v-if="isEdit">
          <el-input :model-value="getDisplayRequirementId(form.id)" disabled />
        </el-form-item>
        <el-form-item label="需求名称" prop="name">
          <el-input v-model="form.name" placeholder="请输入需求名称" />
        </el-form-item>
        <el-form-item label="关联任务">
          <el-select v-model="form.taskIds" placeholder="请选择任务" multiple clearable collapse-tags>
            <el-option v-for="t in tasks" :key="t.id" :label="`${getDisplayTaskId(t.id)} ${t.name}`" :value="t.id" />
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
  taskIds: [] as string[]
})

const rules = {
  name: [{ required: true, message: '请输入需求名称', trigger: 'blur' }]
}

function getTaskIds(row: SoftwareRequirement): string[] {
  const ids = row.taskIds || data.value.traces.requirementTask
    .filter(t => t.sourceId === row.id)
    .map(t => t.targetId)
  return ids.sort()
}

function handleAdd() {
  isEdit.value = false
  form.value = { id: '', name: '', taskIds: [] }
  dialogVisible.value = true
}

function handleEdit(row: SoftwareRequirement) {
  isEdit.value = true
  editingId.value = row.id
  form.value = { id: row.id, name: row.name, taskIds: [...getTaskIds(row)] }
  dialogVisible.value = true
}

function getTaskName(taskId: string): string {
  const task = tasks.value.find(t => t.id === taskId)
  return task ? `${getDisplayTaskId(task.id)} ${task.name}` : taskId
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
    store.updateRequirement(editingId.value, { name: form.value.name, taskIds: form.value.taskIds.length > 0 ? form.value.taskIds : undefined })
    ElMessage.success('更新成功')
  } else {
    store.addRequirement({
      name: form.value.name,
      taskIds: form.value.taskIds.length > 0 ? form.value.taskIds : undefined,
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
.untraced-name {
  color: red;
}
</style>

<style scoped>
</style>
