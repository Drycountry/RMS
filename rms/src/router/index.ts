import { createRouter, createWebHashHistory } from 'vue-router'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: '/',
      redirect: '/software'
    },
    {
      path: '/software',
      name: 'software',
      component: () => import('@/views/software/SoftwareList.vue')
    },
    {
      path: '/code',
      name: 'code',
      component: () => import('@/views/code/CodeView.vue')
    },
    {
      path: '/modules',
      name: 'modules',
      component: () => import('@/views/modules/ModulesView.vue')
    },
    {
      path: '/units',
      name: 'units',
      component: () => import('@/views/units/UnitsView.vue')
    },
    {
      path: '/unit-tests',
      name: 'unit-tests',
      component: () => import('@/views/unit-tests/UnitTestsView.vue')
    },
    {
      path: '/integration-tests',
      name: 'integration-tests',
      component: () => import('@/views/integration-tests/IntegrationTestsView.vue')
    },
    {
      path: '/config-tests',
      name: 'config-tests',
      component: () => import('@/views/config-tests/ConfigTestsView.vue')
    },
    {
      path: '/system-tests',
      name: 'system-tests',
      component: () => import('@/views/system-tests/SystemTestsView.vue')
    },
    {
      path: '/requirements',
      name: 'requirements',
      component: () => import('@/views/requirements/RequirementList.vue')
    },
    {
      path: '/design',
      name: 'design',
      component: () => import('@/views/requirements/DesignView.vue')
    },
    {
      path: '/tests',
      name: 'tests',
      component: () => import('@/views/requirements/TestsView.vue')
    },
    {
      path: '/tasks',
      name: 'tasks',
      component: () => import('@/views/tasks/TaskList.vue')
    },
    {
      path: '/statistics',
      name: 'statistics',
      component: () => import('@/views/statistics/StatisticsView.vue')
    },
    {
      path: '/trace/requirement-task',
      name: 'trace-requirement-task',
      component: () => import('@/views/trace/RequirementTaskTrace.vue')
    },
    {
      path: '/trace/module-requirement',
      name: 'trace-module-requirement',
      component: () => import('@/views/trace/ModuleRequirementTrace.vue')
    },
    {
      path: '/trace/unit-module',
      name: 'trace-unit-module',
      component: () => import('@/views/trace/UnitModuleTrace.vue')
    },
    {
      path: '/trace/code-unit',
      name: 'trace-code-unit',
      component: () => import('@/views/trace/CodeUnitTrace.vue')
    },
    {
      path: '/trace/code-unit-test',
      name: 'trace-code-unit-test',
      component: () => import('@/views/trace/CodeUnitTestTrace.vue')
    },
    {
      path: '/trace/module-integration-test',
      name: 'trace-module-integration-test',
      component: () => import('@/views/trace/ModuleIntegrationTestTrace.vue')
    },
    {
      path: '/trace/unit-integration-test',
      redirect: '/trace/module-integration-test'
    },
    {
      path: '/trace/requirement-config-test',
      name: 'trace-requirement-config-test',
      component: () => import('@/views/trace/RequirementConfigTestTrace.vue')
    },
    {
      path: '/trace/task-system-test',
      name: 'trace-task-system-test',
      component: () => import('@/views/trace/TaskSystemTestTrace.vue')
    },
    {
      path: '/export',
      name: 'export',
      component: () => import('@/views/export/ExportView.vue')
    },
    {
      path: '/migration',
      name: 'migration',
      component: () => import('@/views/migration/MigrationView.vue')
    }
  ]
})

export default router
