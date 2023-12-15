import React from 'react'
import type { AlertColor as MuiAlertColor } from '@mui/material/Alert'
import MuiAlert, { type AlertProps as MuiAlertProps } from '@mui/material/Alert'
import type { AlertTitleProps } from '@mui/material/AlertTitle'
import AlertTitle from '@mui/material/AlertTitle'
import type { SkeletonProps } from '@useweb/ui/Skeleton'
import Skeleton from '@useweb/ui/Skeleton'

export type AlertProps = MuiAlertProps & {
  titleProps?: Partial<AlertTitleProps> & {
    loading?: boolean
  }
  skeletonProps?: Partial<SkeletonProps>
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
  const { children, titleProps, skeletonProps, ...rest } = props
  const { loading, ...titlePropsRest } = titleProps || {}

  return (
    <MuiAlert
      {...rest}
      data-severity={props.severity}
      data-has-title={String(Boolean(props?.title))}
    >
      {props.title && (
        <Skeleton {...(skeletonProps || {})} loading={loading}>
          <AlertTitle
            {...(titlePropsRest || {})}
            sx={{
              fontSize: '16px',
              fontWeight: 'bold',
              ...titlePropsRest?.sx,
            }}
          >
            {props.title}
          </AlertTitle>
        </Skeleton>
      )}

      {children}
    </MuiAlert>
  )
}
