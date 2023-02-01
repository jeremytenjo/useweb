import React from 'react'
import Alert, { type AlertProps } from '@mui/material/Alert'
import Text from '@useweb/ui/Text'

export type ErrorMessageProps = { error: any; sx?: AlertProps['sx'] }

export default function ErrorMessage(props: ErrorMessageProps) {
  const error =
    props.error instanceof Error ? String(props.error) : JSON.stringify(props.error)

  return error && error !== 'null' ? (
    <Alert
      data-id='ErrorMessage'
      severity='error'
      sx={{
        ...(props.sx || {}),
      }}
    >
      <Text
        text={error.replace(/"/g, '').replace('Error:', '')}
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
