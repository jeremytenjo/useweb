import React from 'react'
import MuiAlertTitle, {
  type AlertTitleProps as MuiAlertTitleProps,
} from '@mui/material/AlertTitle'

export type AlertTitleProps = MuiAlertTitleProps

/**
 * [API](https://mui.com/material-ui/api/alert-title/)
 *
 * [Demo](https://mui.com/material-ui/react-alert-title/)
 *
 * @example
 * <AlertTitle>Hello</AlertTitle>
 */
export default function AlertTitle(props: AlertTitleProps) {
  return <MuiAlertTitle {...props} />
}
