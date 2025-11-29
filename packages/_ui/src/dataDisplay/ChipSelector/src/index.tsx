import React, { type ReactElement, useEffect, useMemo, useState } from 'react'
import Box, { type BoxProps } from '@useweb/ui/Box'
import Button from '@useweb/ui/Button'
import Chip, { type ChipProps } from '@useweb/ui/Chip'
import FormFieldHeader from '@useweb/ui/FormFieldHeader'
import MenuItem from '@useweb/ui/MenuItem'
import { useComponentUiTheme } from '@useweb/ui-theme'
import OutlinedInput, { type OutlinedInputProps } from '@mui/material/OutlinedInput'
import Select, { type SelectProps } from '@mui/material/Select'
import { useFormContext } from 'react-hook-form'

export type OptionsProps = {
  label: string
  value: string | number
}[]

type SelectedOptionsValues = string[]

export type ChipSelectorProps<FormSchema> = {
  name: keyof FormSchema
  placeholder?: string
  onChange?: (props: {
    selectedOptions: OptionsProps
    selectedOptionsValues: SelectedOptionsValues
  }) => any
  options?: OptionsProps
  sx?: SelectProps['sx']
  inputProps?: OutlinedInputProps
  chipProps?: ChipProps
  capitalizeOptionLabel?: boolean
  label?: ReactElement | string
  labelWrapperSx?: BoxProps['sx']
  hint?: ReactElement | string
  hintSx?: BoxProps['sx']
  defaultValues?: SelectedOptionsValues
  disabled?: boolean
  labelRightIcon?: React.ReactNode
}

/**
 * @example
 * <ChipSelector />
 */
export default function ChipSelector<FormSchema>(
  defaultProps: ChipSelectorProps<FormSchema>,
) {
  const [openSelection, setopenSelection] = useState(false)

  const { props, themeStyleOverrides } = useComponentUiTheme<
    ChipSelectorProps<FormSchema>
  >({
    defaultProps,
    componentName: 'ChipSelector',
  })

  const form = useFormContext()
  const name = useMemo(() => {
    return props.name as string
  }, [props.name])

  if (!props.name) {
    throw new Error('ChipSelector missing name prop')
  }

  const { options = [], placeholder = props.name, capitalizeOptionLabel = true } = props

  const [selectValues, setSelectValues] = React.useState<(string | number)[]>(
    props.defaultValues || form.control?._defaultValues?.[name] || [],
  )

  useEffect(() => {
    const defaultValues = props.defaultValues || form.control?._defaultValues?.[name]

    if (defaultValues) {
      setSelectValues(defaultValues)
    }
  }, [props.defaultValues, form.control?._defaultValues?.[name]])

  const handleChange = ({ value: currentSelectValue }) => {
    const selectedOptionsValues = currentSelectValue.map((c) => {
      return (
        options?.find((d) => {
          return d.value === c
        })?.value || c
      )
    })

    const selectedOptions = currentSelectValue.map((c) => {
      return options?.find((d) => {
        return d.value === c
      })
    })

    setSelectValues(selectedOptionsValues)

    form.setValue(name, selectedOptionsValues, {
      shouldDirty: true,
      shouldTouch: true,
      shouldValidate: true,
    })

    props.onChange && props.onChange({ selectedOptions, selectedOptionsValues })
  }

  return (
    <Box
      data-id='ChipSelector'
      sx={{
        width: '100%',
        '& .MuiSelect-multiple': {
          px: '8px',
        },
      }}
    >
      <FormFieldHeader
        label={props.label}
        labelRightIcon={props.labelRightIcon}
        labelSx={props.labelWrapperSx}
        hint={props.hint}
        hintSx={props.hintSx}
      />

      <Select
        open={openSelection}
        disabled={props.disabled}
        onClose={() => {
          setopenSelection(false)
        }}
        onOpen={() => {
          setopenSelection(true)
        }}
        name={name}
        placeholder={props.placeholder || name}
        displayEmpty
        multiple
        value={selectValues}
        input={
          <OutlinedInput
            id='select-multiple-chip'
            label='Chip'
            {...(props.inputProps || {})}
          />
        }
        renderValue={(selected: any) => {
          if (selected?.length === 0) {
            return (
              <span
                className='text-placeholder'
                style={{
                  textTransform: 'capitalize',
                }}
              >
                {placeholder as any}
              </span>
            )
          }

          return (
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
              {selected.map((value) => {
                const item = options?.find((d) => {
                  return d.value === value
                })

                return (
                  <Chip
                    key={item?.value}
                    label={item?.label}
                    sx={{
                      textTransform: 'capitalize',
                      height: '23px',
                    }}
                    {...(props.chipProps || {})}
                  />
                )
              })}
            </Box>
          )
        }}
        onChange={(event) => {
          handleChange({ value: event.target.value })
        }}
        sx={{
          width: '100%',
          boxShadow: '0px 1px 2px rgba(16, 24, 40, 0.05)',
          borderRadius: '6px',
          backgroundColor: 'neutral.100',
          '& fieldset': {
            top: 0,
          },

          '& legend': {
            display: 'none',
          },

          '& .MuiSelect-select': {
            py: '9.5px',
            fontSize: '14px',
          },

          '& fieldset.MuiOutlinedInput-notchedOutline[aria-hidden="true"]': {
            top: 0,
            borderWidth: '1px !important',
          },

          ...themeStyleOverrides,
          ...(props.sx || {}),
        }}
      >
        {options.map((c) => {
          return (
            <MenuItem key={c.value} value={c.value}>
              {capitalizeOptionLabel ? capitalize({ string: c.label }) : c.label}
            </MenuItem>
          )
        })}

        <Button
          name='close chip selector'
          key={'close-chip-selector'}
          onClick={() => {
            setopenSelection(false)
          }}
          sx={{
            position: 'sticky',
            bottom: '0px',
            mb: '-8px',
          }}
        >
          Save Selection ({selectValues.length})
        </Button>
      </Select>
    </Box>
  )
}

type CapitalizeFirstLetterProps = { string: string }

function capitalize({ string }: CapitalizeFirstLetterProps) {
  return string.charAt(0).toUpperCase() + string.slice(1)
}
