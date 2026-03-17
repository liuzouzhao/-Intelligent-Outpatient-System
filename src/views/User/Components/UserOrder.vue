<script setup lang="ts">
import { onMounted, ref } from 'vue'
import type { AppointmentRecordType } from '@/dataType/AppointmentrecordType'
import {
  getAppointmentRecordByUserIdApi,
  cancelAppointmentRecordApi,
  deleteAppointmentRecordApi,
} from '@/apis/Appointmentrecord'
import { useLoginStore } from '@/stores/store'
import { ElMessage } from 'element-plus'

const loginStore = useLoginStore()

// 预约订单数据
const appointmentRecordList = ref<AppointmentRecordType[]>([])

// 获取预约订单数据
const getAppointmentRecordList = async () => {
  const res = await getAppointmentRecordByUserIdApi(loginStore.loginInfo.id)
  appointmentRecordList.value = res.data.data
}

// 预约订单状态
const appointmentStatus = ['预约中', '已取消预约', '已治疗']

// 删除订单
const onClick = async (item: AppointmentRecordType) => {
  if (item.appointmentStatus === 0) {
    // 取消预约
    await cancelAppointmentRecordApi(item)
  } else if (item.appointmentStatus === 2) {
    // 已治疗订单不可以删除
    ElMessage.error('已治疗订单不可以删除')
  } else {
    // 删除预约记录
    if (item.id !== undefined) await deleteAppointmentRecordApi(item.id)
    ElMessage.success('删除成功！')
  }
  getAppointmentRecordList()
}

onMounted(() => {
  getAppointmentRecordList()
})
</script>

<template>
  <div class="order-box">
    <ul>
      <li v-for="item in appointmentRecordList" :key="item.id">
        <el-descriptions border direction="vertical" :column="5">
          <el-descriptions-item label="就诊人" align="center" width="150px">{{
            item.appointmentUserName
          }}</el-descriptions-item>
          <el-descriptions-item label="治疗医师" align="center" width="180px">{{
            item.doctorName
          }}</el-descriptions-item>
          <el-descriptions-item label="订单状态" align="center" width="150px">{{
            appointmentStatus.find((i, index) => index === item.appointmentStatus)
          }}</el-descriptions-item>
          <el-descriptions-item label="预约时间" align="center">
            <el-tag size="small">{{ item.appointmentTime.slice(0, 10) }}</el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="操作" align="center">
            <el-popconfirm title="确定取消/删除吗？" placement="left" @confirm="onClick(item)">
              <template #reference>
                <el-button type="danger" v-if="item.appointmentStatus === 0">取消预约</el-button>
                <el-button disable v-else>删除订单</el-button>
              </template>
            </el-popconfirm>
          </el-descriptions-item>
        </el-descriptions>
      </li>
    </ul>
    <div v-if="appointmentRecordList.length === 0">
      <el-empty description="暂无数据" />
    </div>
  </div>
  <div></div>
</template>

<style lang="scss" scoped>
.order-box {
  width: 100%;
  margin: 20px 0;
  ul {
    list-style: none;
    display: flex;
    flex-direction: column;
    align-items: center;
    li {
      width: 100%;
      height: 100px;
      .el-descriptions__cell {
        .el-descriptions__label {
          font-size: 18px;
        }
      }
    }
  }
}
</style>
