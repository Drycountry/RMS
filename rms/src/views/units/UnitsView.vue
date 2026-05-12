<template>
  <div class="units-view">
    <el-alert
      v-if="!currentSoftwareId"
      title="请先选择软件"
      type="warning"
      :closable="false"
      show-icon
    />

    <template v-else>
      <div class="page-header">
        <h2>详设单元</h2>
        <el-button type="primary" @click="showAddDialog" :disabled="!currentSoftwareId">新增</el-button>
      </div>
      <el-table :data="units" border style="width: 100%">
        <el-table-column prop="id" label="ID" width="150" />
        <el-table-column prop="name" label="单元名称" />
        <el-table-column prop="moduleId" label="关联概设模块" :width="moduleColumnWidth">
          <template #default="scope">
            {{ getModuleName(scope.row.moduleId) }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="180">
          <template #default="scope">
            <el-button size="small" @click="editItem(scope.row)">编辑</el-button>
            <el-button size="small" type="danger" @click="deleteItem(scope.row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </template>

    <el-dialog v-model="dialogVisible" :title="dialogTitle" width="500px">
      <el-form :model="form" :rules="rules" ref="formRef" label-width="80px">
        <el-form-item label="ID" v-if="isEdit && form.id">
          <el-input v-model="form.id" disabled />
        </el-form-item>
        <el-form-item label="名称" prop="name">
          <el-input v-model="form.name" placeholder="请输入名称" />
        </el-form-item>
        <el-form-item label="关联概设模块" prop="moduleId">
          <el-select v-model="form.moduleId" placeholder="请选择模块">
            <el-option v-for="m in modules" :key="m.id" :label="`${m.id} - ${m.name}`" :value="m.id" />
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

const moduleColumnWidth = computed(() => {
  let maxWidth = 120
  units.value.forEach(unit => {
    const mod = modules.value.find(m => m.id === unit.moduleId)
    if (mod) {
      const text = `${mod.id} ${mod.name}`
      const width = text.length * 12 + 20
      if (width > maxWidth) maxWidth = width
    }
  })
  return maxWidth
})

const dialogVisible = ref(false)
const isEdit = ref(false)
const editingId = ref('')
const formRef = ref()

const form = ref({
  id: '',
  name: '',
  moduleId: ''
})

const rules = {
  name: [{ required: true, message: '请输入名称', trigger: 'blur' }]
}

const dialogTitle = computed(() => isEdit.value ? '编辑单元' : '新增单元')

function getModuleName(moduleId: string): string {
  if (!moduleId) return '-'
  const mod = modules.value.find(m => m.id === moduleId)
  return mod ? `${mod.id} ${mod.name}` : '-'
}

function showAddDialog() {
  isEdit.value = false
  form.value = { id: '', name: '', moduleId: '' }
  dialogVisible.value = true
}

function editItem(row: any) {
  isEdit.value = true
  editingId.value = row.id
  form.value = { id: row.id, name: row.name, moduleId: row.moduleId || '' }
  dialogVisible.value = true
}

async function handleSubmit() {
  if (!formRef.value) return
  await formRef.value.validate()

  if (isEdit.value) {
    store.updateUnit(editingId.value, { name: form.value.name, moduleId: form.value.moduleId })
  } else {
    store.addUnit({ name: form.value.name, moduleId: form.value.moduleId, softwareId: data.value.currentSoftwareId! })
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
    store.deleteUnit(row.id)
    ElMessage.success('删除成功')
  }).catch(() => {})
}
</script>

<style scoped>
.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.page-header h2 {
  margin: 0;
}
</style>
