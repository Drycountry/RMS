<template>
  <div class="migration-view">
    <div class="page-header">
      <h2>数据迁移</h2>
    </div>

    <el-alert
      v-if="softwareList.length < 2"
      title="需要至少2个软件才能进行数据迁移"
      type="warning"
      :closable="false"
      show-icon
    />

    <template v-else>
      <el-card>
        <template #header>
          <div class="card-header">
            <span>数据迁移</span>
          </div>
        </template>
        
        <el-form label-width="120px">
          <el-form-item label="源软件">
            <el-select v-model="sourceSoftwareId" placeholder="请选择源软件">
              <el-option
                v-for="software in availableSourceSoftware"
                :key="software.id"
                :label="`${software.name} (${software.code})`"
                :value="software.id"
              />
            </el-select>
          </el-form-item>
          <el-form-item label="目标软件">
            <el-select v-model="targetSoftwareId" placeholder="请选择目标软件">
              <el-option
                v-for="software in availableTargetSoftware"
                :key="software.id"
                :label="`${software.name} (${software.code})`"
                :value="software.id"
              />
            </el-select>
          </el-form-item>
          <el-form-item>
            <el-button 
              type="primary" 
              @click="handleMigration"
              :disabled="!sourceSoftwareId || !targetSoftwareId"
            >
              开始迁移
            </el-button>
            <el-button @click="handleReset">重置</el-button>
          </el-form-item>
        </el-form>
      </el-card>

      <el-card style="margin-top: 20px;">
        <template #header>
          <div class="card-header">
            <span>迁移说明</span>
          </div>
        </template>
        <ul>
          <li>数据迁移会将源软件的所有数据复制到目标软件</li>
          <li>源软件的数据不会被删除</li>
          <li>迁移过程中会自动生成新的ID</li>
          <li>迁移完成后可以在目标软件中查看数据</li>
        </ul>
      </el-card>
    </template>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useAppStore } from '@/stores/app'
import { storeToRefs } from 'pinia'
import { ElMessage } from 'element-plus'

const store = useAppStore()
const { data } = storeToRefs(store)

const softwareList = computed(() => data.value.softwareList)

const sourceSoftwareId = ref('')
const targetSoftwareId = ref('')

const availableSourceSoftware = computed(() => {
  return softwareList.value
})

const availableTargetSoftware = computed(() => {
  return softwareList.value.filter(s => s.id !== sourceSoftwareId.value)
})

function handleMigration() {
  if (!sourceSoftwareId.value || !targetSoftwareId.value) {
    ElMessage.warning('请选择源软件和目标软件')
    return
  }

  if (sourceSoftwareId.value === targetSoftwareId.value) {
    ElMessage.warning('源软件和目标软件不能相同')
    return
  }

  store.migrateData(sourceSoftwareId.value, targetSoftwareId.value)
  ElMessage.success('数据迁移成功')
  
  store.setCurrentSoftware(targetSoftwareId.value)
  
  sourceSoftwareId.value = ''
  targetSoftwareId.value = ''
}

function handleReset() {
  sourceSoftwareId.value = ''
  targetSoftwareId.value = ''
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

.card-header {
  font-weight: bold;
}

ul {
  margin: 0;
  padding-left: 20px;
}

li {
  margin-bottom: 8px;
}
</style>
