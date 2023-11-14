import React from 'react'
import Box, { type BoxProps } from '@useweb/ui/Box'
import ReactCodeInput from 'react-verification-code-input'
import { useComponentUiTheme } from '@useweb/ui-theme'

export type VerificationCodeInputProps = {
  sx?: BoxProps['sx']

  type?: 'text' | 'number'
  onChange?: (val: string) => void
  onComplete?: (val: string) => void
  fields?: number
  loading?: boolean
  title?: string
  fieldWidth?: number
  fieldHeight?: number
  autoFocus?: boolean
  values?: string[]
  disabled?: boolean
  required?: boolean
  placeholder?: string[]
}

export default function VerificationCodeInput(defaultProps: VerificationCodeInputProps) {
  const { props, themeStyleOverrides } = useComponentUiTheme<VerificationCodeInputProps>({
    defaultProps,
    componentName: 'VerificationCodeInput',
  })
  const { sx, ...ReactCodeInputProps } = props

  return (
    <Box
      data-id='VerificationCodeInput'
      sx={{
        ...themeStyleOverrides,
        ...(sx || {}),
      }}
    >
      <ReactCodeInput {...ReactCodeInputProps} className='VerificationCodeInput_lib' />
    </Box>
  )
}
