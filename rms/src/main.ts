import { createApp } from 'vue'
import { createPinia } from 'pinia'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import router from './router'
import App from './App.vue'
import { useAppStore } from './stores/app'
import './style.css'

const browserSeedDataUrl = new URL('../user_data/rms-data.json', import.meta.url).href

const app = createApp(App)
const pinia = createPinia()
let canPersistData = false

function parseAppDataText(text: string) {
  return JSON.parse(text.replace(/^\uFEFF/, ''))
}

app.use(pinia)
app.use(ElementPlus)
app.use(router)

for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}

const store = useAppStore()

async function loadData() {
  try {
    const ipcRenderer = (window as any).ipcRenderer

    if (ipcRenderer?.invoke) {
      const savedData = await ipcRenderer.invoke('load-data')
      if (savedData) {
        const parsed = parseAppDataText(savedData)
        store.setData(parsed)
        await ipcRenderer.invoke('debug-log', JSON.stringify({
          stage: 'renderer-load',
          timestamp: new Date().toISOString(),
          softwareCount: parsed?.softwareList?.length ?? null,
          currentSoftwareId: parsed?.currentSoftwareId ?? null,
          renderedSoftwareCount: store.data.softwareList.length,
        }, null, 2))
        canPersistData = true
      }
      return
    }

    const response = await fetch(browserSeedDataUrl, { cache: 'no-store' })
    if (response.ok) {
      const parsed = parseAppDataText(await response.text())
      store.setData(parsed)
      canPersistData = true
    }
  } catch (e) {
    console.error('Failed to load saved data:', e)
  }
}

async function saveData() {
  try {
    if (!canPersistData) {
      return
    }

    const ipcRenderer = (window as any).ipcRenderer
    if (!ipcRenderer?.invoke) {
      return
    }

    await ipcRenderer.invoke('save-data', JSON.stringify(store.data))
  } catch (e) {
    console.error('Failed to save data:', e)
  }
}

app.provide('appStore', store)
app.provide('saveData', saveData)

async function initApp() {
  await loadData()
  app.mount('#app')
}

initApp()

window.addEventListener('beforeunload', () => {
  saveData()
})
