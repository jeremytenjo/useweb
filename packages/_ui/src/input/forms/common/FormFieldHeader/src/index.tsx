import React from 'react'
import type { BoxProps } from '@useweb/ui/Box'
import Box from '@useweb/ui/Box'
import Text from '@useweb/ui/Text'
import { useComponentUiTheme } from '@useweb/ui-theme'

export type FormFieldHeaderProps = {
  sx?: BoxProps['sx']

  label?: any
  labelLeftIcon?: React.ReactNode
  labelRightIcon?: React.ReactNode
  labelSx?: BoxProps['sx']

  hint?: any
  hintSx?: any

  onClick?: () => any
}

export default function FormFieldHeader(defaultProps: FormFieldHeaderProps) {
  const { props, themeStyleOverrides } = useComponentUiTheme<FormFieldHeaderProps>({
    defaultProps,
    componentName: 'FormFieldHeader',
  })

  if (!props.label && !props.hint) {
    return null
  }

  return (
    <Box
      data-id='FormFieldHeader'
      sx={{
        mb: '7px',
        ...(themeStyleOverrides ?? {}),
        ...(props.sx || {}),
      }}
      onClick={props.onClick}
    >
      {props.label && (
        <Box
          data-id='FormFieldHeader_label'
          sx={{
            mb: props.hint ? '4px' : '1px',
            fontWeight: 500,
            color: 'neutral.600',
            display: 'flex',
            alignItems: 'center',
            gap: '5px',
            fontSize: '12px',
            ...(props.labelSx || {}),
          }}
        >
          {props.labelLeftIcon || null}
          {props.label}
          {props.labelRightIcon || null}
        </Box>
      )}

      {props.hint && (
        <Text
          data-id='FormFieldHeader_hint'
          text={props.hint}
          tag='p'
          sx={{
            color: 'gray.600',
            fontSize: '12px',
            ...(props.hintSx || {}),
          }}
        />
      )}
    </Box>
  )
}

export type FormFieldHeaderWithChildrenProps = {
  title: string
  children: any
  formFieldHeaderProps?: Partial<FormFieldHeaderProps>
  sx?: BoxProps['sx']
}

export const FormFieldHeaderWithChildren = (props: FormFieldHeaderWithChildrenProps) => {
  return (
    <Box data-id='FormFieldHeaderWithChildren' sx={props.sx}>
      <FormFieldHeader
        {...props?.formFieldHeaderProps}
        label={props.title || props.formFieldHeaderProps?.label}
      />

      {props.children}
    </Box>
  )
}
