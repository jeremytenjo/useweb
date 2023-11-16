import React, { type ReactElement, useMemo } from 'react'
import Box, { type BoxProps } from '@mui/material/Box'
import { useFormContext, type RegisterOptions } from 'react-hook-form'
import { useComponentUiTheme } from '@useweb/ui-theme'
import FormFieldHeader from '@useweb/ui/FormFieldHeader'
import FormFieldError from '@useweb/ui/FormFieldError'
import { inputFieldSx } from '@useweb/ui/TextField'
// https://gitlab.com/catamphetamine/react-phone-number-input
import type { FeatureProps } from 'react-phone-number-input'

export type AutocompleteProps<FormSchema> = {
  name: keyof FormSchema
  sx?: BoxProps['sx']
  hideErrorMessage?: boolean
  innerSx?: BoxProps['sx']
  errorSx?: BoxProps['sx']
  disabled?: boolean
  required?: string
  onChange?: (newValue: { value: number }) => any
  onInputClear?: () => any
  registerProps?: RegisterOptions
  // https://react-hook-form.com/docs/useform/register#options
  validate?: RegisterOptions['validate']
  label?: ReactElement | string
  labelWrapperSx?: BoxProps['sx']
  hint?: ReactElement | string
  hintSx?: BoxProps['sx']
  forcedErrorMessage?: string
  labelRightIcon?: React.ReactNode
  placeholder?: string
  phoneInputLibProps?: FeatureProps<any>
}

/**
 * @example
 * <Autocomplete name='recipeQuery' />
 */
export default function Autocomplete<FormSchema>(
  defaultProps: AutocompleteProps<FormSchema>,
) {
  const { props, themeStyleOverrides } = useComponentUiTheme<
    AutocompleteProps<FormSchema>
  >({
    defaultProps,
    componentName: 'Autocomplete',
  })
  const name = useMemo(() => props.name as string, [props.name])

  const {
    register,
    watch,
    setValue,
    formState: { errors = {} },
  } = useFormContext()

  register(name, {
    required: props.required,
    ...(props.registerProps || {}),
    validate: props.validate,
    ...(props.registerProps?.pattern
      ? {
          ...props.registerProps?.pattern,
        }
      : {}),
  })
  const value: string = watch(name) || ''
  const error = errors[name]
  const showError =
    (error && !props.hideErrorMessage && Boolean(error?.message)) ||
    props.forcedErrorMessage
  const errorMessage = !error?.message
    ? props.forcedErrorMessage
    : error?.message instanceof Error
    ? String(error?.message).replace(/"/g, '')
    : JSON.stringify(error?.message).replace(/"/g, '')

  console.log(setValue, value)

  return (
    <Box
      data-id={`Autocomplete_${name}`}
      sx={{
        display: 'grid',
        width: '100%',
        borderRadius: '6px',

        '& input': {
          ...(inputFieldSx as any),
        },

        ...themeStyleOverrides,
        ...(props.sx || {}),
      }}
    >
      <FormFieldHeader
        label={props.label}
        labelRightIcon={props.labelRightIcon}
        labelSx={props.labelWrapperSx}
        hint={props.hint}
        hintSx={props.hintSx}
      />
      {/* Autocomplete */}
      Autocomplete
      {/* Error Message */}
      {showError && (
        <FormFieldError
          errorMessage={errorMessage}
          className='Autocomplete_ErrorMessage'
          data-id={`Autocomplete_ErrorMessage`}
          sx={{
            ...(props.errorSx || {}),
          }}
        />
      )}
    </Box>
  )
}
