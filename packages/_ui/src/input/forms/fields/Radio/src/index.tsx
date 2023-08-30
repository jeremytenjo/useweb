import React, { type ReactElement, useMemo } from 'react'
import Box, { type BoxProps } from '@mui/material/Box'
import { useFormContext, type RegisterOptions } from 'react-hook-form'
import { useComponentUiTheme } from '@useweb/ui-theme'
import Text from '@useweb/ui/Text'
import MuiRadio, { type RadioProps as MuiRadioProps } from '@mui/material/Radio'

export type RadioProps<FormSchema> = {
  name: keyof FormSchema
  sx?: BoxProps['sx']
  hideErrorMessage?: boolean
  innerSx?: BoxProps['sx']
  errorSx?: BoxProps['sx']
  id?: string
  disabled?: boolean
  required?: string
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
      sx={{
        display: 'grid',
        width: 'fit-content',
        borderRadius: '6px',

        ...themeStyleOverrides,
        ...(props.sx || {}),
      }}
    >
      {props.label && (
        <Box
          data-id='Radio_label'
          className='Radio_label'
          sx={{
            mb: props.hint ? '4px' : '10px',
            fontWeight: 500,
            color: 'gray.700',
            ...(props.labelWrapperSx || {}),
          }}
        >
          {props.label}
        </Box>
      )}

      {props.hint && (
        <Text
          text={props.hint}
          className='Radio_hint'
          tag='p'
          sx={{
            color: 'gray.600',
            fontSize: '13px',
            mb: '10px',

            ...(props.hintSx || {}),
          }}
        />
      )}

      {/* Radio */}
      <div>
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
        <Text
          text={errorMessage}
          className='Radio_ErrorMessage'
          data-id={`Radio_ErrorMessage`}
          sx={{
            color: 'error.main',
            mt: 2,
            fontSize: '13px',
            ...(props.errorSx || {}),
          }}
        />
      )}
    </Box>
  )
}
