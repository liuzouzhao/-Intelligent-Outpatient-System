<script setup lang="ts">
import { ArrowRight, Timer } from '@element-plus/icons-vue'
import { getAppointmentRecordByDoctorIdAndStatusApi } from '@/apis/Appointmentrecord'
import { useLoginStore } from '@/stores/store'
import { onMounted, ref } from 'vue'
import type { AppointmentRecordType } from '@/dataType/AppointmentrecordType'

const loginStore = useLoginStore()

// 预约中订单
const appointmentRecordList = ref<AppointmentRecordType[]>([])
const getAppointmentRecordList = async () => {
  const res = await getAppointmentRecordByDoctorIdAndStatusApi([loginStore.loginInfo.id, 2])
  appointmentRecordList.value = res.data.data
}

onMounted(() => {
  getAppointmentRecordList()
})
</script>

<template>
  <div class="box">
    <div class="NavigationBar">
      <el-breadcrumb :separator-icon="ArrowRight">
        <el-breadcrumb-item :to="{ path: '/doctor' }">首页</el-breadcrumb-item>
        <el-breadcrumb-item>已完成预约</el-breadcrumb-item>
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
            <p class="title-yuyue">已治疗</p>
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
      </el-table>
      <div v-else>
        <el-empty description="暂无已完成预约订单数据" />
      </div>
    </div>
  </div>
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
