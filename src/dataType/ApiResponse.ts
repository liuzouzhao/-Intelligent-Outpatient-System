// 获取返回的数据类型
export interface ApiResponse<T> {
  code: number // 业务状态码
  msg: string // 响应消息
  data: T // 响应数据
}
