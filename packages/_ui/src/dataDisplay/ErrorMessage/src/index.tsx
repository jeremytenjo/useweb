import React from 'react'
import Alert, { type AlertProps } from '@mui/material/Alert'
import Text from '@useweb/ui/Text'

export type ErrorMessageProps = {
  message: string | Error | null
  error: any
  sx?: AlertProps['sx']
  textSx?: AlertProps['sx']
  disableLog?: boolean
}

export default function ErrorMessage(props: ErrorMessageProps) {
  const errorMessage =
    props.message instanceof Error ? String(props.message) : String(props.message)

  if (props.error && !props.disableLog && process.env.NODE_ENV !== 'production') {
    console.log(
      props.error instanceof Error ? String(props.error) : JSON.stringify(props.error),
    )
  }

  return props.error ? (
    <Alert
      data-id='ErrorMessage'
      severity='error'
      sx={{
        height: 'fit-content',
        ...(props.sx || {}),
      }}
    >
      <Text
        text={errorMessage.replace(/"/g, '').replace('Error:', '')}
        sx={{
          color: 'error.main',
          textAlign: ['center', , 'left'],
          fontSize: '14px',
          maxWidth: '400px',
          ...(props.textSx || {}),
        }}
      />
    </Alert>
  ) : null
}
