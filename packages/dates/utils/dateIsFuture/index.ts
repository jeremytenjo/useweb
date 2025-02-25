import isFuture from 'date-fns/isFuture'

const dateIsFuture = (date) => {
  return isFuture(new Date(date))
}

export default dateIsFuture
