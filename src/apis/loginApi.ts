import request from '@/utils/request'
import type { ApiResponse } from '@/dataType/ApiResponse'
import type { LoginType } from '@/dataType/LoginType'
import type { UserType } from '@/dataType/UserType'
import type { DoctorType } from '@/dataType/DoctorType'
import type { AdminType } from '@/dataType/AdminType'

// 定义登录响应类型为三种可能类型的联合类型
type LoginResponseType = UserType | DoctorType | AdminType

// 登录接口
export const LoginApi = (data: LoginType) => {
  return request.post<ApiResponse<[LoginResponseType, token: string]>>('/login', data)
}

// 注册接口
export const RegisterApi = (data: LoginType) => {
  return request.post<ApiResponse<null>>('/register', data)
}
