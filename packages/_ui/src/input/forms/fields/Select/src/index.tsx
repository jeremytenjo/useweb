import React, { type ReactElement } from 'react'
import MenuItem, { type MenuItemProps } from '@mui/material/MenuItem'
import MuiSelect, { type SelectProps as MuiSelectProps } from '@mui/material/Select'
import { Controller, useFormContext } from 'react-hook-form'
import Box, { type BoxProps } from '@useweb/ui/Box'
import Text from '@useweb/ui/Text'
import NativeSelect from '@mui/material/NativeSelect'

export type OptionProps = {
  label: string
  value: string | number
} & MenuItemProps

export type SelectProps = {
  name: string
  placeholder?: string
  options?: OptionProps[]
  defaultValue?: string | number
  sx?: MenuItemProps['sx']
  optionSx?: MenuItemProps['sx']
  onChange?: (props: { event: any; value: any }) => any
  muiSelectProps?: MuiSelectProps
  children?: any
  controlledValue?: SelectProps['defaultValue']
  label?: ReactElement | string
  labelWrapperSx?: BoxProps['sx']
  hint?: ReactElement | string
  hintSx?: BoxProps['sx']
}

export default function Select({
  name,
  options = [],
  defaultValue,
  sx = {},
  onChange: hookOnChange,
  muiSelectProps = {},
  children,
  controlledValue,
  optionSx = {},
  ...props
}: SelectProps) {
  const formContext = useFormContext()
  const defaultSelectedOption = defaultValue || options?.[0]?.value

  return (
    <Box
      data-id='Select'
      sx={{
        width: '100%',
      }}
    >
      {props.label && (
        <Box
          data-id='select_label'
          className='select_label'
          sx={{
            mb: props.hint ? '3px' : '10px',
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
          tag='p'
          sx={{
            color: 'gray.600',
            fontSize: '13px',
            mb: '10px',
            ...(props.hintSx || {}),
          }}
        />
      )}

      <Controller
        name={name}
        control={formContext?.control}
        defaultValue={defaultSelectedOption}
        render={({ field: { onChange, value, ref } }) => (
          <NativeSelect
            ref={ref}
            data-id={`select_${name}`}
            id={name}
            value={controlledValue || value}
            label={props.placeholder}
            onChange={(event) => {
              onChange(event)
              hookOnChange && hookOnChange({ event, value: event.target.value })
            }}
            sx={{ ...(defaultSx as any), ...sx }}
            {...muiSelectProps}
          >
            {children ||
              options.map((o) => (
                <Box
                  component={'option'}
                  key={o.value}
                  {...(o as any)}
                  sx={{
                    textTransform: 'capitalize',
                    ...(optionSx || {}),
                  }}
                >
                  {o.label}
                </Box>
              ))}
          </NativeSelect>
        )}
      />
    </Box>
  )
}

const defaultSx: BoxProps['sx'] = {
  width: '100%',
  backgroundColor: 'white.main',

  '&:hover': {
    '&& fieldset': {
      borderColor: 'gray.300',
    },
  },

  '& .MuiNativeSelect-select': {
    boxShadow: '0px 1px 2px rgba(16, 24, 40, 0.05)',
    textTransform: 'capitalize',
    borderRadius: '6px',
    py: '8px',
  },

  '& legend': {
    display: 'none',
  },

  '& fieldset.MuiOutlinedInput-notchedOutline[aria-hidden="true"]': {
    top: 0,
    borderWidth: '1px !important',
    borderColor: 'gray.300',
  },
}
