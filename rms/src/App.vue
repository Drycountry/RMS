<template>
  <el-container class="app-container">
    <el-header class="app-header">
      <div class="header-left">
        <img src="/favicon.ico" class="app-logo" alt="RMS" />
        <h1 class="app-title">软件需求追溯管理工具</h1>
      </div>
      <div class="header-center" />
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
        <div class="window-controls">
          <button class="window-btn window-btn--minimize" title="最小化" @click="handleMinimize">
            <el-icon :size="18"><Minus /></el-icon>
          </button>
          <button
            class="window-btn window-btn--maximize"
            :title="isMaximized ? '还原' : '最大化'"
            @click="handleMaximize"
          >
            <el-icon :size="16"><component :is="isMaximized ? CopyDocument : FullScreen" /></el-icon>
          </button>
          <button class="window-btn window-btn--close" title="关闭" @click="handleClose">
            <el-icon :size="18"><Close /></el-icon>
          </button>
        </div>
      </div>
    </el-header>
    <div class="app-main-container">
      <aside class="app-aside">
        <div ref="sidePanelsRef" class="app-side-panels">
          <div class="primary-nav">
            <div class="primary-nav__list">
              <button
                v-for="section in navSections"
                :key="section.key"
                type="button"
                class="nav-button nav-button--primary"
                :class="{
                  'is-active': activeSection.key === section.key,
                  'is-open': floatingSection?.key === section.key,
                }"
                @mouseenter="handlePrimaryEnter(section.key, $event)"
                @mouseleave="scheduleFloatingClose"
                @click="handlePrimaryClick(section.key, $event)"
              >
                <el-icon><component :is="section.icon" /></el-icon>
                <span>{{ section.label }}</span>
              </button>
            </div>

            <button type="button" class="nav-button nav-button--primary nav-button--exit" @click="handleExit">
              <el-icon><SwitchButton /></el-icon>
              <span>退出</span>
            </button>
          </div>
          <div
            v-if="floatingSection"
            ref="floatingPanelRef"
            class="secondary-nav-floating"
            :style="{ top: `${floatingTop}px` }"
            @mouseenter="cancelFloatingClose"
            @mouseleave="scheduleFloatingClose"
          >
            <div class="secondary-nav">
              <div class="secondary-nav__list">
                <button
                  v-for="item in floatingSection.items"
                  :key="item.index"
                  type="button"
                  class="nav-button nav-button--secondary"
                  :class="{ 'is-active': activeMenu === item.index }"
                  @mouseenter="cancelFloatingClose"
                  @mouseleave="scheduleFloatingClose"
                  @click="handleSecondaryClick(item.index)"
                >
                  <span>{{ item.label }}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
        <div class="app-version">v1.0.0</div>
      </aside>
      <main class="app-main">
        <router-view />
      </main>
    </div>
  </el-container>
</template>

