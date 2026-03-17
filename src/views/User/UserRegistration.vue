<script setup lang="ts">
import { ArrowRight } from '@element-plus/icons-vue'
import { ref, onMounted, computed } from 'vue'
import { getDoctorInfoByDepartmentIdApi } from '@/apis/DepartmentApi'
import type { DoctorType } from '@/dataType/DoctorType'
import { useRoute, useRouter } from 'vue-router'
import doctor_default from '@/assets/img/doctor_default.jpg'
import { TimeYMD } from '@/utils/day'
import { ElMessage } from 'element-plus'
import { updateDoctorAppointmentCountApi } from '@/apis/Doctor'
import {
  addAppointmentRecordApi,
  getAppointmentRecordNumberByIdApi,
} from '@/apis/Appointmentrecord'
import { getUserByIdApi } from '@/apis/User'
import { useLoginStore } from '@/stores/store'

const route = useRoute()
const router = useRouter()
const loginStore = useLoginStore()

onMounted(() => {
  getDoctorInfoByDepartmentId()
})
// 设置当天日期为默认值
const getTodayTime = computed({
  get: () => TimeYMD(new Date()),
  set: (value) => {
    if (!validateSelectedDate(value)) {
      return
    }
    selectDate.value = value
  },
})
// 选择的日期
const selectDate = ref(getTodayTime.value)

// 验证日期是否在允许范围内（今天和明天）
const validateSelectedDate = (selectTime: string): boolean => {
  const today = new Date()
  const tomorrow = new Date()
  tomorrow.setDate(today.getDate() + 1)

  const todayStr = TimeYMD(today)
  const tomorrowStr = TimeYMD(tomorrow)

  if (selectTime !== todayStr && selectTime !== tomorrowStr) {
    ElMessage.warning('只能选择今天或明天的日期！')
    // 如果不在允许范围内，则设置为今天的日期
    selectDate.value = todayStr
    return false
  }

  return true
}

// 检查日期是否被禁用
// const isDateDisabled = (date: Date) => {
//   const today = new Date()
//   const tomorrow = new Date()
//   tomorrow.setDate(today.getDate() + 1)

//   // 将传入的日期与今天和明天进行比较（忽略时间部分）
//   const dateToCheck = new Date(date.setHours(0, 0, 0, 0))
//   const todayDate = new Date(today.setHours(0, 0, 0, 0))
//   const tomorrowDate = new Date(tomorrow.setHours(0, 0, 0, 0))

//   // 禁用今天以前和明天以后的日期
//   return dateToCheck < todayDate || dateToCheck > tomorrowDate
// }

// 选择日期
const changeDate = () => {
  // 额外验证，防止设置了无效日期
  if (!validateSelectedDate(selectDate.value)) {
    return
  }
  // 日期有效时重新获取医生信息
  getDoctorInfoByDepartmentId()
}

// 获取医生信息
const doctorInfoList = ref<DoctorType[]>()
const getDoctorInfoByDepartmentId = async () => {
  // 将路由参数转换为数字
  const departmentId = Number(route.params.id)
  const res = await getDoctorInfoByDepartmentIdApi(departmentId)
  doctorInfoList.value = res.data.data
}

// 选择的时间是否是当前
const isTodayTime = computed(() => (selectDate.value === TimeYMD(new Date()) ? true : false))
// 预约挂号
interface AppointmentType {
  id: number // 医生编号
  doctorName: string // 医生姓名
  TodayCount: number // 今日咨询次数
  TomorrowCount: number // 明日咨询次数
}
const appointment = async (info: AppointmentType) => {
  if (info.TodayCount === 0 || info.TomorrowCount === 0) {
    return ElMessage.error('当前时间段已无预约')
  }
  // 预约表单数据
  const appointmentData = {
    userId: loginStore.loginInfo.id,
    appointmentUserId: loginStore.loginInfo.id,
    appointmentUserName: loginStore.loginInfo.realName,
    doctorId: info.id,
    doctorName: info.doctorName,
    appointmentTime: selectDate.value,
  }

  // 查询用户信息是否填写完整
  const {
    data: { data: userInfo },
  } = await getUserByIdApi(loginStore.loginInfo.id)
  if (!userInfo.realName || !userInfo.idCard || !userInfo.emergencyContact) {
    ElMessage.warning('请完善用户信息')
    return router.push('/user/personal/info')
  }

  // 判断是否可以预约
  const res = await getAppointmentRecordNumberByIdApi(appointmentData)
  if (res.data.data === 1) {
    dialogVisible.value = true
    return
  }

  if (isTodayTime.value) {
    // 今天 -> todayCount - 1
    info.TodayCount -= 1
  } else {
    // 明日 -> tomorrowCount - 1
    info.TomorrowCount -= 1
  }

  // 更新预约次数
  await updateDoctorAppointmentCountApi({
    id: info.id,
    TodayCount: info.TodayCount,
    TomorrowCount: info.TomorrowCount,
    userType: 1,
    realName: '',
    phone: '',
    password: '',
    gender: 1,
    neighborhood: '',
    departmentId: 0,
    category: 0,
    title: 1,
    totalConsultations: 0,
  })
  // 添加预约记录
  await addAppointmentRecordApi(appointmentData)
  ElMessage.success('预约成功')
  router.replace('/user/personal')
}

