export interface AppointmentRecordType {
  id?: number
  userId: number
  appointmentUserId: number
  appointmentUserName: string
  doctorId: number
  doctorName: string
  appointmentTime: string
  appointmentStatus?: number
}

// 预约记录分页参数
export interface AppointmentRecordPageParamsType {
  page: number
  pageSize: number
  appointmentUserName: string
  doctorName: string
  appointmentTime: string
  appointmentStatus?: number
}
