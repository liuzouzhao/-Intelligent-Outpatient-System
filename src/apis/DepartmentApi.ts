import request from '@/utils/request'
import type { ApiResponse } from '@/dataType/ApiResponse'
import type {
  DepartmentType,
  ReturnDepartmentIdNameType,
  DepartmentPageParamsType,
} from '@/dataType/DepartmentType'
import type { DoctorType } from '@/dataType/DoctorType'

// 获取全部科室
export const getAllDepartmentApi = () => {
  return request.get<ApiResponse<DepartmentType[]>>('/department/all')
}

// 获取分页科室列表
export const getDepartmentListApi = (data: DepartmentPageParamsType) => {
  return request.get<ApiResponse<{ rows: DepartmentType[]; total: number }>>(
    `/department?page=${data.page}&pageSize=${data.pageSize}&name=${data.name}&category=${data.category}&keyPoint=${data.keyPoint}`,
  )
}

// 根据ID获取科室信息
export const getDepartmentInfoByIdApi = (id: number) => {
  return request.get<ApiResponse<DepartmentType>>(`/department/${id}`)
}

// 根据科室名查询科室
export const getDepartmentIdByNameApi = (name: string) => {
  return request.get<ApiResponse<ReturnDepartmentIdNameType[]>>(`/department/nameList/${name}`)
}

// 根据科室id查询医生信息
export const getDoctorInfoByDepartmentIdApi = (id: number) => {
  return request.get<ApiResponse<DoctorType[]>>(`/department/doctor/${id}`)
}

// 删除科室
export const deleteDepartmentApi = (id: number) => {
  return request.delete<ApiResponse<null>>(`/department/${id}`)
}

// 修改科室信息
export const updateDepartmentApi = (data: DepartmentType) => {
  return request.put<ApiResponse<null>>('/department', data)
}

// 新增科室
export const addDepartmentApi = (data: DepartmentType) => {
  return request.post<ApiResponse<null>>('/department', data)
}
