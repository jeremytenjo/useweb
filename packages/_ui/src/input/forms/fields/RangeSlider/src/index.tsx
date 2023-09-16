import React, { type ReactElement, useMemo } from 'react'
import Box, { type BoxProps } from '@mui/material/Box'
import { useFormContext, type RegisterOptions } from 'react-hook-form'
import { useComponentUiTheme } from '@useweb/ui-theme'
import MuiRangeSlider, {
  type SliderProps as MuiRangeSliderProps,
} from '@mui/material/Slider'
import type { FormFieldHeaderProps } from '@useweb/ui/FormFieldHeader'
import FormFieldHeader from '@useweb/ui/FormFieldHeader'
import FormFieldError from '@useweb/ui/FormFieldError'

export type RangeSliderProps<FormSchema> = {
  minName: keyof FormSchema
  maxName: keyof FormSchema
  sx?: BoxProps['sx']
  hideErrorMessage?: boolean
  innerSx?: BoxProps['sx']
  errorSx?: BoxProps['sx']
  disabled?: boolean
  required?: string
  onChange?: (newValue: { value: MuiRangeSliderProps['value'] }) => any
  registerProps?: RegisterOptions
  // https://react-hook-form.com/docs/useform/register#options
  validate?: RegisterOptions['validate']
  label?: ReactElement | string
  forcedErrorMessage?: string
  muiRangeSliderProps?: MuiRangeSliderProps
  formFieldHeaderProps?: FormFieldHeaderProps
}

/**
 * @example
 * <RangeSlider minName='minAge' maxName='maxAge' />
 */
export default function RangeSlider<FormSchema>(
  defaultProps: RangeSliderProps<FormSchema>,
) {
  const { props, themeStyleOverrides } = useComponentUiTheme<
    RangeSliderProps<FormSchema>
  >({
    defaultProps,
    componentName: 'RangeSlider',
  })

  const {
    register,
    watch,
    setValue,
    formState: { errors = {} },
  } = useFormContext()

  // Min Value
  const minName = useMemo(() => props.minName as string, [props.minName])
  register(minName, {
    required: props.required,
    ...(props.registerProps || {}),
    validate: props.validate,
    ...(props.registerProps?.pattern
      ? {
          ...props.registerProps?.pattern,
        }
      : {}),
  })
  const minValue: number = watch(minName) || 0
  const minError = errors[minName]
  const minErrorMessage = !minError?.message
    ? props.forcedErrorMessage
    : minError?.message instanceof Error
    ? String(minError?.message).replace(/"/g, '')
    : JSON.stringify(minError?.message).replace(/"/g, '')

  // Max Value
  const maxName = useMemo(() => props.maxName as string, [props.maxName])
  register(maxName, {
    required: props.required,
    ...(props.registerProps || {}),
    validate: props.validate,
    ...(props.registerProps?.pattern
      ? {
          ...props.registerProps?.pattern,
        }
      : {}),
  })
  const maxValue: number = watch(maxName) || 100
  const maxError = errors[maxName]

  const maxErrorMessage = !maxError?.message
    ? props.forcedErrorMessage
    : maxError?.message instanceof Error
    ? String(maxError?.message).replace(/"/g, '')
    : JSON.stringify(maxError?.message).replace(/"/g, '')

  const handleChange = (event: Event, newValue: MuiRangeSliderProps['value']) => {
    props.onChange && props.onChange({ value: newValue })
    const [minValue, maxValue] = newValue as [number, number]

    setValue(minName, minValue, {
      shouldValidate: true,
      shouldDirty: true,
      shouldTouch: true,
    })

    setValue(maxName, maxValue, {
      shouldValidate: true,
      shouldDirty: true,
      shouldTouch: true,
    })
  }

  const showError =
    (minError && !props.hideErrorMessage && Boolean(minError?.message)) ||
    (maxError && !props.hideErrorMessage && Boolean(maxError?.message)) ||
    props.forcedErrorMessage

  const value: MuiRangeSliderProps['value'] = [minValue, maxValue]

  return (
    <Box
      data-id={`RangeSlider`}
      sx={{
        display: 'grid',
        width: 'fit-content',
        borderRadius: '6px',
        cursor: 'pointer',
        userSelect: 'none',

        ...themeStyleOverrides,
        ...(props.sx || {}),
      }}
    >
      <FormFieldHeader {...(props.formFieldHeaderProps || {})} label={props.label} />

      {/* RangeSlider */}
      <MuiRangeSlider
        {...(props.muiRangeSliderProps || {})}
        value={value}
        onChange={handleChange}
        disabled={props.disabled}
        valueLabelDisplay='auto'
        disableSwap
      />

      {/* Error Message */}
      {showError && (
        <FormFieldError
          errorMessage={minErrorMessage || maxErrorMessage}
          className='RangeSlider_ErrorMessage'
          data-id={`RangeSlider_ErrorMessage`}
          sx={{
            ...(props.errorSx || {}),
          }}
        />
      )}
    </Box>
  )
}
