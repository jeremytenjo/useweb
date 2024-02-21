import React, { useMemo, type ReactElement } from 'react'
import { Controller, useFormContext } from 'react-hook-form'
import Box, { type BoxProps } from '@useweb/ui/Box'
import NativeSelect, { type NativeSelectProps } from '@mui/material/NativeSelect'
import FormFieldHeader from '@useweb/ui/FormFieldHeader'
import { useComponentUiTheme } from '@useweb/ui-theme'

export type OptionProps<OptionValueSchema = string | number> = {
  label: string
  value: OptionValueSchema
}

export type SelectProps<FormSchema, OptionValueSchema> = {
  name: keyof FormSchema
  placeholder?: string
  options?: OptionProps<OptionValueSchema>[]
  defaultValue?: OptionValueSchema
  sx?: NativeSelectProps['sx']
  optionSx?: NativeSelectProps['sx']
  onChange?: (props: { event: any; value: any }) => any
  muiSelectProps?: NativeSelectProps
  children?: any
  controlledValue?: SelectProps<FormSchema, OptionValueSchema>['defaultValue']
  label?: ReactElement | string
  labelWrapperSx?: BoxProps['sx']
  hint?: ReactElement | string
  hintSx?: BoxProps['sx']
  disabled?: boolean
  labelRightIcon?: React.ReactNode
}

export default function Select<FormSchema, OptionValueSchema>(
  defaultProps: SelectProps<FormSchema, OptionValueSchema>,
) {
  const { props, themeStyleOverrides } = useComponentUiTheme<
    SelectProps<FormSchema, OptionValueSchema>
  >({
    defaultProps,
    componentName: 'Select',
  })

  const {
    name: rawName,
    options = [],
    defaultValue,
    sx = {},
    onChange: hookOnChange,
    muiSelectProps = {},
    children,
    controlledValue,
    optionSx = {},
    disabled,
  } = props
  const name = useMemo(() => rawName as string, [rawName])
  const formContext = useFormContext()
  const defaultSelectedOption =
    formContext?.control?._defaultValues?.[name] || defaultValue || options?.[0]?.value

  return (
    <Box
      data-id='Select'
      sx={{
        width: '100%',
        ...(themeStyleOverrides ?? {}),
      }}
    >
      <FormFieldHeader
        label={props.label}
        labelRightIcon={props.labelRightIcon}
        hint={props.hint}
        hintSx={props.hintSx}
      />

      <Controller
        name={name}
        control={formContext?.control}
        defaultValue={defaultSelectedOption}
        render={({ field: { onChange, value, ref } }) => {
          const handleOnChange: any = (event: React.ChangeEvent<HTMLSelectElement>) => {
            onChange(event)
            hookOnChange && hookOnChange({ event, value: event.target.value })
          }

          return (
            <NativeSelect
              ref={ref}
              data-id={`select_${name}`}
              id={name}
              value={controlledValue || value}
              onChange={handleOnChange}
              disabled={disabled}
              sx={{ ...(defaultSx as any), ...sx }}
              {...muiSelectProps}
            >
              {children ||
                options.map((o) => {
                  // needed in order to allow value to be passed to the option, prevent ts error
                  const optionProps: any = {
                    value: o.value,
                  }
                  return (
                    <Box
                      component={'option'}
                      key={o.value}
                      {...optionProps}
                      sx={{
                        textTransform: 'capitalize',
                        ...(optionSx || {}),
                      }}
                    >
                      {o.label}
                    </Box>
                  )
                })}
            </NativeSelect>
          )
        }}
      />
    </Box>
  )
}

const defaultSx: BoxProps['sx'] = {
  width: '100%',
  backgroundColor: 'neutral.100',
  boxShadow: '0px 1px 2px rgba(16, 24, 40, 0.05)',
  borderWidth: '1px !important',
  borderColor: 'gray.300',
  borderStyle: 'solid',
  borderRadius: '6px',
  px: '8px',

  '&::after, &::before': {
    borderBottom: 'none !important',
  },

  '& select': {
    textTransform: 'capitalize',
    fontSize: '14px',
    height: '42px',
    p: 0,

    '&:focus': {
      backgroundColor: 'initial',
    },
  },
}
