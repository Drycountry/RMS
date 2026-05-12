<template>
  <div class="statistics-view">
    <div class="page-header">
      <h2>统计</h2>
    </div>

    <el-alert
      v-if="!currentSoftwareId"
      title="请先选择软件"
      type="warning"
      :closable="false"
      show-icon
    />

    <template v-else>
      <div class="statistics-cards">
        <el-card class="stat-card">
          <template #header>
            <div class="card-header">
              <span>实现状态统计</span>
            </div>
          </template>
          <el-table :data="statusStats" border size="small">
            <el-table-column prop="status" label="状态" />
            <el-table-column prop="count" label="数量" />
          </el-table>
        </el-card>

        <el-card class="stat-card">
          <template #header>
            <div class="card-header">
              <span>优先级统计</span>
            </div>
          </template>
          <el-table :data="priorityStats" border size="small">
            <el-table-column prop="priority" label="优先级" />
            <el-table-column prop="count" label="数量" />
          </el-table>
        </el-card>

        <el-card class="stat-card wide">
          <template #header>
            <div class="card-header">
              <span>需求情况统计</span>
            </div>
          </template>
          <el-table :data="requirementStats" border size="small">
            <el-table-column prop="item" label="项目" />
            <el-table-column prop="value" label="数值" />
          </el-table>
        </el-card>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useAppStore } from '@/stores/app'
import { storeToRefs } from 'pinia'

const store = useAppStore()
const { data } = storeToRefs(store)

const currentSoftwareId = computed(() => data.value.currentSoftwareId)

const tasks = computed(() => 
  data.value.tasks.filter(t => t.softwareId === data.value.currentSoftwareId)
)

const statusStats = computed(() => {
  const stats: Record<string, number> = {}
  tasks.value.forEach(task => {
    stats[task.status] = (stats[task.status] || 0) + 1
  })
  return Object.entries(stats).map(([status, count]) => ({ status, count }))
})

const priorityStats = computed(() => {
  const stats: Record<string, number> = {}
  tasks.value.forEach(task => {
    stats[task.priority] = (stats[task.priority] || 0) + 1
  })
  return Object.entries(stats).map(([priority, count]) => ({ priority, count }))
})

const requirementStats = computed(() => {
  const total = tasks.value.length
  const initial = tasks.value.filter(t => t.isInitial).length
  const changed = total - initial
  return [
    { item: '任务总数', value: total },
    { item: '初始需求', value: initial },
    { item: '变更需求', value: changed }
  ]
})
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

.statistics-cards {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
}

.stat-card {
  flex: 1;
  min-width: 250px;
}

.stat-card.wide {
  flex: 2;
  min-width: 400px;
}

.card-header {
  font-weight: bold;
}
</style>
