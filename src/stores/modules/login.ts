import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { UserType } from '@/dataType/UserType'
import type { DoctorType } from '@/dataType/DoctorType'
import type { AdminType } from '@/dataType/AdminType'

interface InfoType {
  id: number
  userType: number
  realName: string
}

export const useLoginStore = defineStore(
  'login',
  () => {
    const info = {
      id: 0,
      userType: 0,
      realName: '',
    }
    const loginInfo = ref<InfoType>(info)

    // watch(
    //   () => JSON.parse(localStorage.getItem('loginInfo') || '{}'),
    //   (newValue) => {
    //     Object.assign(loginInfo.value, newValue)
    //   },
    // )
    const storedInfo = JSON.parse(localStorage.getItem('loginInfo') || '{}')
    Object.assign(loginInfo.value, storedInfo)

    // 本地存储 登录信息
    const setLoginInfo = (info: UserType | DoctorType | AdminType) => {
      const setLoginInfo = { id: info.id, userType: info.userType, realName: info.realName }
      Object.assign(loginInfo.value, setLoginInfo)
      localStorage.setItem('loginInfo', JSON.stringify(setLoginInfo))
    }

    // 清空登录信息
    const clearUserInfo = () => {
      Object.assign(loginInfo, info)
      localStorage.removeItem('loginInfo')
    }

    return { loginInfo, setLoginInfo, clearUserInfo }
  },
  // {
  //   persist: true,
  // },
)
