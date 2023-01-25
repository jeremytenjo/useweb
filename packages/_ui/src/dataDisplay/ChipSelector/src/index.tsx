import React from 'react'
import Chip, { type ChipProps } from '@useweb/ui/Chip'
import Box from '@useweb/ui/Box'
import Select, { type SelectProps } from '@useweb/ui/Select'
import OutlinedInput, { type OutlinedInputProps } from '@mui/material/OutlinedInput'
import MenuItem from '@useweb/ui/MenuItem'
import { useComponentUiTheme } from '@useweb/ui-theme'

export type OptionsProps = {
  value: string
  label: string
}[]

export type ChipSelectorProps = {
  onChange?: (props: {
    selectedOptions: OptionsProps
    selectedOptionsValues: string[]
  }) => any
  defaultValues?: OptionsProps
  options?: OptionsProps
  sx?: SelectProps['sx']
  inputProps?: OutlinedInputProps
  chipProps?: ChipProps
}

/**
 * @example
 * <ChipSelector />
 */
export default function ChipSelector(defaultProps: ChipSelectorProps) {
  const { props, themeStyleOverrides } = useComponentUiTheme<ChipSelectorProps>({
    defaultProps,
    componentName: 'ChipSelector',
  })

  const { options = [] } = props
  const defaultValues =
    props.defaultValues?.map((d) => {
      return d.value
    }) || []

  const [selectValues, setSelectValues] = React.useState<string[]>(defaultValues)

  const handleChange = ({ value: currentSelectValue }) => {
    const selectedOptionsValues = currentSelectValue.map((c) => {
      return options?.find((d) => d.value === c)?.value || c
    })

    const selectedOptions = currentSelectValue.map((c) => {
      return options?.find((d) => d.value === c)
    })

    setSelectValues(selectedOptionsValues)
    props.onChange && props.onChange({ selectedOptions, selectedOptionsValues })
  }

  return (
    <Select
      name='categories'
      label='categories'
      options={[]}
      muiSelectProps={{
        multiple: true,
        value: selectValues,
        input: (
          <OutlinedInput
            id='select-multiple-chip'
            label='Chip'
            {...(props.inputProps || {})}
          />
        ),
        renderValue: (selected: any) => {
          return (
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
              {selected.map((value) => {
                return (
                  <Chip
                    key={value}
                    label={options?.find((d) => d.value === value)?.label}
                    {...(props.chipProps || {})}
                  />
                )
              })}
            </Box>
          )
        },
      }}
      onChange={handleChange}
      sx={{
        ...themeStyleOverrides,
        ...(props.sx || {}),
      }}
    >
      {options.map((c) => (
        <MenuItem key={c.value} value={c.value}>
          {c.label}
        </MenuItem>
      ))}
    </Select>
  )
}
