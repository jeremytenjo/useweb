import isPast from 'date-fns/isPast'

const dateIsPast = (date) => {
  return isPast(new Date(date))
}

export default dateIsPast
