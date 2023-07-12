import React, { useMemo } from 'react'
import type { BoxProps } from '@useweb/ui/Box'
import Box from '@useweb/ui/Box'
import Text from '@useweb/ui/Text'
import Button from '@useweb/ui/Button'
import type { DateReturn } from '@useweb/date'
import date from '@useweb/date'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { LocalizationProvider as MuiLocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import type { MobileDatePickerProps as MuiMobileDatePickerProps } from '@mui/x-date-pickers/MobileDatePicker'
import { MobileDatePicker as MuiDatePicker } from '@mui/x-date-pickers/MobileDatePicker'
import { useComponentUiTheme } from '@useweb/ui-theme'
import { useFormContext, type RegisterOptions } from 'react-hook-form'

type DatePickerValue = string

export type DatePickerProps<FormSchema> = Omit<
  React.ComponentProps<typeof MuiDatePicker>,
  'onChange'
> & {
  name: keyof FormSchema
  label?: string
  dataId?: string
  onChange?: (selectedDate: { value: DatePickerValue }) => any
  defaultValue?: DatePickerValue
  labelWrapperSx?: BoxProps['sx']
  errorSx?: BoxProps['sx']
  required?: string
  registerProps?: RegisterOptions
  forcedErrorMessage?: string
  disabled?: boolean
  hint?: string
  hintSx?: BoxProps['sx']
}

/**
 * [API](https://mui.com/x/react-date-pickers/base-concepts/)
 *
 * @example
 * <DatePicker open={open} onClose={closeDatePicker}>Hello</DatePicker>
 */
export default function DatePicker<FormSchema>(
  defaultProps: DatePickerProps<FormSchema>,
) {
  // useweb ui theme
  const { props, themeStyleOverrides } = useComponentUiTheme<DatePickerProps<FormSchema>>(
    {
      defaultProps,
      componentName: 'DatePicker',
    },
  )

  // props
  const {
    label,
    dataId,
    labelWrapperSx,
    required,
    onChange,
    errorSx,
    registerProps,
    forcedErrorMessage,
    defaultValue = new Date(),
    disabled,
    ...muiDatePickerProps
  } = props

  const name = useMemo(() => props.name as string, [props.name])

  // form data
  const {
    register,
    watch,
    setValue,
    formState: { errors = {} },
    getValues,
  } = useFormContext()
  register(name, {
    required: required,
    onChange: () => onChange && onChange({ value: getValues(name) }),
    ...(registerProps || {}),
  })
  const value = watch(name) || defaultValue
  const error = errors[name]
  const showError = (error && Boolean(error?.message)) || forcedErrorMessage
  const errorMessage = !error?.message
    ? forcedErrorMessage
    : error?.message instanceof Error
    ? String(error?.message).replace(/"/g, '')
    : JSON.stringify(error?.message).replace(/"/g, '')

  // methods
  const handleOnChange = (newValue: DateReturn) => {
    const valueISO = newValue.toISOString()
    setValue(name, valueISO, {
      shouldValidate: true,
      shouldDirty: true,
    })

    onChange && onChange({ value: valueISO })
  }

  return (
    <Box
      data-id={dataId || name || 'DatePicker'}
      sx={{
        ...themeStyleOverrides,
      }}
    >
      {/* Label */}
      {label && (
        <Box
          data-id='DatePicker_label'
          className='DatePicker_label'
          sx={{
            mb: props.hint ? '4px' : '10px',
            fontWeight: 500,
            color: 'gray.700',
            ...(labelWrapperSx || {}),
          }}
        >
          {label}
        </Box>
      )}

      {props.hint && (
        <Text
          text={props.hint}
          tag='p'
          sx={{
            color: 'gray.600',
            fontSize: '13px',
            mb: '10px',

            ...(props.hintSx || {}),
          }}
        />
      )}

      {/* Date Picker */}
      <MuiDatePicker
        {...muiDatePickerProps}
        sx={{
          '*:not(input)': {
            borderColor: 'transparent !important',
          },
          '& input': {
            borderRadius: '6px',
            p: '9.5px 9px',
            borderWidth: '1px',
            borderStyle: 'solid',
            borderColor: 'gray.300',
            boxShadow: '0px 1px 2px rgba(16, 24, 40, 0.05)',
            fontSize: '14px',
            fontWeight: 400,
          },
          ...(muiDatePickerProps.sx || {}),
        }}
        slots={{
          actionBar: ActionBar,
          ...muiDatePickerProps.slots,
        }}
        value={date(value)}
        onChange={handleOnChange}
        disabled={disabled}
      />

      {/* Error Message */}
      {showError && (
        <Text
          text={errorMessage}
          sx={{
            color: 'error.main',
            mt: 2,
            fontSize: '14px',
            ...(errorSx || {}),
          }}
        />
      )}
    </Box>
  )
}

export const UiLocalizationProvider = (props: { children: any }) => {
  return (
    <MuiLocalizationProvider dateAdapter={AdapterDayjs}>
      {props.children}
    </MuiLocalizationProvider>
  )
}

const acceptButtonVariant = 'black' as any
const cancelButtonVariant = 'white' as any

const ActionBar = (
  props: MuiMobileDatePickerProps<any>['slots']['actionBar']['defaultProps'],
) => {
  return (
    <Box
      sx={{
        width: '100%',
        gridColumn: '1/4',
        gridRow: '3',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '8px',
        p: '8px',
      }}
    >
      <Button
        variant={cancelButtonVariant}
        name='DatePickerCancelButton'
        onClick={props.onCancel}
        sx={{}}
      >
        Cancel
      </Button>

      <Button
        variant={acceptButtonVariant}
        name='DatePickerOkButton'
        onClick={props.onAccept}
        sx={{}}
      >
        OK
      </Button>
    </Box>
  )
}
