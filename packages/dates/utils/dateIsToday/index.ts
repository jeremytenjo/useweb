import isToday from 'date-fns/isToday'

const dateIsToday = (date) => {
  return isToday(new Date(date))
}

export default dateIsToday
