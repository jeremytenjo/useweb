import React from 'react'
import MenuItem, { type MenuItemProps } from '@mui/material/MenuItem'
import MuiSelect, { type SelectProps as MuiSelectProps } from '@mui/material/Select'
import { Controller, useFormContext } from 'react-hook-form'
import { BoxProps } from '@useweb/ui/Box'

export type OptionProps = {
  label: string
  value: string | number
} & MenuItemProps

export type SelectProps = {
  name: string
  label?: string
  options?: OptionProps[]
  defaultValue?: string | number
  sx?: MenuItemProps['sx']
  optionSx?: MenuItemProps['sx']
  onChange?: (props: { event: any; value: any }) => any
  muiSelectProps?: MuiSelectProps
  children?: any
  controlledValue?: SelectProps['defaultValue']
}

export default function Select({
  name,
  label,
  options = [],
  defaultValue,
  sx = {},
  onChange: hookOnChange,
  muiSelectProps = {},
  children,
  controlledValue,
  optionSx = {},
}: SelectProps) {
  const formContext = useFormContext()
  const defaultSelectedOption = defaultValue || options?.[0]?.value

  return (
    <Controller
      name={name}
      control={formContext?.control}
      defaultValue={defaultSelectedOption}
      render={({ field: { onChange, value, ref } }) => (
        <MuiSelect
          ref={ref}
          labelId={`select_${name}`}
          data-id={`select_${name}`}
          id={name}
          value={controlledValue || value}
          label={label}
          onChange={(event) => {
            onChange(event)
            hookOnChange && hookOnChange({ event, value: event.target.value })
          }}
          sx={{ ...(defaultSx as any), ...sx }}
          {...muiSelectProps}
        >
          {children ||
            options.map((o) => (
              <MenuItem
                {...o}
                key={o.value}
                sx={{
                  textTransform: 'capitalize',
                  ...(optionSx || {}),
                }}
              >
                {o.label}
              </MenuItem>
            ))}
        </MuiSelect>
      )}
    />
  )
}

const defaultSx: BoxProps['sx'] = {
  boxShadow: '0px 1px 2px rgba(16, 24, 40, 0.05)',

  '& .MuiSelect-select': {
    boxShadow: '0px 1px 2px rgba(16, 24, 40, 0.05)',
    textTransform: 'capitalize',
    borderRadius: '6px',
    py: '8px',
  },

  '& legend': {
    display: 'none',
  },

  '& fieldset': {
    top: 0,
    borderColor: 'gray.300',
  },
}
