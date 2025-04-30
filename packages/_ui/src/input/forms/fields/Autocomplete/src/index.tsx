import React from 'react'
import { type BoxProps } from '@mui/material/Box'
import { useComponentUiTheme } from '@useweb/ui-theme'
import Popper from '@useweb/ui/Popper'
import MuiAutocomplete, {
  type AutocompleteProps as MuiAutocompleteProps,
} from '@mui/material/Autocomplete'
import TextField, { type TextFieldProps } from '@mui/material/TextField'

export type AutocompleteProps<
  DataSchema extends {
    id: any
  },
> = {
  id: string
  options: DataSchema[]
  hitComponent: React.FC<{ hit: DataSchema; query: string; onClose: () => any }>
  placeholder: string
  getOptionLabel: (props: { option: DataSchema }) => string
  onTextfieldChange?: (props: { value: string }) => any
  sx?: BoxProps['sx']
  textFieldProps?: TextFieldProps
  muiAutocompleteProps?: Partial<MuiAutocompleteProps<any, any, any, any>>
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
      PopperComponent={(p) => {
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
                color: 'neutral.600',

                '& .MuiAutocomplete-noOptions': {
                  color: 'neutral.600',
                },
              },
            }}
            placement='bottom-start'
          />
        )
      }}
      {...props.muiAutocompleteProps}
      disablePortal
      key={autocompleKey}
      id={props.id}
      options={props.options || []}
      getOptionLabel={(option: any) => {
        return props.getOptionLabel({ option })
      }}
      filterOptions={(x) => {
        return x
      }}
      sx={{
        width: 300,
        ...(themeStyleOverrides || {}),
        ...(props.sx || {}),
      }}
      renderOption={(liProps, option) => {
        const handleOnclose = () => {
          resetAutocomplete()
        }

        console.log('option', option)

        return (
          <div {...(liProps as any)} key={option.id}>
            <props.hitComponent
              hit={option}
              onClose={handleOnclose}
              query={props.textFieldProps?.slotProps?.input?.name || ''}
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
            InputProps={{
              ...params.InputProps,
              ...(props.textFieldProps?.InputProps || {}),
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
                color: 'neutral.600',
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
