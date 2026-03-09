import { array, func, number } from 'prop-types'

export const defaultProps = {
  events: [],
  yearRange: 5,
  onEventClick: () => {
    return null
  },
}

export const propTypes = {
  events: array,
  yearRange: number,
  onEventClick: func,
}
