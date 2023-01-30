import React from 'react'
import MuiSwitch, { type SwitchProps as MuiSwitchProps } from '@mui/material/Switch'
import { Controller, useFormContext } from 'react-hook-form'

export type SwitchProps = {
  name: string
  defaultValue?: string | number
  sx?: object
  onChange?: (props: { event: any; value: any }) => any
  muiSwitchProps?: MuiSwitchProps
  children?: any
}

export default function Switch({
  name,
  defaultValue,
  sx = {},
  onChange: hookOnChange,
  muiSwitchProps = {},
}: SwitchProps) {
  const formContext = useFormContext()

  return (
    <Controller
      name={name}
      control={formContext?.control}
      defaultValue={Boolean(defaultValue)}
      render={({ field: { onChange, value, ref } }) => (
        <MuiSwitch
          ref={ref}
          data-id={`switch_${name}`}
          id={name}
          value={value}
          onChange={(event, newValue) => {
            onChange(event)
            hookOnChange && hookOnChange({ event, value: newValue })
          }}
          sx={{ ...sx }}
          {...muiSwitchProps}
        />
      )}
    />
  )
}
