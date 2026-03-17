export interface UserType {
  id: number
  userType: number // 关联ID
  realName: string // 用户姓名
  idCard: string // 身份证号码
  phone: string // 账号-手机号
  password: string // 密码
  emergencyContact: string // 紧急联系人
  gender: number // 性别 1 男; 2 女
}

// 用户分页参数
export interface UserPageParamsType {
  page: number
  pageSize: number
  realName: string
  phone: string
  gender: number
}
