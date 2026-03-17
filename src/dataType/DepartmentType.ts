export interface DepartmentType {
  id?: number
  name: string
  category: number
  keyPoint: string
  typicalExample: string
}

// 返回搜索科室列表
export interface ReturnDepartmentIdNameType {
  id: number
  name: string
}

// 科室分页参数
export interface DepartmentPageParamsType {
  page: number
  pageSize: number
  name: string
  category: number
  keyPoint: string
}
