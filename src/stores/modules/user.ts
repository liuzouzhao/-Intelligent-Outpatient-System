import { defineStore } from 'pinia'
import { reactive } from 'vue'
import type { UserType } from '@/dataType/UserType'

export const useUserStore = defineStore(
  'user',
  () => {
    const info = {
      id: 0,
      userType: 0,
      realName: '',
      idCard: '',
      phone: '',
      password: '',
      emergencyContact: '',
      gender: 0,
    }
    const userInfo = reactive<UserType>(info)

    const storedInfo = JSON.parse(localStorage.getItem('UserInfo') || '{}')
    Object.assign(userInfo, storedInfo)

    // 清空登录信息
    const clearUserInfo = () => {
      Object.assign(userInfo, info)
      localStorage.removeItem('UserInfo')
    }

    return { userInfo, clearUserInfo }
  },
  // {
  //   persist: true,
  // },
)
