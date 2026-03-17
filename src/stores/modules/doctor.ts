import { defineStore } from 'pinia'
import { reactive } from 'vue'
import type { DoctorType } from '@/dataType/DoctorType'

export const useDoctorStore = defineStore(
  'doctor',
  () => {
    const info = {
      id: 0,
      userType: 0,
      realName: '',
      phone: '',
      password: '',
      gender: 0,
      neighborhood: '',
      departmentId: 0,
      category: 0,
      title: 0,
      totalConsultations: 0,
      TodayCount: 0,
      TomorrowCount: 0,
    }
    const doctorInfo = reactive<DoctorType>(info)

    const storedInfo = JSON.parse(localStorage.getItem('DoctorInfo') || '{}')
    Object.assign(doctorInfo, storedInfo)

    // 清空登录信息
    const clearDoctorInfo = () => {
      Object.assign(doctorInfo, info)
      localStorage.removeItem('DoctorInfo')
    }

    return { doctorInfo, clearDoctorInfo }
  },
  // {
  //   persist: true,
  // },
)
