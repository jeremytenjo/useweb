import React, { type ReactElement, useMemo, useState } from 'react'
import Box, { type BoxProps } from '@mui/material/Box'
import { useFormContext, type RegisterOptions } from 'react-hook-form'
import Text from '@useweb/ui/Text'
import Dialog from '@useweb/ui/Dialog'
import Button from '@useweb/ui/Button'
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
  isRequired?: boolean
  onChange?: (newValue: { value: MuiRangeSliderProps['value'] }) => any
  registerProps?: RegisterOptions
  // https://react-hook-form.com/docs/useform/register#options
  validate?: RegisterOptions['validate']
  label?: ReactElement | string
  forcedErrorMessage?: string
  muiRangeSliderProps?: MuiRangeSliderProps
  formFieldHeaderProps?: FormFieldHeaderProps
  labelPrefix?: ValuePreviewProps['labelPrefix']
  minValueAffix?: string
  maxValueAffix?: string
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
  const minName = useMemo(() => {
    return props.minName as string
  }, [props.minName])
  register(minName, {
    required: props.isRequired ? `${props.label} is required` : props.required,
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
  const maxName = useMemo(() => {
    return props.maxName as string
  }, [props.maxName])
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

  const handleChange = (_: any, newValue: MuiRangeSliderProps['value']) => {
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
        '& .MuiSlider-root': {
          m: 'auto',
          width: '95%',
        },

        '& .MuiSlider-thumb:is(:hover, .Mui-active)': {
          boxShadow: 'none',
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
          mb: 1,
        }}
      >
        <ValuePreview
          minOrMax='min'
          value={minValue}
          label={props.label}
          currentMinValue={minValue}
          currentMaxValue={maxValue}
          labelPrefix={props.labelPrefix}
          minValue={props.min}
          maxValue={props.max}
          onChange={(p) => {
            handleChange(null, [p.value, maxValue])
          }}
          valueAffix={props.minValueAffix}
        />
        <Box component={'span'} data-id='RangeSlider_divider'>
          -
        </Box>
        <ValuePreview
          minOrMax='max'
          currentMinValue={minValue}
          currentMaxValue={maxValue}
          label={props.label}
          value={maxValue}
          labelPrefix={props.labelPrefix}
          minValue={props.min}
          maxValue={props.max}
          onChange={(p) => {
            handleChange(null, [minValue, p.value])
          }}
          valueAffix={props.maxValueAffix}
        />
      </Box>

      {/* Slider */}
      <MuiRangeSlider
        valueLabelDisplay='off'
        size='small'
        {...(props.muiRangeSliderProps || {})}
        value={value}
        onChange={handleChange}
        disabled={props.disabled}
        disableSwap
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
  label: RangeSliderProps<any>['label']
  value: number
  labelPrefix?: string
  onChange: (props: { value: number }) => any
  minValue: number
  maxValue: number
  minOrMax: 'min' | 'max'
  currentMinValue: number
  currentMaxValue: number
  valueAffix: string
}

const ValuePreview = (props: ValuePreviewProps) => {
  const labelPrefix: ValuePreviewProps['labelPrefix'] = props.labelPrefix || ''
  const value = `${labelPrefix}${Number(props.value).toLocaleString()}`
  const [openDialog, setOpenDialog] = useState(false)
  const [inputValue, setInputValue] = useState('' as any)

  let disabled =
    props.minOrMax === 'min'
      ? inputValue > props.currentMaxValue
      : inputValue < props.currentMinValue

  disabled = inputValue < props.minValue || inputValue > props.maxValue

  const onEnter = () => {
    if (!disabled) {
      props.onChange({ value: inputValue })
      setInputValue('')
      setOpenDialog(false)
    }
  }

  const valueText = `${value}${props.valueAffix || ''}`

  return (
    <>
      <Box
        data-id='ValuePreview'
        onClick={() => {
          return setOpenDialog(true)
        }}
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
        <Text text={valueText} tag='p' sx={{}} />
      </Box>

      <Dialog
        open={openDialog}
        onClose={() => {
          return setOpenDialog(false)
        }}
      >
        {typeof props.label === 'string' ? (
          <FormFieldHeader
            label={`${props.minOrMax} ${props.label}`}
            sx={{
              textTransform: 'capitalize',
            }}
          />
        ) : (
          props.label
        )}

        <Box
          data-id='ValuePreview'
          component={'input'}
          type='number'
          autoFocus
          value={inputValue}
          onChange={(e: any) => {
            setInputValue(e.target.value)
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              onEnter()
            }
          }}
          placeholder={String(valueText)}
          sx={{
            height: '42px',
            borderRadius: '6px',
            border: '1px solid',
            px: '8px',
            mb: 2,
            width: '100%',
          }}
        />

        <Button name='Set' sx={{}} onClick={onEnter} disabled={disabled}>
          Set
        </Button>
      </Dialog>
    </>
  )
}
