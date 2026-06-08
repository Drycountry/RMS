<template>
  <div class="software-list page-shell">
    <div class="workspace-toolbar">
      <div class="workspace-toolbar__title">
        <h2 class="workspace-toolbar__headline">软件</h2>
      </div>
      <div class="workspace-toolbar__actions">
        <el-button type="primary" @click="handleAdd">新增软件</el-button>
      </div>
    </div>

    <div class="table-surface">
      <el-table
        :data="softwareList"
        table-layout="auto"
        :fit="false"
        border
        style="width: max-content; min-width: 100%"
      >
        <el-table-column prop="id" label="ID" />
        <el-table-column prop="name" label="软件名称" />
        <el-table-column prop="code" label="代号" />
        <el-table-column prop="owner" label="负责人" />
        <el-table-column label="操作">
          <template #default="scope">
            <el-button size="small" @click="handleEdit(scope.row)">编辑</el-button>
            <el-button size="small" type="danger" @click="handleDelete(scope.row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <el-dialog v-model="dialogVisible" :title="isEdit ? '编辑软件' : '新增软件'" width="500px" :show-close="false">
      <el-form :model="form" :rules="rules" ref="formRef" label-width="80px">
        <el-form-item label="名称" prop="name">
          <el-input v-model="form.name" placeholder="请输入软件名称" />
        </el-form-item>
        <el-form-item label="代号" prop="code">
          <el-input v-model="form.code" placeholder="请输入代号" />
        </el-form-item>
        <el-form-item label="负责人">
          <el-input v-model="form.owner" placeholder="请输入负责人" />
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
  import { ref, computed } from "vue";
  import { useAppStore } from "@/stores/app";
  import { storeToRefs } from "pinia";
  import { ElMessage, ElMessageBox } from "element-plus";
  import type { Software } from "@/types";

  const store = useAppStore();
  const { data } = storeToRefs(store);

  const softwareList = computed(() => data.value.softwareList);

  const dialogVisible = ref(false);
  const isEdit = ref(false);
  const editingId = ref("");
  const formRef = ref();

  const form = ref({
    name: "",
    code: "",
    owner: "",
  });

  const rules = {
    name: [{ required: true, message: "请输入软件名称", trigger: "blur" }],
    code: [{ required: true, message: "请输入代号", trigger: "blur" }],
  };

  function handleAdd() {
    isEdit.value = false;
    form.value = { name: "", code: "", owner: "" };
    dialogVisible.value = true;
  }

  function handleEdit(row: Software) {
    isEdit.value = true;
    editingId.value = row.id;
    form.value = { name: row.name, code: row.code, owner: row.owner || "" };
    dialogVisible.value = true;
  }

  async function handleSubmit() {
    if (!formRef.value) return;
    await formRef.value.validate();

    const nameExists = data.value.softwareList.some((s) => s.name === form.value.name && s.id !== editingId.value);
    if (nameExists) {
      ElMessage.error("软件名称已存在");
      return;
    }

    const codeExists = data.value.softwareList.some((s) => s.code === form.value.code && s.id !== editingId.value);
    if (codeExists) {
      ElMessage.error("代号已存在");
      return;
    }

    if (isEdit.value) {
      store.updateSoftware(editingId.value, form.value);
      ElMessage.success("更新成功");
    } else {
      const newId = store.addSoftware(form.value);
      if (data.value.softwareList.length === 1) {
        store.setCurrentSoftware(newId);
      }
      ElMessage.success("添加成功");
    }
    dialogVisible.value = false;
  }

  function handleDelete(row: Software) {
    ElMessageBox.confirm("确定要删除该软件吗？", "提示", {
      confirmButtonText: "确定",
      cancelButtonText: "取消",
      type: "warning",
    })
      .then(() => {
        store.deleteSoftware(row.id);
        ElMessage.success("删除成功");
      })
      .catch(() => {});
  }
</script>

<style scoped></style>

