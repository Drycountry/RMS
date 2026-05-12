<template>
  <div class="code-view">
    <el-alert
      v-if="!currentSoftwareId"
      title="请先选择软件"
      type="warning"
      :closable="false"
      show-icon
    />

    <template v-else>
      <div class="page-header">
        <h2>代码单元</h2>
        <el-button type="primary" @click="showAddDialog" :disabled="!currentSoftwareId">新增</el-button>
      </div>
      <el-table :data="codeUnits" border style="width: 100%">
        <el-table-column prop="id" label="ID" width="150" />
        <el-table-column prop="name" label="代码单元名称" />
        <el-table-column label="关联详设单元" :width="unitColumnWidth">
          <template #default="scope">
            <span :class="{ 'cell-warning': !scope.row.designUnitId }">
              {{ getUnitName(scope.row.designUnitId) }}
            </span>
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
      <el-form :model="form" :rules="rules" ref="formRef" label-width="120px">
        <el-form-item label="ID" prop="id">
          <el-input v-model="form.id" placeholder="请输入ID" :disabled="isEdit" />
        </el-form-item>
        <el-form-item label="名称" prop="name">
          <el-input v-model="form.name" placeholder="请输入名称" />
        </el-form-item>
        <el-form-item label="所属模块" prop="moduleId">
          <el-select v-model="form.moduleId" placeholder="请选择模块" @change="handleModuleChange">
            <el-option v-for="m in modules" :key="m.id" :label="`${m.id} - ${m.name}`" :value="m.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="对应设计单元" prop="designUnitId">
          <el-select v-model="form.designUnitId" placeholder="请先选择模块">
            <el-option v-if="filteredUnits.length === 0 && form.moduleId" label="暂无" value="" />
            <el-option v-for="u in filteredUnits" :key="u.id" :label="`${u.id} - ${u.name}`" :value="u.id" />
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
const codeUnits = computed(() => data.value.codeUnits.filter(c => c.softwareId === data.value.currentSoftwareId))

const unitColumnWidth = computed(() => {
  let maxWidth = 120
  codeUnits.value.forEach(codeUnit => {
    const unit = units.value.find(u => u.id === codeUnit.designUnitId)
    if (unit) {
      const text = `${unit.id} ${unit.name}`
      const width = text.length * 12 + 20
      if (width > maxWidth) maxWidth = width
    }
  })
  return maxWidth
})

const filteredUnits = computed(() => {
  if (!form.value.moduleId) return []
  return units.value.filter(u => u.moduleId === form.value.moduleId)
})

const dialogVisible = ref(false)
const isEdit = ref(false)
const editingId = ref('')
const formRef = ref()

const form = ref({
  id: '',
  name: '',
  moduleId: '',
  designUnitId: ''
})

const rules = {
  id: [{ required: true, message: '请输入ID', trigger: 'blur' }],
  name: [{ required: true, message: '请输入名称', trigger: 'blur' }]
}

const dialogTitle = computed(() => isEdit.value ? '编辑代码单元' : '新增代码单元')

function getUnitName(unitId: string): string {
  if (!unitId) return '-'
  const unit = units.value.find(u => u.id === unitId)
  return unit ? `${unit.id} ${unit.name}` : '-'
}

function handleModuleChange() {
  form.value.designUnitId = ''
}

function showAddDialog() {
  isEdit.value = false
  form.value = { id: '', name: '', moduleId: '', designUnitId: '' }
  dialogVisible.value = true
}

function editItem(row: any) {
  isEdit.value = true
  editingId.value = row.id
  const unit = units.value.find(u => u.id === row.designUnitId)
  form.value = {
    id: row.id,
    name: row.name,
    moduleId: unit?.moduleId || '',
    designUnitId: row.designUnitId || ''
  }
  dialogVisible.value = true
}

async function handleSubmit() {
  if (!formRef.value) return
  await formRef.value.validate()

  const softwareId = data.value.currentSoftwareId!

  if (isEdit.value) {
    store.updateCodeUnit(editingId.value, { name: form.value.name, designUnitId: form.value.designUnitId })
  } else {
    store.addCodeUnit({ id: form.value.id, name: form.value.name, designUnitId: form.value.designUnitId, softwareId })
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
    store.deleteCodeUnit(row.id)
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

.cell-warning {
  background-color: #e6a23c;
  color: white;
  padding: 4px 8px;
  border-radius: 4px;
}
</style>
