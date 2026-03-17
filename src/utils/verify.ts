// 身份证校验
export const validateIdCard = (idCard: string) => {
  const reg = /^[1-9]\d{5}(18|19|20)\d{2}(0[1-9]|1[0-2])(0[1-9]|[1-2]\d|3[0-1])\d{3}(\d|X|x)$/
  const isValid = reg.test(idCard)
  if (!idCard || idCard.length === 0) return '*请设置身份证号'
  else {
    if (isValid) return ''
    else {
      return '*身份证格式不正确'
    }
  }
}

// 手机号校验
export const validatePhone = (phone: string) => {
  const reg = /^1[3-9]\d{9}$/
  const isValid = reg.test(phone)
  if (!phone || phone.length === 0) return '*请设置手机号'
  if (isValid) return ''
  return '*手机号格式不正确'
}

// 密码校验
export const validatePassword = (password: string) => {
  if (password.length < 6 || password.length > 10) return '*密码需6-10位且包含字母和数字'
  const isValid = /^(?=.*[a-zA-Z])(?=.*\d)/.test(password)
  if (!password || password.length === 0) return '*请设置密码'
  if (isValid) return ''
  return '*密码需6-10位且包含字母和数字'
}

// 将密码转换成星号
export const maskPassword = (password: string) => {
  // 将所有字符转换为星号
  return '*'.repeat(password.length)
}

// 用户名校验
export const validateRealName = (realName: string) => {
  if (realName.length < 2 || realName.length > 10) return '*用户名需2-10位包含字母和数字字符'
  const isValid = /^(?=.*[a-zA-Z])(?=.*\d)/.test(realName)
  if (!realName || realName.length === 0) return '*请填写姓名'
  else {
    if (isValid) return ''
    else {
      return realName.length < 2 ? '*至少2个字符' : realName.length > 10 ? '*不能超过10个字符' : ''
    }
  }
}
