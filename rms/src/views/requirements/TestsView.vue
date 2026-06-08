<template>
  <div class="test-view page-shell">
    <div class="workspace-toolbar">
      <div class="workspace-toolbar__title">
        <h2 class="workspace-toolbar__headline">测试</h2>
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
        <el-tab-pane label="单测用例" name="unitTests">
          <div class="tab-pane-shell">
            <el-button type="primary" size="small" @click="showAddDialog('unitTest')">新增单元测试</el-button>
            <div class="table-surface">
              <el-table :data="unitTests" table-layout="auto" :fit="false" border style="width: max-content; min-width: 100%">
                <el-table-column prop="id" label="ID" />
                <el-table-column prop="name" label="测试用例名称" />
                <el-table-column label="操作">
                  <template #default="scope">
                    <el-button size="small" @click="editItem('unitTest', scope.row)">编辑</el-button>
                    <el-button size="small" type="danger" @click="deleteItem('unitTest', scope.row)">删除</el-button>
                  </template>
                </el-table-column>
              </el-table>
            </div>
          </div>
        </el-tab-pane>

        <el-tab-pane label="单元集成测试用例" name="integrationTests">
          <div class="tab-pane-shell">
            <el-button type="primary" size="small" @click="showAddDialog('integrationTest')">新增集成测试</el-button>
            <div class="table-surface">
              <el-table :data="integrationTests" table-layout="auto" :fit="false" border style="width: max-content; min-width: 100%">
                <el-table-column prop="id" label="ID" />
                <el-table-column prop="name" label="测试用例名称" />
                <el-table-column label="操作">
                  <template #default="scope">
                    <el-button size="small" @click="editItem('integrationTest', scope.row)">编辑</el-button>
                    <el-button size="small" type="danger" @click="deleteItem('integrationTest', scope.row)">删除</el-button>
                  </template>
                </el-table-column>
              </el-table>
            </div>
          </div>
        </el-tab-pane>

        <el-tab-pane label="配置项测试用例" name="configTests">
          <div class="tab-pane-shell">
            <el-button type="primary" size="small" @click="showAddDialog('configTest')">新增配置项测试</el-button>
            <div class="table-surface">
              <el-table :data="configTests" table-layout="auto" :fit="false" border style="width: max-content; min-width: 100%">
                <el-table-column prop="id" label="ID" />
                <el-table-column prop="name" label="测试用例名称" />
                <el-table-column label="操作">
                  <template #default="scope">
                    <el-button size="small" @click="editItem('configTest', scope.row)">编辑</el-button>
                    <el-button size="small" type="danger" @click="deleteItem('configTest', scope.row)">删除</el-button>
                  </template>
                </el-table-column>
              </el-table>
            </div>
          </div>
        </el-tab-pane>

        <el-tab-pane label="系统测试用例" name="systemTests">
          <div class="tab-pane-shell">
            <el-button type="primary" size="small" @click="showAddDialog('systemTest')">新增系统测试</el-button>
            <div class="table-surface">
              <el-table :data="systemTests" table-layout="auto" :fit="false" border style="width: max-content; min-width: 100%">
                <el-table-column prop="id" label="ID" />
                <el-table-column prop="name" label="测试用例名称" />
                <el-table-column label="操作">
                  <template #default="scope">
                    <el-button size="small" @click="editItem('systemTest', scope.row)">编辑</el-button>
                    <el-button size="small" type="danger" @click="deleteItem('systemTest', scope.row)">删除</el-button>
                  </template>
                </el-table-column>
              </el-table>
            </div>
          </div>
        </el-tab-pane>
      </el-tabs>
      </div>
    </template>

    <el-dialog v-model="dialogVisible" :title="dialogTitle" width="500px" :show-close="false">
      <el-form :model="form" :rules="rules" ref="formRef" label-width="100px">
        <el-form-item label="ID" v-if="isEdit && form.id">
          <el-input v-model="form.id" disabled />
        </el-form-item>
        <el-form-item label="名称" prop="name">
          <el-input v-model="form.name" placeholder="请输入测试用例名称" />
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
const unitTests = computed(() => data.value.unitTests.filter(t => t.softwareId === data.value.currentSoftwareId))
const integrationTests = computed(() => data.value.integrationTests.filter(t => t.softwareId === data.value.currentSoftwareId))
const configTests = computed(() => data.value.configTests.filter(t => t.softwareId === data.value.currentSoftwareId))
const systemTests = computed(() => data.value.systemTests.filter(t => t.softwareId === data.value.currentSoftwareId))

const activeTab = ref('unitTests')
const dialogVisible = ref(false)
const isEdit = ref(false)
const editingId = ref('')
const editingType = ref('')
const formRef = ref()

const form = ref({
  id: '',
  name: ''
})

const rules = {
  name: [{ required: true, message: '请输入测试用例名称', trigger: 'blur' }]
}

const dialogTitle = computed(() => {
  const titles: Record<string, string> = {
    unitTest: isEdit.value ? '编辑单元测试' : '新增单元测试',
    integrationTest: isEdit.value ? '编辑集成测试' : '新增集成测试',
    configTest: isEdit.value ? '编辑配置项测试' : '新增配置项测试',
    systemTest: isEdit.value ? '编辑系统测试' : '新增系统测试'
  }
  return titles[editingType.value] || '新增'
})

function showAddDialog(type: string) {
  editingType.value = type
  isEdit.value = false
  form.value = { id: '', name: '' }
  dialogVisible.value = true
}

function editItem(type: string, row: any) {
  editingType.value = type
  isEdit.value = true
  editingId.value = row.id
  form.value = { id: row.id, name: row.name }
  dialogVisible.value = true
}

async function handleSubmit() {
  if (!formRef.value) return
  await formRef.value.validate()

  const softwareId = data.value.currentSoftwareId!

  if (editingType.value === 'unitTest') {
    if (isEdit.value) {
      store.updateUnitTest(editingId.value, { name: form.value.name })
    } else {
      store.addUnitTest({ name: form.value.name, softwareId })
    }
  } else if (editingType.value === 'integrationTest') {
    if (isEdit.value) {
      store.updateIntegrationTest(editingId.value, { name: form.value.name })
    } else {
      store.addIntegrationTest({ name: form.value.name, softwareId })
    }
  } else if (editingType.value === 'configTest') {
    if (isEdit.value) {
      store.updateConfigTest(editingId.value, { name: form.value.name })
    } else {
      store.addConfigTest({ name: form.value.name, softwareId })
    }
  } else if (editingType.value === 'systemTest') {
    if (isEdit.value) {
      store.updateSystemTest(editingId.value, { name: form.value.name })
    } else {
      store.addSystemTest({ name: form.value.name, softwareId })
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
    if (type === 'unitTest') store.deleteUnitTest(row.id)
    else if (type === 'integrationTest') store.deleteIntegrationTest(row.id)
    else if (type === 'configTest') store.deleteConfigTest(row.id)
    else if (type === 'systemTest') store.deleteSystemTest(row.id)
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
  gap: 12px;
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
