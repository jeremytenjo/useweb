import React, { type ReactElement, useMemo } from 'react'
import Box, { type BoxProps } from '@mui/material/Box'
import { useFormContext, type RegisterOptions } from 'react-hook-form'
import { useComponentUiTheme } from '@useweb/ui-theme'
import MuiRadio, { type RadioProps as MuiRadioProps } from '@mui/material/Radio'
import FormFieldHeader from '@useweb/ui/FormFieldHeader'
import FormFieldError from '@useweb/ui/FormFieldError'

export type RadioProps<FormSchema> = {
  name: keyof FormSchema
  sx?: BoxProps['sx']
  hideErrorMessage?: boolean
  innerSx?: BoxProps['sx']
  errorSx?: BoxProps['sx']
  id?: string
  disabled?: boolean
  required?: string
  isRequired?: boolean
  onChange?: (newValue: { value: boolean }) => any
  onInputClear?: () => any
  registerProps?: RegisterOptions
  // https://react-hook-form.com/docs/useform/register#options
  validate?: RegisterOptions['validate']
  label?: ReactElement | string
  labelWrapperSx?: BoxProps['sx']
  hint?: ReactElement | string
  hintSx?: BoxProps['sx']
  forcedErrorMessage?: string
  muiRadioProps?: MuiRadioProps
  labelRightIcon?: React.ReactNode
}

/**
 * @example
 * <Radio name='recipeQuery' />
 */
export default function Radio<FormSchema>(defaultProps: RadioProps<FormSchema>) {
  const { props, themeStyleOverrides } = useComponentUiTheme<RadioProps<FormSchema>>({
    defaultProps,
    componentName: 'Radio',
  })
  const name = useMemo(() => {
    return props.name as string
  }, [props.name])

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
  const value: boolean = watch(name)
  const error = errors[name]
  const showError =
    (error && !props.hideErrorMessage && Boolean(error?.message)) ||
    props.forcedErrorMessage
  const errorMessage = !error?.message
    ? props.forcedErrorMessage
    : error?.message instanceof Error
      ? String(error?.message).replace(/"/g, '')
      : JSON.stringify(error?.message).replace(/"/g, '')

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = event.target.checked

    props.onChange && props.onChange({ value: newValue })

    setValue(name, newValue, {
      shouldValidate: true,
      shouldDirty: true,
      shouldTouch: true,
    })
  }

  return (
    <Box
      data-id={`Radio_${name}`}
      data-checked={Boolean(value)}
      sx={{
        display: 'grid',
        width: 'fit-content',
        borderRadius: '6px',

        '& [data-id="Radio_wrapper"]': {
          ml: '-11px',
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

      {/* Radio */}
      <div data-id='Radio_wrapper'>
        <MuiRadio
          {...(props.muiRadioProps || {})}
          id={props.id}
          data-id={`Radio_${name}_inner`}
          className='Radio_inner'
          name={name}
          checked={Boolean(value)}
          onChange={handleChange}
          inputProps={{ 'aria-label': 'controlled' }}
          disabled={props.disabled}
        />
      </div>

      {/* Error Message */}
      {showError && (
        <FormFieldError
          errorMessage={errorMessage}
          className='Radio_ErrorMessage'
          data-id={`Radio_ErrorMessage`}
          sx={{
            ...(props.errorSx || {}),
          }}
        />
      )}
    </Box>
  )
}
