<template>
  <el-container class="app-container">
    <el-header class="app-header">
      <div class="header-left">
        <h1 class="app-title">软件需求追溯管理工具</h1>
      </div>
      <div class="header-right">
        <el-select
          v-model="currentSoftwareId"
          placeholder="请选择软件"
          @change="handleSoftwareChange"
          class="software-select"
        >
          <el-option
            v-for="software in softwareList"
            :key="software.id"
            :label="`${software.name} (${software.code})`"
            :value="software.id"
          />
        </el-select>
      </div>
    </el-header>
    <div class="app-main-container">
      <el-aside width="200px" class="app-aside">
        <el-menu
          :default-active="activeMenu"
          router
          class="app-menu"
        >
          <el-menu-item index="/software">
            <el-icon><Setting /></el-icon>
            <span>软件</span>
          </el-menu-item>
          <el-sub-menu index="data">
            <template #title>
              <el-icon><Document /></el-icon>
              <span>数据</span>
            </template>
            <el-menu-item index="/tasks">任务</el-menu-item>
            <el-menu-item index="/requirements">需求</el-menu-item>
            <el-menu-item index="/modules">概设模块</el-menu-item>
            <el-menu-item index="/units">详设单元</el-menu-item>
            <el-menu-item index="/code">代码单元</el-menu-item>
            <el-menu-item index="/unit-tests">单测用例</el-menu-item>
            <el-menu-item index="/integration-tests">集成测试用例</el-menu-item>
            <el-menu-item index="/config-tests">配置项测试用例</el-menu-item>
            <el-menu-item index="/system-tests">系统测试用例</el-menu-item>
          </el-sub-menu>
          <el-sub-menu index="trace">
            <template #title>
              <el-icon><Connection /></el-icon>
              <span>追溯</span>
            </template>
            <el-menu-item index="/trace/requirement-task">任务-需求</el-menu-item>
            <el-menu-item index="/trace/module-requirement">需求-概设模块</el-menu-item>
            <el-menu-item index="/trace/unit-module">概设模块-详设单元</el-menu-item>
            <el-menu-item index="/trace/code-unit">详设单元-代码单元</el-menu-item>
            <el-menu-item index="/trace/code-unit-test">代码单元-单元测试</el-menu-item>
            <el-menu-item index="/trace/module-integration-test">概设模块-集成测试</el-menu-item>
            <el-menu-item index="/trace/requirement-config-test">需求-配置项测试</el-menu-item>
            <el-menu-item index="/trace/task-system-test">任务-系统测试</el-menu-item>
          </el-sub-menu>
          <el-menu-item index="/statistics">
            <el-icon><DataAnalysis /></el-icon>
            <span>统计</span>
          </el-menu-item>
          <el-sub-menu index="tools">
            <template #title>
              <el-icon><Tools /></el-icon>
              <span>工具</span>
            </template>
            <el-menu-item index="/export">数据导出</el-menu-item>
            <el-menu-item index="/migration">数据迁移</el-menu-item>
          </el-sub-menu>
          <el-menu-item @click="handleExit">
            <el-icon><SwitchButton /></el-icon>
            <span>退出</span>
          </el-menu-item>
        </el-menu>
        <div class="app-version">v1.0.0</div>
      </el-aside>
      <el-main class="app-main">
        <router-view />
      </el-main>
    </div>
  </el-container>
</template>

<script setup lang="ts">
import { ref, computed, watch, inject } from 'vue'
import { useRoute } from 'vue-router'

const saveData = inject('saveData') as () => Promise<void>
import { useAppStore } from '@/stores/app'
import { storeToRefs } from 'pinia'
import { ElMessageBox } from 'element-plus'

const route = useRoute()
const store = useAppStore()
const { data } = storeToRefs(store)

const softwareList = computed(() => data.value.softwareList)
const currentSoftwareId = ref(data.value.currentSoftwareId)

watch(() => data.value.currentSoftwareId, (newVal) => {
  currentSoftwareId.value = newVal
})

const activeMenu = computed(() => route.path)

function handleSoftwareChange(val: string) {
  store.setCurrentSoftware(val)
}

async function handleExit() {
  try {
    await ElMessageBox.confirm('是否退出程序？', '退出确认', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
    await saveData()
    window.close()
  } catch {
    // 用户取消退出
  }
}
</script>

<style scoped>
.app-container {
  height: 100vh;
  display: flex;
  flex-direction: column;
}

.app-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: rgba(254, 247, 255, 0.96);
  color: #1d1b20;
  padding: 0 24px;
  height: 72px;
  flex-shrink: 0;
  border-bottom: 1px solid #e7e0ec;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);
}

.header-left {
  display: flex;
  align-items: center;
}

.app-title {
  margin: 0;
  font-size: 22px;
  font-weight: 500;
  letter-spacing: 0;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 10px;
}

.software-select {
  width: 300px;
}

.app-main-container {
  flex: 1;
  display: flex;
  overflow: hidden;
}

.app-aside {
  background: linear-gradient(180deg, #fdf8ff 0%, #f6f0fa 100%);
  border-right: 1px solid #e7e0ec;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  padding: 12px 0;
}

.app-menu {
  border-right: none;
  background-color: transparent;
  flex: 1;
}

.app-version {
  padding: 15px 20px;
  text-align: center;
  color: #7a757f;
  font-size: 12px;
  border-top: 1px solid #e7e0ec;
  margin-top: auto;
}

.app-main {
  flex: 1;
  padding: 28px;
  background: transparent;
  overflow: auto;
}
</style>