// 弹窗
const dialogVisible = ref(false)
const goOrder = () => {
  dialogVisible.value = true
  router.replace('/user/personal')
}
</script>

<template>
  <div class="NavigationBar-box">
    <div class="NavigationBar">
      <el-breadcrumb :separator-icon="ArrowRight">
        <el-breadcrumb-item :to="{ path: '/user' }">首页</el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/user/department' }">科室</el-breadcrumb-item>
        <el-breadcrumb-item>预约</el-breadcrumb-item>
      </el-breadcrumb>
    </div>
  </div>
  <div class="selectDate">
    <el-date-picker
      v-model="selectDate"
      type="date"
      placeholder="选择日期"
      size="large"
      value-format="YYYY-MM-DD"
      @change="changeDate"
    />
  </div>
  <div class="showDoctors">
    <ul>
      <li v-for="item in doctorInfoList" :key="item.id">
        <img :src="doctor_default" alt="" />
        <div class="doctorInfo">
          <div class="basicInfo">
            <div class="info_box">
              <p class="name">{{ item.realName }}</p>
              <p>|</p>
              <p class="title">{{ item.title === 1 ? '' : '副' }}主任医师</p>
            </div>
            <div class="appointmentsNumber">
              <p>
                剩余:<span class="count">{{
                  isTodayTime ? item.TodayCount : item.TomorrowCount
                }}</span>
              </p>
            </div>
          </div>
          <div class="field"><span>擅长:</span>{{ item.neighborhood }}</div>
        </div>
        <div class="btn">
          <el-button
            type="primary"
            @click="
              appointment({
                id: item.id,
                TodayCount: item.TodayCount,
                TomorrowCount: item.TomorrowCount,
                doctorName: item.realName,
              })
            "
            >预约挂号</el-button
          >
        </div>
      </li>
    </ul>
  </div>
  <div class="warningTitle">
    <el-alert
      title="本网站只能预约当天和明天的号，选择其它日期不会生效，请注意！"
      type="warning"
      :closable="false"
    />
  </div>
  <el-dialog v-model="dialogVisible" title="注意！" width="500" draggable>
    <span style="font-size: 18px">您已经预约过了，是否前往预约单页面？</span>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="goOrder"> 确定 </el-button>
      </div>
    </template>
  </el-dialog>
</template>

<style lang="scss" scoped>
* {
  position: relative;
}
.NavigationBar-box {
  width: 1200px;
  height: 50px;
  margin: 0 auto;
  border: 1px solid rgba(203, 198, 198, 0.902);
  display: flex;
  justify-content: space-between;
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
}
.selectDate {
  width: 400px;
  height: 50px;
  margin: 30px auto;
  display: flex;
  justify-content: center;
}
.showDoctors {
  width: 1200px;
  margin: 10px auto;
  border: var(--default-border);
  ul {
    li {
      list-style: none;
      display: flex;
      justify-content: space-between;
      padding: 10px;
      border: var(--default-border);
      border-bottom: transparent;
      img {
        width: 150px;
        height: 150px;
      }
      .doctorInfo {
        width: 900px;
        height: 50px;
        .basicInfo {
          display: flex;
          margin: 20px;
          .info_box {
            width: 700px;
            height: 50px;
            display: flex;
            .name {
              font-size: 20px;
              font-weight: 700;
              margin-right: 10px;
            }
            .title {
              font-size: 16px;
              margin-top: 2px;
              margin-left: 10px;
            }
          }
          .appointmentsNumber {
            width: 160px;
            height: 50px;
            margin-top: 2px;
            .count {
              font-size: 18px;
              color: red;
              margin-left: 5px;
            }
          }
        }
        .field {
          margin-top: 40px;
          margin-left: 20px;
          span {
            font-size: 20px;
            margin-right: 10px;
            font-weight: 500;
          }
        }
      }
      .btn {
        display: flex;
        align-items: center;
        justify-content: center;
        .el-button {
          width: 100px;
          height: 30px;
        }
      }
    }
    li:last-child {
      border-bottom: var(--default-border);
    }
  }
}
.warningTitle {
  position: absolute;
  top: 150px;
  right: 10px;
}
</style>
