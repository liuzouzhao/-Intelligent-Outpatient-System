import request from '@/utils/request'
import type { ApiResponse } from '@/dataType/ApiResponse'
import type { DoctorType, DoctorPageParamsType } from '@/dataType/DoctorType'

// 用户预约-根据医生id修改预约次数
export const updateDoctorAppointmentCountApi = (data: DoctorType) => {
  return request.put<ApiResponse<null>>('/doctor/count', data)
}

// 根据id获取医生信息
export const getDoctorInfoByIdApi = (id: number) => {
  return request.get(`/doctor/${id}`)
}

// 修改医生信息
interface BaseDoctorType {
  id: number
  realName: string // 医生姓名
  phone: string // 账号-手机号
  password: string // 密码
  gender: number // 性别 1 男; 2 女
}
export const updateDoctorInfoApi = (data: BaseDoctorType) => {
  return request.put<ApiResponse<null>>('/doctor', data)
}

// 获取医生信息
export const getDoctorApi = (data: DoctorPageParamsType) => {
  return request.get<ApiResponse<{ rows: DoctorType[]; total: number }>>(
    `/doctor?page=${data.page}&pageSize=${data.pageSize}&realName=${data.realName}&departmentId=${data.departmentId}&category=${data.category}&gender=${data.gender}&title=${data.title}`,
  )
}

// 获取全部医生信息
export const getAllDoctorApi = () => {
  return request.get<ApiResponse<DoctorType[]>>('/doctor/all')
}

// 删除医生信息
export const deleteDoctorApi = (id: number) => {
  return request.delete(`/doctor/${id}`)
}

// 新增医生信息
export const addDoctorApi = (data: DoctorType) => {
  return request.post<ApiResponse<null>>('/doctor', data)
}
