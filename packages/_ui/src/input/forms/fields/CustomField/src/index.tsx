import React, { useMemo } from 'react'
import type { BoxProps } from '@useweb/ui/Box'
import Box from '@useweb/ui/Box'
import { type RegisterOptions } from 'react-hook-form'
import FormFieldHeader, { type FormFieldHeaderProps } from '@useweb/ui/FormFieldHeader'
import type { FormFieldErrorProps } from '@useweb/ui/FormFieldError'
import FormFieldError from '@useweb/ui/FormFieldError'
import { useFormContext } from '@useweb/ui/Form'

export type CustomFieldProps<FormSchema> = {
  name: keyof FormSchema
  children: React.ReactNode
  header?: FormFieldHeaderProps
  error?: FormFieldErrorProps
  sx?: BoxProps['sx']
  forcedErrorMessage?: string
  onChange?: (newValue: { value: FormSchema[keyof FormSchema] }) => any
  isRequired?: boolean
  required?: string
  registerProps?: RegisterOptions
  validate?: RegisterOptions['validate']
}

export default function CustomField<FormSchema>(props: CustomFieldProps<FormSchema>) {
  const formContext = useFormContext()
  const name = useMemo(() => props.name as string, [props.name])
  formContext.register(name, {
    required: props.isRequired
      ? `${props.header?.label || name} is required`
      : props.required,
    onChange: () =>
      props.onChange && props.onChange({ value: formContext.getValues(name) }),
    ...(props.registerProps || {}),
    validate: props.validate,
  })
  const error = formContext?.formState?.errors?.[name]
  const errorMessage = !error?.message
    ? props.forcedErrorMessage
    : error?.message instanceof Error
    ? String(error?.message).replace(/"/g, '')
    : JSON.stringify(error?.message).replace(/"/g, '')

  const showError = (error && Boolean(error?.message)) || props.forcedErrorMessage

  return (
    <Box
      data-id='CustomField'
      sx={{
        ...props.sx,
      }}
    >
      {/* Header */}
      <FormFieldHeader {...props.header} />

      {/* Content */}
      {props.children}

      {/* Error */}
      {showError && (
        <FormFieldError
          errorMessage={errorMessage}
          data-id={`CustomField_ErrorMessage`}
          {...props.error}
        />
      )}
    </Box>
  )
}
