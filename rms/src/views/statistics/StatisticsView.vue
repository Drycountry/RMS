<template>
  <div class="statistics-view page-shell">
    <div class="workspace-toolbar">
      <div class="workspace-toolbar__title">
        <h2 class="workspace-toolbar__headline">统计</h2>
      </div>
    </div>

    <el-alert v-if="!currentSoftwareId" title="请先选择软件" type="warning" :closable="false" show-icon />

    <template v-else>
      <div class="stat-grid">
        <el-card class="stat-card">
          <template #header>
            <div class="card-header">
              <span>实现状态统计</span>
            </div>
          </template>
          <div class="table-surface">
            <el-table
              :data="statusStats"
              table-layout="auto"
              :fit="false"
              border
              size="small"
              style="width: max-content; min-width: 100%"
            >
              <el-table-column prop="status" label="状态" />
              <el-table-column prop="count" label="数量" />
            </el-table>
          </div>
        </el-card>

        <el-card class="stat-card">
          <template #header>
            <div class="card-header">
              <span>优先级统计</span>
            </div>
          </template>
          <div class="table-surface">
            <el-table
              :data="priorityStats"
              table-layout="auto"
              :fit="false"
              border
              size="small"
              style="width: max-content; min-width: 100%"
            >
              <el-table-column prop="priority" label="优先级" />
              <el-table-column prop="count" label="数量" />
            </el-table>
          </div>
        </el-card>

        <el-card class="stat-card stat-grid__wide">
          <template #header>
            <div class="card-header">
              <span>需求情况统计</span>
            </div>
          </template>
          <div class="table-surface">
            <el-table
              :data="requirementStats"
              table-layout="auto"
              :fit="false"
              border
              size="small"
              style="width: max-content; min-width: 100%"
            >
              <el-table-column prop="item" label="项目" />
              <el-table-column prop="value" label="数值" />
            </el-table>
          </div>
        </el-card>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
  import { computed } from "vue";
  import { useAppStore } from "@/stores/app";
  import { storeToRefs } from "pinia";
  import { STATUS_OPTIONS, PRIORITY_OPTIONS } from "@/types";

  const store = useAppStore();
  const { data } = storeToRefs(store);

  const currentSoftwareId = computed(() => data.value.currentSoftwareId);

  const tasks = computed(() => data.value.tasks.filter((t) => t.softwareId === data.value.currentSoftwareId));

  const statusStats = computed(() => {
    const stats: Record<string, number> = {};
    for (const status of STATUS_OPTIONS) {
      stats[status] = 0;
    }
    tasks.value.forEach((task) => {
      stats[task.status] = (stats[task.status] || 0) + 1;
    });
    return Object.entries(stats).map(([status, count]) => ({ status, count }));
  });

  const priorityStats = computed(() => {
    const stats: Record<string, number> = {};
    for (const priority of PRIORITY_OPTIONS) {
      stats[priority] = 0;
    }
    tasks.value.forEach((task) => {
      stats[task.priority] = (stats[task.priority] || 0) + 1;
    });
    return Object.entries(stats).map(([priority, count]) => ({ priority, count }));
  });

  const requirementStats = computed(() => {
    const total = tasks.value.length;
    const initial = tasks.value.filter((t) => t.isInitial).length;
    const changed = total - initial;
    return [
      { item: "任务总数", value: total },
      { item: "初始需求", value: initial },
      { item: "变更需求", value: changed },
    ];
  });
</script>

<style scoped>
  .stat-card {
    min-height: 0;
  }

  .stat-card :deep(.el-card__body) {
    display: flex;
    flex-direction: column;
    gap: 16px;
    min-height: 0;
  }

  .card-header {
    font-weight: 600;
  }
</style>

