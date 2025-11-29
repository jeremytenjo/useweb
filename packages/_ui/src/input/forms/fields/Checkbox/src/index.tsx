import React, { type ReactElement, useEffect, useMemo } from 'react'
import Box, { type BoxProps } from '@mui/material/Box'
import { useFormContext, type RegisterOptions } from 'react-hook-form'
import { useComponentUiTheme } from '@useweb/ui-theme'
import MuiCheckbox, {
  type CheckboxProps as MuiCheckboxProps,
} from '@mui/material/Checkbox'
import type { FormFieldHeaderProps } from '@useweb/ui/FormFieldHeader'
import FormFieldHeader from '@useweb/ui/FormFieldHeader'
import FormFieldError from '@useweb/ui/FormFieldError'

export type CheckboxProps<FormSchema> = {
  name: keyof FormSchema
  sx?: BoxProps['sx']
  hideErrorMessage?: boolean
  innerSx?: BoxProps['sx']
  errorSx?: BoxProps['sx']
  id?: string
  disabled?: boolean
  required?: string
  isRequired?: boolean
  onChange?: (newValue: { value: boolean }) => any
  onInputClear?: () => any
  registerProps?: RegisterOptions
  // https://react-hook-form.com/docs/useform/register#options
  validate?: RegisterOptions['validate']
  label?: ReactElement | string
  forcedErrorMessage?: string
  muiCheckboxProps?: MuiCheckboxProps
  formFieldHeaderProps?: FormFieldHeaderProps
  placeLabelRight?: boolean
  placeLabelLeft?: boolean
  horizontal?: boolean
  preventLabelClick?: boolean
  disableCheckIconHoverEffect?: boolean
  enableControlledValue?: {
    value: boolean
  }
  rectradius?: string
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
  const name = useMemo(() => {
    return props.name as string
  }, [props.name])
  const placeLabelRight =
    props.placeLabelRight === undefined ? true : props.placeLabelRight

  const {
    register,
    watch,
    setValue,
    formState: { errors = {} },
  } = useFormContext()

  register(name, {
    required: props.isRequired
      ? `${props.label || String(props.name)} is required`
      : props.required,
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

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = event.target.checked

    props.onChange && props.onChange({ value: newValue })

    setValue(name, newValue, {
      shouldValidate: true,
      shouldDirty: true,
      shouldTouch: true,
    })
  }

  const onLabelClick = () => {
    if (!props.preventLabelClick) {
      handleChange({ target: { checked: !value } } as any)
    }
  }

  useEffect(() => {
    if (props?.enableControlledValue) {
      if (props.enableControlledValue?.value !== value) {
        setValue(name, props.enableControlledValue?.value, {
          shouldValidate: true,
          shouldDirty: true,
          shouldTouch: true,
        })
      }
    }
  }, [props.enableControlledValue?.value, value])

  return (
    <Box
      data-id={`Checkbox`}
      data-field-name={`Checkbox_${name}`}
      sx={{
        display: 'grid',
        width: '100%',
        borderRadius: '6px',
        cursor: !props.preventLabelClick ? 'pointer' : 'default',
        userSelect: 'none',
        pointerEvents: props.disabled ? 'none' : 'auto',
        transform: !props.placeLabelLeft ? 'translateX(3px)' : 'none',

        '& [data-id="Checkbox_wrapper"]': {
          ml: !props.placeLabelLeft ? '-11px' : '2px',
        },

        ...themeStyleOverrides,
        ...(props.sx || {}),
      }}
    >
      <Box
        data-id='CheckboxTop'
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
                '& [data-id="FormFieldHeader"]': {
                  mb: 0,
                  transform: 'translateY(1px)',
                },
              }
            : {}),

          ...(props.disableCheckIconHoverEffect
            ? {
                '& .MuiButtonBase-root.MuiCheckbox-root': {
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

        {/* Checkbox */}
        <div data-id='Checkbox_wrapper'>
          <MuiCheckbox
            {...(props.muiCheckboxProps || {})}
            id={props.id}
            data-id={`Checkbox_${name}_inner`}
            className='Checkbox_inner'
            data-disabled={String(Boolean(props.disabled))}
            name={name}
            checked={Boolean(value)}
            onChange={handleChange}
            inputProps={{ 'aria-label': 'controlled' }}
            disabled={props.disabled}
            icon={
              <svg
                data-id='Checkbox_uncheckedIcon'
                xmlns='http://www.w3.org/2000/svg'
                width='18'
                height='18'
                fill='none'
                viewBox='0 0 18 18'
              >
                <rect
                  width='17'
                  height='17'
                  x='.5'
                  y='.5'
                  stroke='#646464'
                  rx={props.rectradius || '5.5'}
                />
              </svg>
            }
            checkedIcon={
              <svg
                data-id='Checkbox_checkedIcon'
                xmlns='http://www.w3.org/2000/svg'
                width='18'
                height='18'
                fill='none'
                viewBox='0 0 18 18'
              >
                <rect
                  width='17'
                  height='17'
                  x='.5'
                  y='.5'
                  fill='#0E0E0E'
                  rx={props.rectradius || '5.5'}
                />
                <rect
                  width='17'
                  height='17'
                  x='.5'
                  y='.5'
                  stroke='#646464'
                  rx={props.rectradius || '5.5'}
                />
                <path
                  fill='#fff'
                  d='m7.178 11.023-2.37-2.177L4 9.582 7.178 12.5 14 6.236l-.802-.736-6.02 5.523Z'
                />
              </svg>
            }
          />
        </div>

        {placeLabelRight && (
          <FormFieldHeader {...(props.formFieldHeaderProps || {})} label={props.label} />
        )}
      </Box>

      {/* Error Message */}
      {showError && (
        <FormFieldError
          errorMessage={errorMessage}
          className='Checkbox_ErrorMessage'
          data-id={`Checkbox_ErrorMessage`}
          sx={{
            ...(props.errorSx || {}),
          }}
        />
      )}
    </Box>
  )
}