<script setup lang="ts">
  import { ref, computed, watch, inject, nextTick, onMounted, onUnmounted, type Component } from "vue";
  import { useRoute, useRouter } from "vue-router";
  import {
    Setting,
    Document,
    Connection,
    DataAnalysis,
    Tools,
    SwitchButton,
    Minus,
    FullScreen,
    CopyDocument,
    Close,
  } from "@element-plus/icons-vue";

  const saveData = inject("saveData") as () => Promise<void>;
  import { useAppStore } from "@/stores/app";
  import { storeToRefs } from "pinia";
  import { ElMessageBox } from "element-plus";

  const route = useRoute();
  const router = useRouter();
  const store = useAppStore();
  const { data } = storeToRefs(store);

  const softwareList = computed(() => data.value.softwareList);
  const currentSoftwareId = ref(data.value.currentSoftwareId);
  const floatingSectionKey = ref<string | null>(null);
  const floatingTop = ref(0);
  const sidePanelsRef = ref<HTMLElement | null>(null);
  const floatingPanelRef = ref<HTMLElement | null>(null);
  let floatingCloseTimer: number | null = null;

  watch(
    () => data.value.currentSoftwareId,
    (newVal) => {
      currentSoftwareId.value = newVal;
    },
  );

  const activeMenu = computed(() => route.path);

  type NavItem = {
    index: string;
    label: string;
  };

  type NavSection = {
    key: string;
    label: string;
    icon: Component;
    items: NavItem[];
  };

  const navSections: NavSection[] = [
    {
      key: "software",
      label: "软件",
      icon: Setting,
      items: [{ index: "/software", label: "软件列表" }],
    },
    {
      key: "data",
      label: "数据",
      icon: Document,
      items: [
        { index: "/tasks", label: "任务" },
        { index: "/requirements", label: "需求" },
        { index: "/modules", label: "概设模块" },
        { index: "/units", label: "详设单元" },
        { index: "/code", label: "代码单元" },
        { index: "/unit-tests", label: "单测用例" },
        { index: "/integration-tests", label: "集成测试用例" },
        { index: "/config-tests", label: "配置项测试用例" },
        { index: "/system-tests", label: "系统测试用例" },
      ],
    },
    {
      key: "trace",
      label: "追溯",
      icon: Connection,
      items: [
        { index: "/trace/requirement-task", label: "任务-需求" },
        { index: "/trace/module-requirement", label: "需求-概设模块" },
        { index: "/trace/unit-module", label: "概设模块-详设单元" },
        { index: "/trace/code-unit", label: "详设单元-代码单元" },
        { index: "/trace/code-unit-test", label: "代码单元-单元测试" },
        { index: "/trace/module-integration-test", label: "概设模块-集成测试" },
        { index: "/trace/requirement-config-test", label: "需求-配置项测试" },
        { index: "/trace/task-system-test", label: "任务-系统测试" },
      ],
    },
    {
      key: "statistics",
      label: "统计",
      icon: DataAnalysis,
      items: [{ index: "/statistics", label: "统计概览" }],
    },
    {
      key: "tools",
      label: "工具",
      icon: Tools,
      items: [
        { index: "/export", label: "数据导出" },
        { index: "/migration", label: "数据迁移" },
      ],
    },
  ];

  const activeSection = computed(() => {
    return (
      navSections.find((section) => section.items.some((item) => item.index === activeMenu.value)) ?? navSections[0]
    );
  });

  const floatingSection = computed(() => {
    if (!floatingSectionKey.value) return null;
    const section = navSections.find((item) => item.key === floatingSectionKey.value) ?? null;
    return section && section.items.length > 1 ? section : null;
  });

  function handleSoftwareChange(val: string) {
    store.setCurrentSoftware(val);
  }

  function cancelFloatingClose() {
    if (floatingCloseTimer !== null) {
      window.clearTimeout(floatingCloseTimer);
      floatingCloseTimer = null;
    }
  }

  function scheduleFloatingClose() {
    cancelFloatingClose();
    floatingCloseTimer = window.setTimeout(() => {
      floatingSectionKey.value = null;
      floatingCloseTimer = null;
    }, 220);
  }

  function updateFloatingPosition(anchorEl: HTMLElement) {
    const sidePanelsEl = sidePanelsRef.value;
    if (!sidePanelsEl) return;

    const sidePanelsRect = sidePanelsEl.getBoundingClientRect();
    const anchorRect = anchorEl.getBoundingClientRect();
    let nextTop = anchorRect.top - sidePanelsRect.top;

    if (floatingPanelRef.value) {
      const maxTop = Math.max(0, sidePanelsEl.clientHeight - floatingPanelRef.value.offsetHeight);
      nextTop = Math.min(Math.max(nextTop, 0), maxTop);
    }

    floatingTop.value = nextTop;
  }

  async function openFloatingSection(key: string, anchorEl: HTMLElement) {
    const section = navSections.find((item) => item.key === key);
    cancelFloatingClose();
    if (!section || section.items.length <= 1) {
      floatingSectionKey.value = null;
      return;
    }

    floatingSectionKey.value = key;
    await nextTick();
    updateFloatingPosition(anchorEl);
  }

  function handlePrimaryEnter(key: string, event: MouseEvent) {
    const anchorEl = event.currentTarget;
    if (!(anchorEl instanceof HTMLElement)) return;
    void openFloatingSection(key, anchorEl);
  }

  function handlePrimaryClick(key: string, event: MouseEvent) {
    const section = navSections.find((item) => item.key === key);
    if (!section) return;
    if (section.items.length > 1) {
      const anchorEl = event.currentTarget;
      if (!(anchorEl instanceof HTMLElement)) return;
      void openFloatingSection(key, anchorEl);
      return;
    }
    if (section.items[0]?.index === activeMenu.value) return;
    void router.push(section.items[0].index);
  }

  function handleSecondaryClick(path: string) {
    cancelFloatingClose();
    floatingSectionKey.value = null;
    if (path === activeMenu.value) return;
    void router.push(path);
  }

  async function handleExit() {
    try {
      await ElMessageBox.confirm("是否退出程序？", "退出确认", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      });
      await saveData();
      window.close();
    } catch {
      // 用户取消退出
    }
  }

  // ---------- 窗口控制按钮 ----------
  const winControls = (window as any).windowControls;
  const isMaximized = ref(true);

  function handleMinimize() {
    winControls?.minimize();
  }

  function handleMaximize() {
    winControls?.maximize();
  }

  async function handleClose() {
    try {
      await ElMessageBox.confirm("是否退出程序？", "退出确认", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      });
      await saveData();
      winControls?.close();
    } catch {
      // 用户取消关闭
    }
  }

  onMounted(async () => {
    if (winControls?.isMaximized) {
      isMaximized.value = await winControls.isMaximized();
    }
    winControls?.onMaximizeChange((val: boolean) => {
      isMaximized.value = val;
    });
  });

  onUnmounted(() => {
    // 清理由 preload 注册的监听器，此处无需手动解除
  });
</script>

