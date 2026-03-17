import { defineStore } from 'pinia'
import { reactive } from 'vue'
import type { AdminType } from '@/dataType/AdminType'

export const useAdminStore = defineStore(
  'admin',
  () => {
    const info = {
      id: 0,
      realName: '',
      phone: '',
      password: '',
      userType: 0,
    }
    const adminInfo = reactive<AdminType>(info)

    const storedInfo = JSON.parse(localStorage.getItem('AdminInfo') || '{}')
    Object.assign(adminInfo, storedInfo)

    // 清空登录信息
    const clearAdminInfo = () => {
      Object.assign(adminInfo, info)
      localStorage.removeItem('AdminInfo')
    }

    return { adminInfo, clearAdminInfo }
  },
  // {
  //   persist: true,
  // },
)
