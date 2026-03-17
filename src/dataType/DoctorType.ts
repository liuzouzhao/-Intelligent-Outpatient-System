// 返回医生信息
export interface DoctorType {
  id: number
  userType?: number // 关联ID
  realName: string // 医生姓名
  phone: string // 账号-手机号
  password: string // 密码
  gender: number // 性别 1 男; 2 女
  neighborhood: string // 擅长领域
  departmentId: number // 科室编号
  category: number // 科室类别
  title: number // 职称
  totalConsultations: number // 总咨询次数
  TodayCount: number // 今日咨询次数
  TomorrowCount: number // 明日咨询次数
}

// 医生分页参数
export interface DoctorPageParamsType {
  page: number
  pageSize: number
  realName: string
  departmentId: number
  category: number
  gender: number
  title: number
}
