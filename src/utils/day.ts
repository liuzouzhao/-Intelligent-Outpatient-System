import dayjs from 'dayjs'

// YYYY-MM-DD
export const TimeYMD = (date: Date) => {
  return dayjs(date).format('YYYY-MM-DD')
}

// YYYY-MM-DD HH:mm:ss
export const TimeYMDHms = (date: Date) => {
  return dayjs(date).format('YYYY-MM-DD HH:mm:ss')
}
