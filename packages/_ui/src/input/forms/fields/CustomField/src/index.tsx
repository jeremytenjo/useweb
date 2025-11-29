import type React from 'react'
import { useMemo } from 'react'
import type { BoxProps } from '@useweb/ui/Box'
import Box from '@useweb/ui/Box'
import { useFormContext } from '@useweb/ui/Form'
import type { FormFieldErrorProps } from '@useweb/ui/FormFieldError'
import FormFieldError from '@useweb/ui/FormFieldError'
import FormFieldHeader, { type FormFieldHeaderProps } from '@useweb/ui/FormFieldHeader'
import type { RegisterOptions } from 'react-hook-form'

export type CustomFieldProps<FormSchema, Name extends keyof FormSchema> = {
  name: Name
  children: React.ReactNode
  'data-id'?: string
  header?: FormFieldHeaderProps
  error?: FormFieldErrorProps
  sx?: BoxProps['sx']
  forcedErrorMessage?: string
  onChange?: (newValue: { value: FormSchema[Name] }) => any
  isRequired?: boolean
  required?: string
  registerProps?: RegisterOptions
  validate?: RegisterOptions['validate']
}

export default function CustomField<FormSchema, Name extends keyof FormSchema>(
  props: CustomFieldProps<FormSchema, Name>,
) {
  const formContext = useFormContext()
  const name = useMemo(() => {
    return props.name as string
  }, [props.name])
  formContext.register(name, {
    required: props.isRequired
      ? `${props.header?.label || name} is required`
      : props.required,
    onChange: () => {
      return props.onChange && props.onChange({ value: formContext.getValues(name) })
    },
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

  const dataId = props['data-id'] || 'CustomField'

  return (
    <Box
      data-id={dataId}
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
          data-id={`${dataId}_ErrorMessage`}
          {...props.error}
        />
      )}
    </Box>
  )
}

export type UseCustomFieldProps<FormSchema, Name extends keyof FormSchema> = {
  name: Name
}

export function useCustomField<FormSchema, Name extends keyof FormSchema>(
  props: UseCustomFieldProps<FormSchema, Name>,
) {
  const formContext = useFormContext<FormSchema>()
  const name = useMemo(() => {
    return props.name as string
  }, [props.name])
  const value = formContext.watch(name as any) as FormSchema[Name]
  const defaultValues = formContext.control?._defaultValues?.[
    props.name as string
  ] as FormSchema[Name]

  const setValue = (p: { value: FormSchema[Name] }) => {
    formContext.setValue(name as any, p.value as any, {
      shouldValidate: true,
      shouldDirty: true,
      shouldTouch: true,
    })
  }

  return { value, setValue, defaultValues, formContext }
}
