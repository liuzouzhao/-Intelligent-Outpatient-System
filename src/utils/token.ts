// 本地保存 token
export const saveToken = (token: string) => {
  localStorage.setItem('token', JSON.stringify(token))
}

// 获取本地 token
export const getToken = (): string | null => {
  const token = localStorage.getItem('token')
  if (token) {
    try {
      return JSON.parse(token)
    } catch (error) {
      console.error('解析token失败:', error)
      return null
    }
  }
  return null
}

// 删除本地 token
export const clearToken = () => {
  localStorage.removeItem('token')
}
