import React, { useEffect } from 'react'
import Alert, { type AlertProps } from '@useweb/ui/Alert'
import Text from '@useweb/ui/Text'

export type ErrorMessageProps = {
  error: any
  message?: string | Error | null
  sx?: AlertProps['sx']
  textSx?: AlertProps['sx']
  disableLog?: boolean
  onError?: (props: { error: any; errorMessage: string }) => any
  metadata?: object
}

export default function ErrorMessage(props: ErrorMessageProps) {
  const errorMessage =
    props.message instanceof Error ? String(props.message) : String(props.message)

  if (props.error && !props.disableLog && process.env.NODE_ENV !== 'production') {
    console.log(
      props.error instanceof Error ? String(props.error) : JSON.stringify(props.error),
    )

    if (props.metadata) {
      console.log('Metadata:', props.metadata)
    }
  }

  useEffect(() => {
    if (props.error && props.onError) {
      props.onError({
        error: props.error,
        errorMessage,
      })
    }
  }, [props.error, props.onError])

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
        text={
          props?.error?.cause?.publicErrorMessage
            ? props?.error?.cause?.publicErrorMessage
            : errorMessage === 'undefined'
              ? 'Error, please try again later'
              : errorMessage.replace(/"/g, '').replace('Error:', '') || 'Error'
        }
        sx={{
          color: 'semantic.error.200',
          fontSize: 'inherit',
          wordBreak: 'break-word',
          ...(props.textSx || {}),
        }}
      />
    </Alert>
  ) : null
}
