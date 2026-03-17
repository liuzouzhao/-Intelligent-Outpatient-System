<script setup lang="ts">
import type { DoctorType } from '@/dataType/DoctorType'
import { updateDoctorInfoApi, addDoctorApi } from '@/apis/Doctor'
import { computed } from 'vue'
import { ElMessage } from 'element-plus'

// 对话框控制
const showDialog = defineModel('showDialog')
// 编辑数据
const editData = defineModel<DoctorType>('editData', { required: true })
// 科室名称列表
const departmentNameList = defineModel<string[]>('departmentNameList')
// 触发父组件事件
const emit = defineEmits(['getAllDoctor', 'getDoctor'])

// 判断操作为修改还是新增
const isId = computed(() => editData.value.id === 0)

// 点击取消
const cancel = () => {
  showDialog.value = false
}

// 点击确定
// const confirm = async () => {
//   if (isId.value) {
//     // 新增医生信息
//     addInfo()
//     ElMessage.success('添加成功')
//   } else {
//     // 修改医生信息
//     updateInfo()
//     ElMessage.success('修改成功')
//   }

//   emit('getAllDoctor')
//   showDialog.value = false
// }
// 新增
const confirmAdd = async () => {
  await addDoctorApi(editData.value)
  emit('getAllDoctor')
  emit('getDoctor')
  showDialog.value = false
  ElMessage.success('添加成功')
}
// 修改
const confirmEdit = async () => {
  await updateDoctorInfoApi(editData.value)
  emit('getAllDoctor')
  showDialog.value = false
  ElMessage.success('修改成功')
}
</script>

<template>
  <el-dialog
    v-model="showDialog"
    :title="isId ? '新增医生信息' : '修改医生信息'"
    width="500"
    draggable
  >
    <el-form :model="editData" label-width="auto">
      <el-form-item label="医生姓名">
        <el-input v-model.trim="editData.realName" :disabled="!isId" />
      </el-form-item>

      <el-form-item label="科室">
        <el-select v-model.trim="editData.departmentId" placeholder="请选择科室">
          <el-option
            v-for="(item, index) in departmentNameList"
            :key="index"
            :label="item"
            :value="index + 1"
          />
        </el-select>
      </el-form-item>

      <el-form-item label="科室类别">
        <el-select v-model.trim="editData.category" placeholder="请选择科室类别">
          <el-option label="内科" :value="1" />
          <el-option label="外科" :value="2" />
          <el-option label="妇产、儿科及专科" :value="3" />
        </el-select>
      </el-form-item>

      <el-form-item label="职称">
        <el-select v-model="editData.title" placeholder="请选择职称">
          <el-option label="主任医师" :value="1" />
          <el-option label="副主任医师" :value="2" />
        </el-select>
      </el-form-item>

      <el-form-item label="擅长领域">
        <el-input v-model="editData.neighborhood" type="textarea" />
      </el-form-item>

      <!-- 新增独有的el-form-item -->
      <el-form-item label="性别" v-if="isId">
        <el-select v-model="editData.gender" placeholder="请选择性别">
          <el-option label="男" :value="1" />
          <el-option label="女" :value="2" />
        </el-select>
      </el-form-item>

      <el-form-item label="手机号/账号" v-if="isId">
        <el-input v-model.number="editData.phone" placeholder="请输入手机号" />
      </el-form-item>

      <el-form-item label="密码" v-if="isId">
        <el-input v-model.trim="editData.password" placeholder="密码需6-10位且包含字母和数字" />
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
