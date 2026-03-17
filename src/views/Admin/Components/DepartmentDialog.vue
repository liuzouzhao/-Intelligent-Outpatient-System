<script setup lang="ts">
import type { DepartmentType } from '@/dataType/DepartmentType'
import { updateDepartmentApi, addDepartmentApi } from '@/apis/DepartmentApi'
import { computed } from 'vue'
import { ElMessage } from 'element-plus'

// 显示对话框
const showDialog = defineModel('showDialog')
// 编辑数据
const editData = defineModel<DepartmentType>('editData', { required: true })
// 触发父组件事件
const emit = defineEmits(['getAllDepartmentList', 'getDepartmentList'])
// 判断操作为修改还是新增
const isId = computed(() => editData.value.id === 0)

// 点击取消
const cancel = () => {
  showDialog.value = false
}

// 点击确定
// const confirm = async () => {
//   if (isId.value) {
//     // 新增科室信息
//     addInfo()
//     ElMessage.success('添加成功')
//   } else {
//     // 修改科室信息
//     updateInfo()
//     ElMessage.success('修改成功')
//   }

//   emit('getAllDepartmentList')
//   showDialog.value = false
// }

// 新增
const confirmAdd = async () => {
  await addDepartmentApi(editData.value)
  emit('getAllDepartmentList')
  emit('getDepartmentList')
  showDialog.value = false
  ElMessage.success('添加成功')
}
// 修改
const confirmEdit = async () => {
  await updateDepartmentApi(editData.value)
  emit('getAllDepartmentList')
  showDialog.value = false
  ElMessage.success('修改成功')
}
</script>

<template>
  <el-dialog
    v-model="showDialog"
    :title="isId ? '新增科室信息' : '修改科室信息'"
    width="500"
    draggable
  >
    <el-form :model="editData" label-width="auto">
      <el-form-item label="科室名">
        <el-input v-model.trim="editData.name" :disabled="!isId" />
      </el-form-item>

      <el-form-item label="科室类别">
        <el-select v-model.trim="editData.category" placeholder="请选择科室类别">
          <el-option label="内科" :value="1" />
          <el-option label="外科" :value="2" />
          <el-option label="妇产、儿科及专科" :value="3" />
        </el-select>
      </el-form-item>

      <el-form-item label="医疗重点">
        <el-input v-model="editData.keyPoint" type="textarea" />
      </el-form-item>

      <el-form-item label="典例">
        <el-input v-model="editData.typicalExample" type="textarea" />
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="cancel">取消</el-button>
        <el-button type="primary" @click="confirmEdit" v-if="!isId"> 确定 </el-button>
        <el-button type="primary" @click="confirmAdd" v-else> 确定 </el-button>
      </div>
    </template>
  </el-dialog>
</template>

<style lang="scss" scoped></style>
