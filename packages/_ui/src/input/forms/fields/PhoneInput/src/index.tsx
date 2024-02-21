import React, { type ReactElement, useMemo } from 'react'
import Box, { type BoxProps } from '@mui/material/Box'
import { useFormContext, type RegisterOptions } from 'react-hook-form'
import { useComponentUiTheme } from '@useweb/ui-theme'
import FormFieldHeader from '@useweb/ui/FormFieldHeader'
import FormFieldError from '@useweb/ui/FormFieldError'
import { inputFieldSx } from '@useweb/ui/TextField'
// https://gitlab.com/catamphetamine/react-phone-number-input
import type { FeatureProps } from 'react-phone-number-input'
import PhoneInputLib, { type Country } from 'react-phone-number-input'

export type PhoneInputProps<FormSchema> = {
  name: keyof FormSchema
  sx?: BoxProps['sx']
  hideErrorMessage?: boolean
  innerSx?: BoxProps['sx']
  errorSx?: BoxProps['sx']
  disabled?: boolean
  required?: string
  isRequired?: boolean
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
  defaultCountry?: Country
  placeholder?: string
  phoneInputLibProps?: FeatureProps<any>
}

/**
 * @example
 * <PhoneInput name='recipeQuery' />
 */
export default function PhoneInput<FormSchema>(
  defaultProps: PhoneInputProps<FormSchema>,
) {
  const { props, themeStyleOverrides } = useComponentUiTheme<PhoneInputProps<FormSchema>>(
    {
      defaultProps,
      componentName: 'PhoneInput',
    },
  )
  const name = useMemo(() => props.name as string, [props.name])

  const {
    register,
    watch,
    setValue,
    formState: { errors = {} },
  } = useFormContext()

  register(name, {
    required: props.isRequired ? `${props.label} is required` : props.required,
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

  return (
    <Box
      data-id={`PhoneInput_${name}`}
      sx={{
        display: 'grid',
        width: '100%',
        borderRadius: '6px',

        '& .PhoneInput': {
          display: 'grid',
          width: '100%',
          gridTemplateColumns: props.disabled ? '8px 1fr' : '40px 1fr',
          borderWidth: '1px',
          borderStyle: 'solid',
          borderColor: 'gray.300',
          boxShadow: '0px 1px 2px rgba(16, 24, 40, 0.05)',
          borderRadius: '6px',
          backgroundColor: 'neutral.100',
          height: '42px',

          '& .PhoneInputCountry': {
            position: 'relative',
            alignSelf: 'stretch',
            display: 'flex',
            alignItems: 'center',
            marginRight: '2px',

            '& select': {
              position: 'absolute',
              top: '0',
              left: '0',
              height: '100%',
              width: '100%',
              zIndex: '1',
              border: '0',
              opacity: '0',
              cursor: 'pointer',
              overflow: 'hidden',
            },

            '& .PhoneInputCountryIcon': {
              width: '100%',
              height: '25px',
              display: props.disabled ? 'none' : 'block',
              overflow: 'hidden',

              '& img': {
                transform: 'scale(0.7)',
                borderRadius: '6px',
              },
            },
          },

          '& input': {
            ...(inputFieldSx as any),
          },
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

      {/* PhoneInput */}
      <PhoneInputLib
        {...(props.phoneInputLibProps || {})}
        defaultCountry={props.defaultCountry || 'US'}
        placeholder={props.placeholder || name}
        value={value}
        onChange={(newValue) => {
          props.onChange && props.onChange({ value: newValue as any })

          setValue(name, newValue, {
            shouldValidate: true,
            shouldDirty: true,
            shouldTouch: true,
          })
        }}
        disabled={props.disabled}
      />

      {/* Error Message */}
      {showError && (
        <FormFieldError
          errorMessage={errorMessage}
          className='PhoneInput_ErrorMessage'
          data-id={`PhoneInput_ErrorMessage`}
          sx={{
            ...(props.errorSx || {}),
          }}
        />
      )}
    </Box>
  )
}
