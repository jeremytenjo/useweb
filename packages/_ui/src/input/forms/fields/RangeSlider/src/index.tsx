import React, { type ReactElement, useMemo } from 'react'
import Box, { type BoxProps } from '@mui/material/Box'
import { useFormContext, type RegisterOptions } from 'react-hook-form'
import Text from '@useweb/ui/Text'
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
  min: number
  max: number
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
  type?: ValuePreviewProps['type']
}

/**
 * @example
 * <RangeSlider minName='minAge' maxName='maxAge' min={1} max={100} />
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
  const minValue: number = watch(minName) || props.min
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
  const maxValue: number = watch(maxName) || props.max
  const maxError = errors[maxName]

  const maxErrorMessage = !maxError?.message
    ? props.forcedErrorMessage
    : maxError?.message instanceof Error
    ? String(maxError?.message).replace(/"/g, '')
    : JSON.stringify(maxError?.message).replace(/"/g, '')

  const handleChange = (_: Event, newValue: MuiRangeSliderProps['value']) => {
    props.onChange && props.onChange({ value: newValue })
    const [newMinValue, newMaxValue] = newValue as [number, number]

    setValue(minName, newMinValue, {
      shouldValidate: true,
      shouldDirty: true,
      shouldTouch: true,
    })

    setValue(maxName, newMaxValue, {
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
        width: '100%',

        '& .MuiSlider-thumb:is(:hover, .Mui-active)': {
          display: 'none',
        },

        ...themeStyleOverrides,
        ...(props.sx || {}),
      }}
    >
      <FormFieldHeader {...(props.formFieldHeaderProps || {})} label={props.label} />

      {/* Inputs */}
      <Box
        data-id='Inputs'
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 2,
        }}
      >
        <ValuePreview value={minValue} type={props.type} />
        <Box component={'span'}>-</Box>
        <ValuePreview value={maxValue} type={props.type} />
      </Box>

      {/* Slider */}
      <MuiRangeSlider
        {...(props.muiRangeSliderProps || {})}
        value={value}
        onChange={handleChange}
        disabled={props.disabled}
        valueLabelDisplay='auto'
        disableSwap
        size='small'
        min={props.min}
        max={props.max}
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

type ValuePreviewProps = {
  value: number
  type: 'currency' | undefined
}

const ValuePreview = (props: ValuePreviewProps) => {
  const type: ValuePreviewProps['type'] = props.type || 'currency'
  const value = type === 'currency' ? `$${props.value.toLocaleString()}` : props.value

  return (
    <Box
      data-id='ValuePreview'
      sx={{
        height: '42px',
        borderRadius: '6px',
        border: '1px solid',
        px: '8px',
        display: 'flex',
        alignItems: 'center',
        width: '100%',
        cursor: 'pointer',
      }}
    >
      <Text text={value} tag='p' sx={{}} />
    </Box>
  )
}
