import request from '@/utils/request'
import type { ApiResponse } from '@/dataType/ApiResponse'
import type {
  AppointmentRecordType,
  AppointmentRecordPageParamsType,
} from '@/dataType/AppointmentrecordType'

// 添加预约记录
export const addAppointmentRecordApi = (data: AppointmentRecordType) => {
  return request.post<ApiResponse<AppointmentRecordType>>('appointmentrecord', data)
}

// 根据用户id，医生id，预约时间查询预约记录
export const getAppointmentRecordNumberByIdApi = (data: AppointmentRecordType) => {
  return request.post('appointmentrecord/number', data)
}

// 根据用户账号id获取预约记录
export const getAppointmentRecordByUserIdApi = (id: number) => {
  return request.get<ApiResponse<AppointmentRecordType[]>>(`appointmentrecord/${id}`)
}

// 取消预约
export const cancelAppointmentRecordApi = (data: AppointmentRecordType) => {
  return request.post<ApiResponse<null>>('/appointmentrecord/cancel', data)
}

// 删除预约记录
export const deleteAppointmentRecordApi = (id: number) => {
  return request.delete<ApiResponse<null>>(`/appointmentrecord/${id}`)
}

// 根据医生id和预约状态获取预约状态记录
export const getAppointmentRecordByDoctorIdAndStatusApi = (ids: number[]) => {
  return request.get<ApiResponse<AppointmentRecordType[]>>(`/appointmentrecord/doctor/${ids}`)
}

// 修改预约记录的状态
export const updateAppointmentRecordApi = (data: AppointmentRecordType) => {
  return request.post('/appointmentrecord/status', data)
}

// 获取分页预约记录列表
export const getAppointmentRecordListApi = (data: AppointmentRecordPageParamsType) => {
  return request.get<ApiResponse<{ rows: AppointmentRecordType[]; total: number }>>(
    `/appointmentrecord?page=${data.page}&pageSize=${data.pageSize}&appointmentUserName=${data.appointmentUserName}&doctorName=${data.doctorName}&appointmentTime=${data.appointmentTime}&appointmentStatus=${data.appointmentStatus}`,
  )
}

// 获取所有预约记录
export const getAllAppointmentRecordApi = () => {
  return request.get<ApiResponse<AppointmentRecordType[]>>('/appointmentrecord/all')
}
