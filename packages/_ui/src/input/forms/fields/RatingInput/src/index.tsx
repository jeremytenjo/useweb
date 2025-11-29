import React, { type ReactElement, useMemo } from 'react'
import Box, { type BoxProps } from '@mui/material/Box'
import { useFormContext, type RegisterOptions } from 'react-hook-form'
import { useComponentUiTheme } from '@useweb/ui-theme'
import MuiRatingInput, {
  type RatingProps as MuiRatingInputProps,
} from '@mui/material/Rating'
import FormFieldHeader from '@useweb/ui/FormFieldHeader'
import FormFieldError from '@useweb/ui/FormFieldError'

export type RatingInputProps<FormSchema> = {
  name: keyof FormSchema
  sx?: BoxProps['sx']
  hideErrorMessage?: boolean
  innerSx?: BoxProps['sx']
  errorSx?: BoxProps['sx']
  disabled?: boolean
  required?: string
  isRequired?: boolean
  onChange?: (newValue: { value: number }) => any
  onInputClear?: () => any
  registerProps?: RegisterOptions
  // https://react-hook-form.com/docs/useform/register#options
  validate?: RegisterOptions['validate']
  label?: ReactElement | string
  labelWrapperSx?: BoxProps['sx']
  hint?: ReactElement | string
  hintSx?: BoxProps['sx']
  forcedErrorMessage?: string
  muiRatingInputProps?: MuiRatingInputProps
  labelRightIcon?: React.ReactNode
}

/**
 * @example
 * <RatingInput name='recipeQuery' />
 */
export default function RatingInput<FormSchema>(
  defaultProps: RatingInputProps<FormSchema>,
) {
  const { props, themeStyleOverrides } = useComponentUiTheme<
    RatingInputProps<FormSchema>
  >({
    defaultProps,
    componentName: 'RatingInput',
  })
  const name = useMemo(() => {
    return props.name as string
  }, [props.name])

  const {
    register,
    watch,
    setValue,
    formState: { errors = {} },
  } = useFormContext()

  register(name, {
    required: props.isRequired ? `${props.label} is required` : props.required,
    ...(props.registerProps || {}),
    validate: props.validate,
    ...(props.registerProps?.pattern
      ? {
          ...props.registerProps?.pattern,
        }
      : {}),
  })
  const value: number = watch(name) || 0
  const error = errors[name]
  const showError =
    (error && !props.hideErrorMessage && Boolean(error?.message)) ||
    props.forcedErrorMessage
  const errorMessage = !error?.message
    ? props.forcedErrorMessage
    : error?.message instanceof Error
      ? String(error?.message).replace(/"/g, '')
      : JSON.stringify(error?.message).replace(/"/g, '')

  return (
    <Box
      data-id={`RatingInput_${name}`}
      sx={{
        display: 'grid',
        width: 'fit-content',
        borderRadius: '6px',

        ...themeStyleOverrides,
        ...(props.sx || {}),
      }}
    >
      <FormFieldHeader
        label={props.label}
        labelRightIcon={props.labelRightIcon}
        labelSx={props.labelWrapperSx}
        hint={props.hint}
        hintSx={props.hintSx}
      />

      {/* RatingInput */}
      <div>
        <MuiRatingInput
          {...(props.muiRatingInputProps || {})}
          data-id={`RatingInput_${name}_inner`}
          className='RatingInput_inner'
          value={value}
          name={name}
          onChange={(_, newValue) => {
            props.onChange && props.onChange({ value: newValue || 0 })

            setValue(name, newValue, {
              shouldValidate: true,
              shouldDirty: true,
              shouldTouch: true,
            })
          }}
          disabled={props.disabled}
        />
      </div>

      {/* Error Message */}
      {showError && (
        <FormFieldError
          errorMessage={errorMessage}
          className='RatingInput_ErrorMessage'
          data-id={`RatingInput_ErrorMessage`}
          sx={{
            ...(props.errorSx || {}),
          }}
        />
      )}
    </Box>
  )
}
