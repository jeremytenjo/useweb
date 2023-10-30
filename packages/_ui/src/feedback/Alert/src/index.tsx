import React from 'react'
import type { AlertColor as MuiAlertColor } from '@mui/material/Alert'
import MuiAlert, { type AlertProps as MuiAlertProps } from '@mui/material/Alert'
import type { AlertTitleProps } from '@mui/material/AlertTitle'
import AlertTitle from '@mui/material/AlertTitle'

export type AlertProps = MuiAlertProps & {
  titleProps?: Partial<AlertTitleProps>
}

export type AlertColor = MuiAlertColor

/**
 * [API](https://mui.com/material-ui/api/button/)
 *
 * [Demo](https://mui.com/material-ui/react-button/)
 *
 * @example
 * <Alert>Hello</Alert>
 */
export default function Alert(props: AlertProps) {
  const { children, ...rest } = props

  return (
    <MuiAlert {...rest} data-severity={props.severity}>
      {props.title && (
        <AlertTitle
          {...(props.titleProps || {})}
          sx={{
            fontSize: '17px',
            fontWeight: 'bold',
            ...props.titleProps?.sx,
          }}
        >
          {props.title}
        </AlertTitle>
      )}

      {children}
    </MuiAlert>
  )
}
