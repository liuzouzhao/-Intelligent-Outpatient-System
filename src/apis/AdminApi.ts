import request from '@/utils/request'
import type { ApiResponse } from '@/dataType/ApiResponse'
import type { AdminType } from '@/dataType/AdminType'

// 根据id获取管理员信息
export const getAdminInfoByIdApi = (id: number) => {
  return request.get<ApiResponse<AdminType>>(`/admin/${id}`)
}

// 修改管理员信息
export const updateAdminInfoApi = (data: AdminType) => {
  return request.put<ApiResponse<AdminType>>(`/admin`, data)
}