<style scoped>
  .app-container {
    height: 100vh;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }

  .app-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: var(--md-surface-overlay-low);
    backdrop-filter: blur(18px);
    color: var(--md-on-surface);
    padding: 0 28px;
    height: 80px;
    flex-shrink: 0;
    border-bottom: 1px solid var(--md-outline-variant);
    box-shadow: 0 1px 2px rgba(var(--md-shadow-rgb), 0.08);
  }

  .header-left {
    display: flex;
    align-items: center;
    -webkit-app-region: drag;
    flex: 1;
  }

  .app-title {
    margin: 0;
    font-size: 24px;
    font-weight: 500;
    line-height: 1.2;
    letter-spacing: -0.01em;
  }

  .app-logo {
    width: 28px;
    height: 28px;
    margin-right: 12px;
    flex-shrink: 0;
  }

  .header-center {
    flex-shrink: 0;
  }

  .header-right {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-shrink: 0;
  }

  /* 窗口控制按钮 */
  .window-controls {
    display: flex;
    align-items: center;
    gap: 2px;
    margin-right: 12px;
    -webkit-app-region: no-drag;
  }

  .window-btn {
    width: 36px;
    height: 36px;
    border: none;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: transparent;
    color: var(--md-on-surface-variant);
    cursor: pointer;
    transition:
      background 0.15s,
      color 0.15s;
  }

  .window-btn:hover {
    background: var(--md-state-hover);
    color: var(--md-on-surface);
  }

  .window-btn--close:hover {
    background: #d32f2f;
    color: #fff;
  }

  .software-select {
    width: 320px;
  }

  .app-main-container {
    flex: 1;
    display: flex;
    min-height: 0;
    overflow: hidden;
  }

  .app-aside {
    width: 132px;
    background: var(--md-console-panel);
    border-right: 1px solid var(--md-outline-variant);
    flex-shrink: 0;
    height: 100%;
    display: flex;
    flex-direction: column;
    padding: 14px 12px 0;
    gap: 12px;
    overflow: visible;
    position: relative;
    z-index: 20;
  }

  .app-side-panels {
    flex: 1;
    min-height: 0;
    display: flex;
    position: relative;
    overflow: visible;
  }

  .primary-nav {
    width: 108px;
    min-width: 108px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .primary-nav__list,
  .secondary-nav__list {
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-height: 0;
    overflow: auto;
  }

  .primary-nav__list {
    flex: 1;
  }

  .secondary-nav-floating {
    position: absolute;
    top: 0;
    left: calc(100% + 8px);
    width: 248px;
    z-index: 30;
  }

  .secondary-nav-floating::before {
    content: "";
    position: absolute;
    top: 0;
    bottom: 0;
    left: -12px;
    width: 12px;
  }

  .secondary-nav {
    max-height: calc(100vh - 156px);
    padding: 14px 12px;
    border: 1px solid var(--md-outline-variant);
    border-radius: 24px;
    background: var(--md-console-panel-strong);
    box-shadow: var(--md-shadow-2);
    backdrop-filter: blur(16px);
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .secondary-nav__list {
    display: flex;
    flex-direction: column;
    gap: 4px;
    overflow: auto;
  }

  .nav-button {
    width: 100%;
    min-height: 52px;
    border: none;
    border-radius: 18px;
    padding: 0 16px;
    display: flex;
    align-items: center;
    gap: 12px;
    background: transparent;
    color: var(--md-on-surface-variant);
    font-size: 0.95rem;
    font-weight: 500;
    text-align: left;
    box-shadow: none;
  }

  .nav-button:hover {
    background: var(--md-state-hover);
    color: var(--md-on-surface);
  }

  .nav-button.is-active {
    background: var(--md-primary-container);
    color: var(--md-on-primary-container);
    box-shadow: inset 0 0 0 1px rgba(var(--md-primary-rgb), 0.16);
  }

  .nav-button.is-open:not(.is-active) {
    background: rgba(var(--md-primary-container-rgb), 0.78);
    color: var(--md-on-primary-container);
  }

  .nav-button--primary {
    min-height: 56px;
  }

  .nav-button--primary .el-icon {
    flex-shrink: 0;
    font-size: 18px;
  }

  .nav-button--secondary {
    justify-content: flex-start;
    min-height: 48px;
    padding-left: 14px;
    padding-right: 14px;
  }

  .nav-button--secondary span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .nav-button--exit {
    margin-top: auto;
  }

  .nav-button--exit:hover {
    background: var(--md-state-error-hover);
    color: var(--md-error);
  }

  .app-version {
    padding: 16px 8px 18px;
    text-align: center;
    color: var(--md-on-surface-muted);
    font-size: 12px;
    letter-spacing: 0.04em;
    border-top: 1px solid var(--md-outline-variant);
    margin-top: auto;
  }

  .app-main {
    flex: 1;
    min-width: 0;
    min-height: 0;
    padding: 32px;
    background: var(--el-bg-color-page);
    overflow: auto;
    display: flex;
    flex-direction: column;
  }
</style>

