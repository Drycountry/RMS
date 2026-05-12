<template>
  <div class="export-view">
    <div class="page-header">
      <h2>数据导出</h2>
    </div>

    <el-alert
      v-if="!currentSoftwareId"
      title="请先选择软件"
      type="warning"
      :closable="false"
      show-icon
    />

    <template v-else>
      <el-card>
        <template #header>
          <div class="card-header">
            <span>导出选项</span>
          </div>
        </template>

        <el-form label-width="120px">
          <el-form-item label="软件名称">
            <el-tag>{{ currentSoftware?.name }}</el-tag>
          </el-form-item>
          <el-form-item label="导出内容">
            <el-checkbox-group v-model="exportOptions">
              <el-checkbox
                v-for="option in exportDefinitions"
                :key="option.label"
                :label="option.label"
              >
                {{ option.label }}
              </el-checkbox>
            </el-checkbox-group>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="handleExport">导出xlsx</el-button>
          </el-form-item>
        </el-form>
      </el-card>
    </template>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useAppStore } from '@/stores/app'
import { storeToRefs } from 'pinia'
import { EXPORT_OPTIONS, createExportSheetDefinitions, exportSheets } from '@/utils/exportSheets'

const store = useAppStore()
const { data } = storeToRefs(store)

const currentSoftwareId = computed(() => data.value.currentSoftwareId)
const currentSoftware = computed(() => data.value.softwareList.find(s => s.id === data.value.currentSoftwareId))
const exportDefinitions = computed(() => createExportSheetDefinitions(data.value, data.value.currentSoftwareId))

const exportOptions = ref<string[]>([...EXPORT_OPTIONS])

function handleExport() {
  if (exportOptions.value.length === 0) {
    return
  }

  exportSheets(currentSoftware.value?.name, exportOptions.value, exportDefinitions.value)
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

.el-checkbox-group {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
</style>
