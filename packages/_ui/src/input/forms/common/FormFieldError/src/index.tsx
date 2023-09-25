import React from 'react'
import type { BoxProps } from '@useweb/ui/Box'
import Text from '@useweb/ui/Text'
import { useComponentUiTheme } from '@useweb/ui-theme'

export type FormFieldErrorProps = {
  errorMessage: string | undefined
  ['data-id']?: string
  sx?: BoxProps['sx']
  className?: string
}

export default function FormFieldError(defaultProps: FormFieldErrorProps) {
  const { props, themeStyleOverrides } = useComponentUiTheme<FormFieldErrorProps>({
    defaultProps,
    componentName: 'FormFieldError',
  })

  return (
    <Text
      data-id={props['data-id'] || `FormFieldError`}
      className={`FormFieldError ${props.className || ''}`}
      text={props.errorMessage || 'Error'}
      sx={{
        color: 'semantic.error.100',
        mt: 2,
        fontSize: '13px',
        ...(themeStyleOverrides ?? {}),
        ...(props.sx || {}),
      }}
    />
  )
}
