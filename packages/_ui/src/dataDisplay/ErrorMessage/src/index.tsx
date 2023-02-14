import React from 'react'
import Alert, { type AlertProps } from '@mui/material/Alert'
import Text from '@useweb/ui/Text'

export type ErrorMessageProps = {
  message: string | Error
  error: any
  sx?: AlertProps['sx']
  logError?: boolean
}

export default function ErrorMessage(props: ErrorMessageProps) {
  const { logError = true } = props
  const error =
    props.error instanceof Error ? String(props.error) : JSON.stringify(props.error)

  const errorMessage =
    props.message instanceof Error ? String(props.message) : String(props.message)

  if (process.env.NODE_ENV !== 'production' && error && logError) {
    console.error(error)
  }

  return error && error !== 'null' ? (
    <Alert
      data-id='ErrorMessage'
      severity='error'
      sx={{
        ...(props.sx || {}),
      }}
    >
      <Text
        text={
          errorMessage.replace(/"/g, '').replace('Error:', '') ||
          error.replace(/"/g, '').replace('Error:', '')
        }
        sx={{
          color: 'error.main',
          textAlign: ['center', , 'left'],
          fontSize: '14px',
          maxWidth: '400px',
        }}
      />
    </Alert>
  ) : null
}
