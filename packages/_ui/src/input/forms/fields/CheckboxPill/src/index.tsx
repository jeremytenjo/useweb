import React, { type ReactElement, useMemo } from 'react'
import Box, { type BoxProps } from '@mui/material/Box'
import { useFormContext, type RegisterOptions } from 'react-hook-form'
import { useComponentUiTheme } from '@useweb/ui-theme'
import type { FormFieldHeaderProps } from '@useweb/ui/FormFieldHeader'
import FormFieldHeader from '@useweb/ui/FormFieldHeader'
import FormFieldError from '@useweb/ui/FormFieldError'
import Pill from '@useweb/ui/Pill'

export type CheckboxPillProps<FormSchema> = {
  name: keyof FormSchema
  title: string
  sx?: BoxProps['sx']
  hideErrorMessage?: boolean
  innerSx?: BoxProps['sx']
  errorSx?: BoxProps['sx']
  id?: string
  disabled?: boolean
  required?: string
  onChange?: (newValue: { value: boolean }) => any
  onInputClear?: () => any
  registerProps?: RegisterOptions
  // https://react-hook-form.com/docs/useform/register#options
  validate?: RegisterOptions['validate']
  label?: ReactElement | string
  forcedErrorMessage?: string
  formFieldHeaderProps?: FormFieldHeaderProps
  placeLabelRight?: boolean
  placeLabelLeft?: boolean
  horizontal?: boolean
  preventLabelClick?: boolean
  disableCheckIconHoverEffect?: boolean
}

/**
 * @example
 * <CheckboxPill name='recipeQuery' />
 */
export default function CheckboxPill<FormSchema>(
  defaultProps: CheckboxPillProps<FormSchema>,
) {
  const { props, themeStyleOverrides } = useComponentUiTheme<
    CheckboxPillProps<FormSchema>
  >({
    defaultProps,
    componentName: 'CheckboxPill',
  })
  const name = useMemo(() => props.name as string, [props.name])
  const placeLabelRight =
    props.placeLabelRight === undefined ? true : props.placeLabelRight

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
  const value: boolean = watch(name)
  const error = errors[name]
  const showError =
    (error && !props.hideErrorMessage && Boolean(error?.message)) ||
    props.forcedErrorMessage
  const errorMessage = !error?.message
    ? props.forcedErrorMessage
    : error?.message instanceof Error
    ? String(error?.message).replace(/"/g, '')
    : JSON.stringify(error?.message).replace(/"/g, '')

  const handleChange = () => {
    const newValue = !value

    props.onChange && props.onChange({ value: newValue })

    setValue(name, newValue, {
      shouldValidate: true,
      shouldDirty: true,
      shouldTouch: true,
    })
  }

  const onLabelClick = () => {
    if (!props.preventLabelClick) {
      handleChange()
    }
  }

  return (
    <Box
      data-id={`CheckboxPill`}
      data-field-name={`CheckboxPill_${name}`}
      sx={{
        display: 'grid',
        width: '100%',
        borderRadius: '6px',
        cursor: !props.preventLabelClick ? 'pointer' : 'default',
        userSelect: 'none',
        pointerEvents: props.disabled ? 'none' : 'auto',

        ...themeStyleOverrides,
        ...(props.sx || {}),
      }}
    >
      <Box
        data-id='CheckboxPillTop'
        onClick={onLabelClick}
        sx={{
          display: 'grid',
          width: '100%',
          justifyContent: 'start',
          ...(placeLabelRight || props.horizontal || props.placeLabelLeft
            ? {
                gridAutoFlow: 'column',
                alignItems: 'center',
                gridTemplateColumns: 'auto 1fr',
                gap: 1,
                '& [data-id="FormFieldHeader"]': {
                  mb: 0,
                },
              }
            : {}),

          ...(props.disableCheckIconHoverEffect
            ? {
                '& .MuiButtonBase-root.MuiCheckboxPill-root': {
                  backgroundColor: 'transparent !important',
                },
              }
            : {}),
        }}
      >
        {!placeLabelRight && !props.placeLabelLeft && (
          <FormFieldHeader {...(props.formFieldHeaderProps || {})} label={props.label} />
        )}

        {props.placeLabelLeft && (
          <FormFieldHeader {...(props.formFieldHeaderProps || {})} label={props.label} />
        )}

        {/* CheckboxPill */}
        <Pill label={props.title} selected={value} onClick={handleChange} />

        {placeLabelRight && (
          <FormFieldHeader {...(props.formFieldHeaderProps || {})} label={props.label} />
        )}
      </Box>

      {/* Error Message */}
      {showError && (
        <FormFieldError
          errorMessage={errorMessage}
          className='CheckboxPill_ErrorMessage'
          data-id={`CheckboxPill_ErrorMessage`}
          sx={{
            ...(props.errorSx || {}),
          }}
        />
      )}
    </Box>
  )
}
