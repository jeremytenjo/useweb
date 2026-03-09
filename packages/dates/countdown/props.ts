import { bool, func, instanceOf, object, oneOfType, string } from 'prop-types'

export const defaultProps = {
  endDate: '2021-01-01',
  wrapperStyles: {},
  typographyStyles: {},
  separator: '',
  onTimeUp: () => {
    return null
  },
  noText: false,
}

export const propTypes = {
  endDate: oneOfType([string, instanceOf(Date)]),
  wrapperStyles: object,
  typographyStyles: object,
  separator: string,
  noText: bool,
  onTimeUp: func,
}
