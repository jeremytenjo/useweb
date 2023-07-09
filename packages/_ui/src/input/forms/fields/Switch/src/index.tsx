import React, { useMemo } from 'react'
import MuiSwitch, { type SwitchProps as MuiSwitchProps } from '@mui/material/Switch'
import { Controller, useFormContext } from 'react-hook-form'
import FormControlLabel, {
  type FormControlLabelProps,
} from '@mui/material/FormControlLabel'

export type SwitchProps<FormSchema> = {
  name: keyof FormSchema
  label?: string
  labelPlacement?: FormControlLabelProps['labelPlacement']
  defaultValue?: boolean
  sx?: MuiSwitchProps['sx']
  onChange?: (props: { event: any; value: any }) => any
  muiSwitchProps?: MuiSwitchProps
  children?: any
  formControlLabelProps?: Partial<FormControlLabelProps>
  disabled?: boolean
}

export default function Switch<FormSchema>({
  name: rawName,
  defaultValue,
  sx = {},
  onChange: hookOnChange,
  muiSwitchProps = {},
  label,
  labelPlacement = 'end',
  formControlLabelProps = {} as any,
  disabled,
}: SwitchProps<FormSchema>) {
  const formContext = useFormContext()
  const name = useMemo(() => rawName as string, [rawName])

  return (
    <Controller
      name={name}
      control={formContext?.control}
      defaultValue={Boolean(defaultValue)}
      render={({ field: { onChange, value, ref } }) => (
        <FormControlLabel
          sx={{
            position: 'relative',
            height: 'auto',
            width: 'auto',
            clip: 'auto',
            overflow: 'auto',
            margin: 'auto',
            ...sx,
          }}
          {...formControlLabelProps}
          control={
            <MuiSwitch
              defaultChecked={Boolean(defaultValue)}
              ref={ref}
              data-id={`switch_${name}`}
              id={name}
              value={value}
              onChange={(event, newValue) => {
                onChange(event)
                hookOnChange && hookOnChange({ event, value: newValue })
              }}
              disabled={disabled}
              {...muiSwitchProps}
            />
          }
          label={label}
          labelPlacement={labelPlacement}
        />
      )}
    />
  )
}
