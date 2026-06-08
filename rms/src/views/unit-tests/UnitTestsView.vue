<template>
  <div class="unit-tests-view page-shell">
    <el-alert
      v-if="!currentSoftwareId"
      title="请先选择软件"
      type="warning"
      :closable="false"
      show-icon
    />

    <template v-else>
      <div class="workspace-toolbar">
        <div class="workspace-toolbar__title">
          <h2 class="workspace-toolbar__headline">单测用例</h2>
        </div>
        <div class="workspace-toolbar__actions">
          <el-button type="primary" @click="showAddDialog" :disabled="!currentSoftwareId">新增</el-button>
        </div>
      </div>
      <div class="table-surface">
          <el-table :data="tests" table-layout="auto" :fit="false" border style="width: max-content; min-width: 100%">
            <el-table-column prop="id" label="ID" />
            <el-table-column label="测试用例名称">
              <template #default="scope">
                <div class="name-cell">
                  <span>{{ scope.row.name }}</span>
                  <el-tag size="small" type="info">{{ scope.row.codeUnitId ? 1 : 0 }}个代码单元</el-tag>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="关联代码单元">
              <template #default="scope">
                {{ getCodeUnitLabel(scope.row.codeUnitId) }}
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

    <el-dialog v-model="dialogVisible" :title="dialogTitle" width="500px" :show-close="false">
      <el-form :model="form" :rules="rules" ref="formRef" label-width="100px">
        <el-form-item label="ID" v-if="isEdit && form.id">
          <el-input v-model="form.id" disabled />
        </el-form-item>
        <el-form-item label="名称" prop="name">
          <el-input v-model="form.name" placeholder="请输入名称" />
        </el-form-item>
        <el-form-item label="关联代码单元">
          <el-select v-model="form.codeUnitId" placeholder="请选择代码单元" clearable>
            <el-option
              v-for="codeUnit in codeUnits"
              :key="codeUnit.id"
              :label="`${codeUnit.id} ${codeUnit.name}`"
              :value="codeUnit.id"
            />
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
const tests = computed(() => data.value.unitTests.filter(t => t.softwareId === data.value.currentSoftwareId))
const codeUnits = computed(() => data.value.codeUnits.filter(c => c.softwareId === data.value.currentSoftwareId))

const dialogVisible = ref(false)
const isEdit = ref(false)
const editingId = ref('')
const formRef = ref()

const form = ref({
  id: '',
  name: '',
  codeUnitId: ''
})

const rules = {
  name: [{ required: true, message: '请输入名称', trigger: 'blur' }]
}

const dialogTitle = computed(() => isEdit.value ? '编辑测试用例' : '新增测试用例')

function showAddDialog() {
  isEdit.value = false
  form.value = { id: '', name: '', codeUnitId: '' }
  dialogVisible.value = true
}

function editItem(row: any) {
  isEdit.value = true
  editingId.value = row.id
  form.value = {
    id: row.id,
    name: row.name,
    codeUnitId: row.codeUnitId || ''
  }
  dialogVisible.value = true
}

function getCodeUnitLabel(codeUnitId?: string) {
  if (!codeUnitId) return '-'
  const codeUnit = codeUnits.value.find(item => item.id === codeUnitId)
  return codeUnit ? `${codeUnit.id} ${codeUnit.name}` : '-'
}

async function handleSubmit() {
  if (!formRef.value) return
  await formRef.value.validate()

  const payload = {
    name: form.value.name,
    codeUnitId: form.value.codeUnitId || undefined
  }

  if (isEdit.value) {
    store.updateUnitTest(editingId.value, payload)
  } else {
    store.addUnitTest({
      ...payload,
      softwareId: data.value.currentSoftwareId!
    })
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
    store.deleteUnitTest(row.id)
    ElMessage.success('删除成功')
  }).catch(() => {})
}
</script>

<style scoped>
</style>
