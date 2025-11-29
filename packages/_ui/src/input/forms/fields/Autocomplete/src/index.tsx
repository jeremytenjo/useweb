import React from 'react'
import Popper from '@useweb/ui/Popper'
import { useComponentUiTheme } from '@useweb/ui-theme'
import MuiAutocomplete, {
  type AutocompleteProps as MuiAutocompleteProps,
} from '@mui/material/Autocomplete'
import type { BoxProps } from '@mui/material/Box'
import TextField, { type TextFieldProps } from '@mui/material/TextField'

export type AutocompleteProps<
  DataSchema extends {
    id: any
  },
> = {
  id: string
  options: DataSchema[]
  hitComponent: React.FC<{
    hit: DataSchema
    inputValue: string
    onClose: () => any
    index: number
  }>
  placeholder: string
  getOptionLabel: (props: { option: DataSchema }) => string
  onSelect?: (props: { value: DataSchema }) => any
  onTextfieldChange?: (props: { value: string }) => any
  sx?: BoxProps['sx']
  textFieldProps?: TextFieldProps
  muiAutocompleteProps?: Partial<MuiAutocompleteProps<any, any, any, any>>
  // use when you want to fetch new data on every keystroke
  disableAutoFilter?: boolean
  limit?: number
}

/**
 * @example
 * <Autocomplete name='recipeQuery' />
 */
export default function Autocomplete<
  DataSchema extends {
    id: any
  },
>(defaultProps: AutocompleteProps<DataSchema>) {
  const { props, themeStyleOverrides } = useComponentUiTheme<
    AutocompleteProps<DataSchema>
  >({
    defaultProps,
    componentName: 'Autocomplete',
  })
  const [autocompleKey, setAutocompleKey] = React.useState(0)

  const resetAutocomplete = () => {
    setAutocompleKey(autocompleKey + 1)
  }

  return (
    <MuiAutocomplete
      slots={{
        popper: (p) => {
          return (
            <Popper
              {...p}
              sx={{
                pt: 1,
                '& .MuiPaper-root': {
                  backgroundColor: 'neutral.100',
                  border: `1px solid`,
                  borderColor: 'neutral.300',
                  borderRadius: '14px',

                  '& .MuiAutocomplete-noOptions': {
                    color: 'neutral.600',
                  },
                },
              }}
              placement='bottom-start'
            />
          )
        },
      }}
      {...props.muiAutocompleteProps}
      onChange={(_, value) => {
        if (props.onSelect) {
          props.onSelect?.({ value })
        }
      }}
      disablePortal
      key={autocompleKey}
      id={props.id}
      options={props.options || []}
      getOptionLabel={(option: any) => {
        return props.getOptionLabel({ option })
      }}
      filterOptions={
        props.disableAutoFilter
          ? (x) => {
              return x
            }
          : props?.muiAutocompleteProps?.filterOptions
      }
      sx={{
        width: 300,
        ...(themeStyleOverrides || {}),
        ...(props.sx || {}),
      }}
      renderOption={(liProps, option, state) => {
        const handleOnclose = () => {
          resetAutocomplete()
        }

        if (props?.limit) {
          if (state.index >= props.limit) {
            return null
          }
        }

        return (
          <div {...(liProps as any)} key={option.id}>
            <props.hitComponent
              hit={option}
              onClose={handleOnclose}
              inputValue={state.inputValue || ''}
              index={state.index}
            />
          </div>
        )
      }}
      renderInput={(params) => {
        return (
          <TextField
            data-id={'AutocompleteTextField'}
            {...props.textFieldProps}
            {...params}
            onChange={(event) => {
              props.onTextfieldChange?.({ value: event.currentTarget.value })
            }}
            placeholder={props.placeholder}
            slotProps={{
              input: {
                ...params.InputProps,
                ...(props.textFieldProps?.slotProps?.input || {}),
              },
            }}
            sx={{
              border: `1px solid`,
              borderColor: 'neutral.300',
              borderRadius: '14px',
              color: 'neutral.600',

              '& .MuiInputBase': {
                p: '8px !important',
              },

              '& fieldset': {
                border: 'none',
              },

              '& .MuiInputBase-root': {
                pr: '8px !important',
              },

              '& .MuiAutocomplete-endAdornment': {
                display: 'none',
              },

              '& input': {
                p: '0px !important',
                fontSize: '14px',
                '&::placeholder': {
                  color: 'neutral.100',
                },
              },

              ...(props?.textFieldProps?.sx || {}),
            }}
          />
        )
      }}
    />
  )
}
