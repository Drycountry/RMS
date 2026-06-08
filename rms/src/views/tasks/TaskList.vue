<template>
  <div class="task-list page-shell">
    <div class="workspace-toolbar">
      <div class="workspace-toolbar__title">
        <h2 class="workspace-toolbar__headline">任务</h2>
      </div>
      <div class="workspace-toolbar__actions">
        <el-button type="primary" @click="handleAdd" :disabled="!currentSoftwareId">新增</el-button>
      </div>
    </div>

    <el-alert v-if="!currentSoftwareId" title="请先选择软件" type="warning" :closable="false" show-icon />

    <template v-else>
      <div class="table-surface">
        <el-table
          :data="tasks"
          table-layout="auto"
          border
          style="width: 100%"
          :row-class-name="tableRowClassName"
        >
          <el-table-column label="ID">
            <template #default="scope">
              {{ getDisplayTaskId(scope.row.id) }}
            </template>
          </el-table-column>
          <el-table-column prop="name" label="任务名称" />
          <el-table-column prop="source" label="来源" />
          <el-table-column prop="requirementType" label="需求类型" />
          <el-table-column prop="priority" label="优先级" />
          <el-table-column prop="status" label="实现状态" />
          <el-table-column prop="createDate" label="创建日期" />
          <el-table-column prop="lastChangeDate" label="最近变更日期" />
          <el-table-column prop="isInitial" label="是否初始需求">
            <template #default="scope">
              {{ scope.row.isInitial ? "是" : "否" }}
            </template>
          </el-table-column>
          <el-table-column prop="changeStatus" label="变更情况" />
          <el-table-column prop="modifyCount" label="修改次数" />
          <el-table-column label="操作">
            <template #default="scope">
              <el-button size="small" @click="handleEdit(scope.row)">编辑</el-button>
              <el-button size="small" type="danger" @click="handleDelete(scope.row)">删除</el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </template>

    <el-dialog v-model="dialogVisible" :title="isEdit ? '编辑任务' : '新增任务'" width="700px" :show-close="false">
      <el-form :model="form" :rules="rules" ref="formRef" label-width="120px">
        <el-form-item label="任务ID" v-if="isEdit">
          <el-input :model-value="getDisplayTaskId(form.id)" disabled />
        </el-form-item>
        <el-form-item label="任务名称" prop="name">
          <el-input v-model="form.name" placeholder="请输入任务名称" />
        </el-form-item>
        <el-form-item label="来源" prop="source">
          <el-select v-model="form.source" placeholder="请选择来源">
            <el-option v-for="item in sourceOptions" :key="item" :label="item" :value="item" />
          </el-select>
        </el-form-item>
        <el-form-item label="需求类型" prop="requirementType">
          <el-select v-model="form.requirementType" placeholder="请选择需求类型">
            <el-option v-for="item in requirementTypeOptions" :key="item" :label="item" :value="item" />
          </el-select>
        </el-form-item>
        <el-form-item label="优先级" prop="priority">
          <el-select v-model="form.priority" placeholder="请选择优先级">
            <el-option v-for="item in priorityOptions" :key="item" :label="item" :value="item" />
          </el-select>
        </el-form-item>
        <el-form-item label="实现状态" prop="status">
          <el-select v-model="form.status" placeholder="请选择实现状态">
            <el-option v-for="item in statusOptions" :key="item" :label="item" :value="item" />
          </el-select>
        </el-form-item>
        <el-form-item label="创建日期" prop="createDate">
          <el-date-picker
            v-model="form.createDate"
            type="date"
            placeholder="选择日期"
            format="YYYY/MM/DD"
            value-format="YYYY/MM/DD"
            style="width: 100%"
          />
        </el-form-item>
        <el-form-item label="最近变更日期" prop="lastChangeDate">
          <el-date-picker
            v-model="form.lastChangeDate"
            type="date"
            placeholder="选择日期（无则留空）"
            format="YYYY/MM/DD"
            value-format="YYYY/MM/DD"
            clearable
            style="width: 100%"
          />
        </el-form-item>
        <el-form-item label="变更情况" prop="changeStatus">
          <el-select v-model="form.changeStatus" placeholder="请选择变更情况" style="width: 100%">
            <el-option v-for="item in changeStatusOptions" :key="item" :label="item" :value="item" />
          </el-select>
        </el-form-item>
        <el-form-item label="修改次数" prop="modifyCount">
          <el-input-number v-model="form.modifyCount" :min="0" />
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
  import { ref, computed, onMounted, onUnmounted } from "vue";
  import { useRoute } from "vue-router";
  import { useAppStore } from "@/stores/app";
  import { storeToRefs } from "pinia";
  import { ElMessage, ElMessageBox } from "element-plus";
  import type {
    SoftwareTask,
    TaskSource,
    RequirementType,
    Priority,
    ImplementationStatus,
    ChangeStatus,
  } from "@/types";
  import {
    SOURCE_OPTIONS,
    REQUIREMENT_TYPE_OPTIONS,
    PRIORITY_OPTIONS,
    STATUS_OPTIONS,
    CHANGE_STATUS_OPTIONS,
  } from "@/types";
  import { getScopedDisplayId } from "@/utils/scopedIds";

  const route = useRoute();
  const store = useAppStore();
  const { data } = storeToRefs(store);

  const currentSoftwareId = computed(() => data.value.currentSoftwareId);
  const tasks = computed(() => data.value.tasks.filter((t) => t.softwareId === data.value.currentSoftwareId));

  const highlightTaskId = ref("");
  let highlightTimer: ReturnType<typeof setTimeout> | null = null;

  onMounted(() => {
    if (route.query.highlight) {
      highlightTaskId.value = route.query.highlight as string;
      highlightTimer = setTimeout(() => {
        highlightTaskId.value = "";
      }, 500);
    }
  });

  onUnmounted(() => {
    if (highlightTimer) {
      clearTimeout(highlightTimer);
    }
  });

  const sourceOptions = SOURCE_OPTIONS;
  const requirementTypeOptions = REQUIREMENT_TYPE_OPTIONS;
  const priorityOptions = PRIORITY_OPTIONS;
  const statusOptions = STATUS_OPTIONS;
  const changeStatusOptions = CHANGE_STATUS_OPTIONS;

  const dialogVisible = ref(false);
  const isEdit = ref(false);
  const editingId = ref("");
  const formRef = ref();

  const getToday = () => {
    const now = new Date();
    return `${now.getFullYear()}/${String(now.getMonth() + 1).padStart(2, "0")}/${String(now.getDate()).padStart(2, "0")}`;
  };

  const form = ref({
    id: "",
    name: "",
    source: "系统方案" as TaskSource,
    requirementType: "功能需求" as RequirementType,
    priority: "中" as Priority,
    status: "已接受" as ImplementationStatus,
    createDate: getToday(),
    lastChangeDate: "" as string,
    changeStatus: "无" as ChangeStatus,
    modifyCount: 0,
  });

  const rules = {
    name: [{ required: true, message: "请输入任务名称", trigger: "blur" }],
    source: [{ required: true, message: "请选择来源", trigger: "change" }],
    requirementType: [{ required: true, message: "请选择需求类型", trigger: "change" }],
    priority: [{ required: true, message: "请选择优先级", trigger: "change" }],
    status: [{ required: true, message: "请选择实现状态", trigger: "change" }],
    createDate: [{ required: true, message: "请选择创建日期", trigger: "change" }],
    changeStatus: [{ required: true, message: "请选择变更情况", trigger: "change" }],
  };

  function handleAdd() {
    isEdit.value = false;
    form.value = {
      id: "",
      name: "",
      source: "系统方案",
      requirementType: "功能需求",
      priority: "中",
      status: "已接受",
      createDate: getToday(),
      lastChangeDate: "",
      changeStatus: "无",
      modifyCount: 0,
    };
    dialogVisible.value = true;
  }

  function getDisplayTaskId(taskId: string) {
    return getScopedDisplayId(tasks.value, taskId, "RW-");
  }

  function handleEdit(row: SoftwareTask) {
    isEdit.value = true;
    editingId.value = row.id;
    form.value = {
      id: row.id,
      name: row.name,
      source: row.source,
      requirementType: row.requirementType,
      priority: row.priority,
      status: row.status,
      createDate: row.createDate,
      lastChangeDate: row.lastChangeDate,
      changeStatus: row.changeStatus,
      modifyCount: row.modifyCount,
    };
    dialogVisible.value = true;
  }

  async function handleSubmit() {
    if (!formRef.value) return;
    await formRef.value.validate();

    if (isEdit.value) {
      store.updateTask(editingId.value, {
        name: form.value.name,
        source: form.value.source,
        requirementType: form.value.requirementType,
        priority: form.value.priority,
        status: form.value.status,
        createDate: form.value.createDate,
        lastChangeDate: form.value.lastChangeDate,
        changeStatus: form.value.changeStatus,
        modifyCount: form.value.modifyCount,
      });
      ElMessage.success("更新成功");
    } else {
      store.addTask({
        name: form.value.name,
        source: form.value.source,
        requirementType: form.value.requirementType,
        priority: form.value.priority,
        status: form.value.status,
        createDate: form.value.createDate,
        lastChangeDate: form.value.lastChangeDate,
        changeStatus: form.value.changeStatus,
        modifyCount: form.value.modifyCount,
        softwareId: data.value.currentSoftwareId!,
      });
      ElMessage.success("添加成功");
    }
    dialogVisible.value = false;
  }

  function handleDelete(row: SoftwareTask) {
    ElMessageBox.confirm("确定要删除该任务吗？", "提示", {
      confirmButtonText: "确定",
      cancelButtonText: "取消",
      type: "warning",
    })
      .then(() => {
        store.deleteTask(row.id);
        ElMessage.success("删除成功");
      })
      .catch(() => {});
  }

  function tableRowClassName({ row }: { row: SoftwareTask }) {
    return row.id === highlightTaskId.value ? "highlight-row" : "";
  }
</script>

<style scoped>
  :deep(.highlight-row) {
    background-color: var(--md-primary-container) !important;
    color: var(--md-on-primary-container);
  }
</style>

