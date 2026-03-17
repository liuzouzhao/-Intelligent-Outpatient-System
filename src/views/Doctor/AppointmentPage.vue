<script setup lang="ts">
import { ArrowRight, Timer } from '@element-plus/icons-vue'
import {
  getAppointmentRecordByDoctorIdAndStatusApi,
  updateAppointmentRecordApi,
} from '@/apis/Appointmentrecord'
import { useLoginStore } from '@/stores/store'
import { onMounted, ref } from 'vue'
import type { AppointmentRecordType } from '@/dataType/AppointmentrecordType'
import { TimeYMD } from '@/utils/day'
import { ElMessage } from 'element-plus'

const loginStore = useLoginStore()

// 预约中订单
const appointmentRecordList = ref<AppointmentRecordType[]>([])

const getAppointmentRecordList = async () => {
  const res = await getAppointmentRecordByDoctorIdAndStatusApi([loginStore.loginInfo.id, 0])
  appointmentRecordList.value = res.data.data
}

onMounted(() => {
  getAppointmentRecordList()
})

// 订单数据
const appointment = ref()
// 点击叫号
const callNumber = (data: AppointmentRecordType) => {
  // 匹配预约时间和当前时间
  const nowTime = TimeYMD(new Date())
  if (nowTime === data.appointmentTime) {
    // 可以进行叫号
    dialogVisible.value = true
    appointment.value = data
  } else {
    ElMessage.error('当前时间段不可预约')
  }
}

// 叫号中
const dialogVisible = ref(false)

// 完成预约订单
const completed = async () => {
  dialogVisible.value = false
  await updateAppointmentRecordApi(appointment.value)
  getAppointmentRecordList()
}
</script>

<template>
  <div class="box">
    <div class="NavigationBar">
      <el-breadcrumb :separator-icon="ArrowRight">
        <el-breadcrumb-item :to="{ path: '/doctor' }">首页</el-breadcrumb-item>
        <el-breadcrumb-item>预约中订单</el-breadcrumb-item>
      </el-breadcrumb>
    </div>
    <div class="order-box">
      <el-table
        class="custom-table"
        :data="appointmentRecordList"
        style="width: 800px; margin: 0 auto"
        height="500"
        v-if="appointmentRecordList.length !== 0"
      >
        <el-table-column
          prop="appointmentUserName"
          label="就诊人"
          width="160"
          align="center"
        ></el-table-column>
        <el-table-column label="订单状态" width="160" align="center">
          <template #default>
            <p class="title-yuyue">预约中</p>
          </template>
        </el-table-column>
        <el-table-column prop="appointmentTime" label="预约时间" align="center">
          <template #default="scope">
            <div style="display: flex; align-items: center; justify-content: center">
              <el-icon><Timer /></el-icon>
              <span style="margin-left: 10px">{{ scope.row.appointmentTime.slice(0, 10) }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200" align="center">
          <template #default="data">
            <el-button type="primary" @click="callNumber(data.row)"> 叫号 </el-button>
          </template>
        </el-table-column>
      </el-table>

      <div v-else>
        <el-empty description="暂无预约订单" />
      </div>
    </div>
  </div>
  <el-dialog
    v-model="dialogVisible"
    width="500"
    center
    :show-close="false"
    :close-on-click-modal="false"
    :close-on-press-escape="false"
  >
    <span>叫号中......</span>
    <template #footer>
      <el-button type="primary" @click="completed"> 完成预约订单 </el-button>
    </template>
  </el-dialog>
</template>

<style lang="scss" scoped>
.box {
  width: 1200px;
  margin: 0 auto;
  .NavigationBar {
    width: 200px;
    height: 50px;
    display: flex;
    align-items: center;
    padding-left: 10px;
    font-size: 30px;
    .el-breadcrumb {
      font-size: 18px;
    }
  }
  .order-box {
    width: 100%;
    margin: 20px 0;
    .title-yuyue {
      font-size: 18px;
      color: aqua;
      font-weight: 300;
    }
  }
}
// 添加自定义表格样式来增加行高
.custom-table {
  :deep(.el-table__row) {
    height: 57px !important;
  }

  :deep(.el-table__cell) {
    padding: 15px 0 !important;
  }

  :deep(.el-table .cell) {
    line-height: 58px !important;
  }
}
</style>
