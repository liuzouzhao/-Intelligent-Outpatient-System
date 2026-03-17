import request from '@/utils/request'
import type { ApiResponse } from '@/dataType/ApiResponse'
import type { UserType, UserPageParamsType } from '@/dataType/UserType'

// 根据用户id查询该用户的就诊人信息
export const getPatientListByIdApi = (id: number) => {
  return request.get<ApiResponse<UserType[]>>(`/user/patient/${id}`)
}

// 根据 用户名 和 身份证 查询用户信息
export const getUserIdByIdAndIdCardApi = (data: {
  realName: string
  phone: string
  password: string
  idCard: string
}) => {
  return request.post<ApiResponse<number>>('/user/byNameAndIdCard', data)
}

// 添加就诊人信息
export const addPatientApi = (ids: number[]) => {
  return request.put<ApiResponse<null>>(`/user/addPatient/${ids}`)
}

// 删除就诊人信息
export const deletePatientApi = (ids: number[]) => {
  return request.delete(`/user/deletePatient/${ids}`)
}

// 根据id获取用户信息
export const getUserByIdApi = (id: number) => {
  return request.get<ApiResponse<UserType>>(`/user/${id}`)
}

// 修改用户信息
export const updateUserApi = (data: UserType) => {
  return request.post<ApiResponse<null>>('/user/update', data)
}

// 获取用户信息
export const getUserApi = (data: UserPageParamsType) => {
  return request.get<ApiResponse<{ rows: UserType[]; total: number }>>(
    `/user?page=${data.page}&pageSize=${data.pageSize}&realName=${data.realName}&phone=${data.phone}&gender=${data.gender}`,
  )
}

// 获取全部用户信息
export const getAllUserApi = () => {
  return request.get<ApiResponse<UserType[]>>('/user/all')
}

// 删除用户
export const deleteUserApi = (id: number) => {
  return request.delete<ApiResponse<null>>(`/user/${id}`)
}
