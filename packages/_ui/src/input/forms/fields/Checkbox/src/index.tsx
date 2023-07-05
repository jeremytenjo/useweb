import React, { type ReactElement, useMemo } from 'react'
import Box, { type BoxProps } from '@mui/material/Box'
import { useFormContext, type RegisterOptions } from 'react-hook-form'
import { useComponentUiTheme } from '@useweb/ui-theme'
import Text from '@useweb/ui/Text'
import MuiCheckbox, {
  type CheckboxProps as MuiCheckboxProps,
} from '@mui/material/Checkbox'

export type CheckboxProps<FormSchema> = {
  name: keyof FormSchema
  sx?: BoxProps['sx']
  hideErrorMessage?: boolean
  innerSx?: BoxProps['sx']
  errorSx?: BoxProps['sx']
  id?: string
  disabled?: boolean
  required?: string
  onChange?: (newValue: { value: string | number }) => any
  onInputClear?: () => any
  registerProps?: RegisterOptions
  // https://react-hook-form.com/docs/useform/register#options
  validate?: RegisterOptions['validate']
  label?: ReactElement | string
  labelWrapperSx?: BoxProps['sx']
  hint?: ReactElement | string
  hintSx?: BoxProps['sx']
  forcedErrorMessage?: string
  muiCheckboxProps?: MuiCheckboxProps
}

/**
 * @example
 * <Checkbox name='recipeQuery' />
 */
export default function Checkbox<FormSchema>(defaultProps: CheckboxProps<FormSchema>) {
  const { props, themeStyleOverrides } = useComponentUiTheme<CheckboxProps<FormSchema>>({
    defaultProps,
    componentName: 'Checkbox',
  })
  const name = useMemo(() => props.name as string, [props.name])

  const {
    register,
    watch,
    setValue,
    formState: { errors = {} },
    getValues,
  } = useFormContext()

  register(name, {
    required: props.required,
    onChange: () => props.onChange && props.onChange({ value: getValues(name) }),
    ...(props.registerProps || {}),
    validate: props.validate,
    ...(props.registerProps?.pattern
      ? {
          ...props.registerProps?.pattern,
        }
      : {}),
  })
  const value = watch(name) || 0
  const error = errors[name]
  const showError =
    (error && !props.hideErrorMessage && Boolean(error?.message)) ||
    props.forcedErrorMessage
  const errorMessage = !error?.message
    ? props.forcedErrorMessage
    : error?.message instanceof Error
    ? String(error?.message).replace(/"/g, '')
    : JSON.stringify(error?.message).replace(/"/g, '')

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setValue(name, event.target.checked, {
      shouldValidate: true,
      shouldDirty: true,
      shouldTouch: true,
    })
  }

  return (
    <Box
      data-id={`Checkbox_${name}`}
      sx={{
        display: 'grid',
        width: 'fit-content',
        borderRadius: '6px',

        ...themeStyleOverrides,
        ...(props.sx || {}),
      }}
    >
      {props.label && (
        <Box
          data-id='Checkbox_label'
          className='Checkbox_label'
          sx={{
            mb: props.hint ? '4px' : '10px',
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
          className='Checkbox_hint'
          tag='p'
          sx={{
            color: 'gray.600',
            fontSize: '13px',
            mb: '10px',

            ...(props.hintSx || {}),
          }}
        />
      )}

      {/* Checkbox */}
      <div>
        <MuiCheckbox
          id={props.id}
          data-id={`Checkbox_${name}_inner`}
          className='Checkbox_inner'
          name={name}
          value={value}
          onChange={handleChange}
          inputProps={{ 'aria-label': 'controlled' }}
          disabled={props.disabled}
          {...(props.muiCheckboxProps || {})}
        />
      </div>

      {/* Error Message */}
      {showError && (
        <Text
          text={errorMessage}
          className='Checkbox_ErrorMessage'
          data-id={`Checkbox_ErrorMessage`}
          sx={{
            color: 'error.main',
            mt: 2,
            fontSize: '14px',
            ...(props.errorSx || {}),
          }}
        />
      )}
    </Box>
  )
}
