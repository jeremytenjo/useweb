import React, { type ReactElement, useMemo } from 'react'
import Box, { type BoxProps } from '@mui/material/Box'
import { useFormContext, type RegisterOptions } from 'react-hook-form'
import { useComponentUiTheme } from '@useweb/ui-theme'
import Text from '@useweb/ui/Text'
import MuiRatingInput, {
  type RatingProps as MuiRatingInputProps,
} from '@mui/material/Rating'

export type RatingInputProps<FormSchema> = {
  name: keyof FormSchema
  sx?: BoxProps['sx']
  hideErrorMessage?: boolean
  innerSx?: BoxProps['sx']
  errorSx?: BoxProps['sx']
  disabled?: boolean
  required?: string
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
  const name = useMemo(() => props.name as string, [props.name])

  const {
    register,
    watch,
    setValue,
    formState: { errors = {} },
  } = useFormContext()

  register(name, {
    required: props.required,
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
      {props.label && (
        <Box
          data-id='RatingInput_label'
          className='RatingInput_label'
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
          className='RatingInput_hint'
          tag='p'
          sx={{
            color: 'gray.600',
            fontSize: '13px',
            mb: '10px',

            ...(props.hintSx || {}),
          }}
        />
      )}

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
        <Text
          text={errorMessage}
          className='RatingInput_ErrorMessage'
          data-id={`RatingInput_ErrorMessage`}
          sx={{
            color: 'error.main',
            mt: 2,
            fontSize: '13px',
            ...(props.errorSx || {}),
          }}
        />
      )}
    </Box>
  )
}
