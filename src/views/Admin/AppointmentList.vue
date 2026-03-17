<script setup lang="ts">
import { ref, onMounted, reactive } from 'vue'
import { getAppointmentRecordListApi, getAllAppointmentRecordApi } from '@/apis/Appointmentrecord'
import type {
  AppointmentRecordType,
  AppointmentRecordPageParamsType,
} from '@/dataType/AppointmentrecordType'
import { cloneDeep, isEqual } from 'lodash-es'
import { Refresh, Search } from '@element-plus/icons-vue'

// 预约记录列表
const appointmentRecordList = ref<AppointmentRecordType[]>()
// 全部预约记录
const allAppointmentRecordList = ref<AppointmentRecordType[]>()
// 预约记录总数
const total = ref<number>()
// 分页参数
// 初始值
const initialData: AppointmentRecordPageParamsType = {
  page: 1, //页码
  pageSize: 10, //每页展示记录数
  appointmentUserName: '',
  doctorName: '',
  appointmentTime: '',
  appointmentStatus: 3,
}
const formModel = reactive<AppointmentRecordPageParamsType>(cloneDeep(initialData))

// 获取预约记录列表
const getAppointmentRecordList = async () => {
  const res = await getAppointmentRecordListApi(formModel)
  appointmentRecordList.value = res.data.data.rows
  total.value = res.data.data.total
}
// 获取所有预约记录
const getAllAppointmentRecord = async () => {
  const res = await getAllAppointmentRecordApi()
  allAppointmentRecordList.value = res.data.data
}
onMounted(() => {
  getAppointmentRecordList()
  getAllAppointmentRecord()
})

// 点击查询
const select = () => {
  // 重置到第一页
  formModel.page = 1
  // 查询
  getAppointmentRecordList()
}
// 点击重置
const reset = () => {
  // 判断没有填入表单数据，点击重置不能发请求
  if (isEqual(formModel, initialData)) return
  // 重置表单数据
  Object.assign(formModel, cloneDeep(initialData))
  getAppointmentRecordList()
}

// 翻页
const handleCurrentChange = () => {
  getAppointmentRecordList()
}
</script>

<template>
  <div class="box">
    <div class="select-box">
      <el-form :model="formModel" ref="ruleFormRef" label-width="auto">
        <el-form-item label="用户名">
          <el-input v-model.trim="formModel.appointmentUserName" placeholder="请输入用户姓名" />
        </el-form-item>
        <el-form-item label="医师名">
          <el-input v-model.trim="formModel.doctorName" placeholder="请输入医师姓名" />
        </el-form-item>
        <el-form-item label="预约状态">
          <el-select v-model.trim="formModel.appointmentStatus" placeholder="请选择预约状态">
            <el-option label="预约中" :value="0" />
            <el-option label="取消预约" :value="1" />
            <el-option label="已治疗" :value="2" />
            <el-option label="无" :value="3" />
          </el-select>
        </el-form-item>
        <el-form-item label="预约日期">
          <el-date-picker
            v-model="formModel.appointmentTime"
            type="date"
            placeholder="选择日期"
            size="large"
            value-format="YYYY-MM-DD"
          />
        </el-form-item>
        <el-form-item>
          <el-button @click="reset" style="background-color: rgba(127, 255, 212, 0.331)"
            ><el-icon><Refresh /></el-icon
          ></el-button>
          <el-button @click="select" style="background-color: rgba(127, 255, 127, 0.482)"
            ><el-icon><Search /></el-icon
          ></el-button>
        </el-form-item>
      </el-form>
    </div>
    <el-table
      v-if="appointmentRecordList?.length !== 0"
      :data="appointmentRecordList"
      height="437"
      style="width: 600px; margin: 0 auto"
    >
      <el-table-column prop="appointmentUserName" label="用户" width="150" algin="center" />

      <el-table-column prop="doctorName" label="医师" width="150" algin="center" />

      <el-table-column prop="appointmentTime" label="预约日期" width="150" algin="center" />

      <el-table-column prop="appointmentStatus" label="预约状态" width="150">
        <template #default="scope">
          {{
            scope.row.appointmentStatus === 0
              ? '预约中'
              : scope.row.appointmentStatus === 1
                ? '取消预约'
                : '已治疗'
          }}
        </template>
      </el-table-column>
    </el-table>
    <div v-else style="width: 900px; height: 437px; margin: 0 auto">
      <el-empty description="暂无数据" />
    </div>
    <el-pagination
      v-model:current-page="formModel.page"
      v-model:page-size="formModel.pageSize"
      :total="total"
      layout="total, prev, pager, next, jumper"
      @current-change="handleCurrentChange"
    />
  </div>
</template>

<style lang="scss" scoped>
.box {
  width: 1100px;
  margin: 0 auto;
  .select-box {
    width: 1100px;
    height: 100px;
    margin: 0 auto;
    .el-form {
      width: 100%;
      height: 100%;
      display: flex;
      justify-content: space-evenly;
      align-items: center;
      .el-form-item:last-child {
        width: 150px;
        .el-button {
          width: 60px;
          height: 40px;
          margin: 0 auto;
        }
      }
      .el-form-item {
        width: 220px;
      }
    }
  }
  .el-pagination {
    width: 400px;
    height: 50px;
    margin: 5px 100px;
  }
}
</style>
