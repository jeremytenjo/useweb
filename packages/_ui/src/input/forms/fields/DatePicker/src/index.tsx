import type React from 'react'
import { useMemo } from 'react'
import type { DateReturn } from '@useweb/date'
import date from '@useweb/date'
import type { BoxProps } from '@useweb/ui/Box'
import Box from '@useweb/ui/Box'
import Button from '@useweb/ui/Button'
import FormFieldError from '@useweb/ui/FormFieldError'
import FormFieldHeader from '@useweb/ui/FormFieldHeader'
import { DefaultTextFieldClearComponent } from '@useweb/ui/TextField'
import { useComponentUiTheme } from '@useweb/ui-theme'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { usePickerActionsContext } from '@mui/x-date-pickers/hooks'
import { LocalizationProvider as MuiLocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { MobileDatePicker as MuiDatePicker } from '@mui/x-date-pickers/MobileDatePicker'
import type { PickersActionBarProps } from '@mui/x-date-pickers/PickersActionBar'
import { type RegisterOptions, useFormContext } from 'react-hook-form'

// Value is a string in ISO format
export type DatePickerValue = string

export type DatePickerProps<FormSchema> = Omit<
  React.ComponentProps<typeof MuiDatePicker>,
  'onChange'
> & {
  name: keyof FormSchema
  label?: string
  dataId?: string
  onChange?: (selectedDate: { value: DatePickerValue }) => any
  labelWrapperSx?: BoxProps['sx']
  errorSx?: BoxProps['sx']
  required?: string
  isRequired?: boolean
  registerProps?: RegisterOptions
  forcedErrorMessage?: string
  disabled?: boolean
  hint?: string
  hintSx?: BoxProps['sx']
  labelRightIcon?: React.ReactNode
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
    dataId,
    required,
    onChange,
    errorSx,
    registerProps,
    forcedErrorMessage,
    disabled,
    label,
    ...muiDatePickerProps
  } = props

  const name = useMemo(() => {
    return props.name as string
  }, [props.name])

  // form data
  const {
    register,
    watch,
    setValue,
    formState: { errors = {} },
    getValues,
    control,
  } = useFormContext()
  register(name, {
    required: props.isRequired ? `${label} is required` : required,
    onChange: () => {
      return onChange && onChange({ value: getValues(name) })
    },
    ...(registerProps || {}),
  })
  const formDefaultValue = control?._defaultValues?.[props.name as string]
  const value = watch(name) || formDefaultValue
  const error = errors[name]
  const showError = (error && Boolean(error?.message)) || forcedErrorMessage
  const errorMessage = !error?.message
    ? forcedErrorMessage
    : error?.message instanceof Error
      ? String(error?.message).replace(/"/g, '')
      : JSON.stringify(error?.message).replace(/"/g, '')

  // methods
  const handleOnChange = (newValue: DateReturn) => {
    // return if value is a string, means that the user has not selected a date
    if (typeof newValue === 'string') {
      return
    }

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
      <FormFieldHeader
        label={label}
        labelRightIcon={props.labelRightIcon}
        labelSx={props.labelWrapperSx}
        hint={props.hint}
        hintSx={props.hintSx}
      />

      {/* Date Picker */}
      <Box
        data-id='DatePickerInputWrapper'
        sx={{
          position: 'relative',
        }}
      >
        <MuiDatePicker
          {...muiDatePickerProps}
          sx={{
            '*': {
              cursor: 'pointer',
            },
            '*:not(input)': {
              borderColor: 'transparent !important',
            },
            '& input': {
              borderRadius: '6px',
              p: '9.5px 9px',
              borderWidth: '1px',
              borderStyle: 'solid',
              boxShadow: '0px 1px 2px rgba(16, 24, 40, 0.05)',
              fontSize: '14px',
              fontWeight: 400,

              ...(!value && {
                color: '#BCBEC0',
              }),
            },

            '& .MuiInputBase-root': {
              paddingRight: '0 !important',
            },

            ...(muiDatePickerProps.sx || {}),
          }}
          slots={{
            actionBar: ActionBar,
            ...muiDatePickerProps.slots,
          }}
          value={value ? date(value) : null}
          onChange={handleOnChange}
          disabled={disabled}
          className={!value ? 'DatePicker_EmptyValue' : ''}
        />

        <DefaultTextFieldClearComponent
          sx={{
            position: 'absolute',
            right: '8px',
            top: '50%',
            transform: 'translate(0px, -50%)',
            cursor: 'pointer',
          }}
          value={value}
          onClick={() => {
            setValue(name, null, {
              shouldValidate: true,
              shouldDirty: true,
            })
          }}
        />
      </Box>

      {/* Error Message */}
      {showError && (
        <FormFieldError
          errorMessage={errorMessage}
          sx={{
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

const ActionBar = (_props: PickersActionBarProps) => {
  const { acceptValueChanges, cancelValueChanges } = usePickerActionsContext()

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
        data-id='DatePickerCancelButton'
        name='DatePickerCancelButton'
        variant={cancelButtonVariant}
        onClick={cancelValueChanges}
        sx={{}}
      >
        Cancel
      </Button>

      <Button
        data-id='DatePickerOkButton'
        name='DatePickerOkButton'
        variant={acceptButtonVariant}
        onClick={acceptValueChanges}
        sx={{}}
      >
        OK
      </Button>
    </Box>
  )
}
