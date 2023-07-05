import React, { type ReactElement, useMemo, useEffect } from 'react'
import Box, { type BoxProps } from '@mui/material/Box'
import { useFormContext, type RegisterOptions } from 'react-hook-form'
import { useComponentUiTheme } from '@useweb/ui-theme'
import Text from '@useweb/ui/Text'
import IconButton from '@useweb/ui/IconButton'

export type CounterProps<FormSchema> = {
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
  resetIcon?: any
  registerProps?: RegisterOptions
  // https://react-hook-form.com/docs/useform/register#options
  validate?: RegisterOptions['validate']
  label?: ReactElement | string
  labelWrapperSx?: BoxProps['sx']
  hint?: ReactElement | string
  hintSx?: BoxProps['sx']
  forcedErrorMessage?: string
  max?: number
  min?: number
}

/**
 * @example
 * <Counter name='recipeQuery' />
 */
export default function Counter<FormSchema>(defaultProps: CounterProps<FormSchema>) {
  const { props, themeStyleOverrides } = useComponentUiTheme<CounterProps<FormSchema>>({
    defaultProps,
    componentName: 'Counter',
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

  const reachedMin = value === props.min
  const reachedMax = value === props.max

  useEffect(() => {
    if (props.min) {
      if (value < props.min) {
        setValue(name, props.min, { shouldValidate: true })
      }
    }
  }, [])

  return (
    <Box
      data-id={`Counter_${name}`}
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
          data-id='Counter_label'
          className='Counter_label'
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
          className='Counter_hint'
          tag='p'
          sx={{
            color: 'gray.600',
            fontSize: '13px',
            mb: '10px',

            ...(props.hintSx || {}),
          }}
        />
      )}

      {/* Counter */}
      <Box
        id={props.id}
        data-id={`Counter_${name}_inner`}
        className='Counter_inner'
        sx={{
          display: 'grid',
          backgroundColor: 'white.main',
          borderRadius: '6px',
          transition: '0.2s',
          borderWidth: '1px',
          borderStyle: 'solid',
          borderColor: 'gray.300',
          boxShadow: '0px 1px 2px rgba(16, 24, 40, 0.05)',
          gridAutoFlow: 'column',
          justifyContent: 'space-between',
          alignItems: 'center',
          '& svg': { width: '15px', height: '15px', stroke: '#667085' },
          ...(props.innerSx || {}),
        }}
      >
        <Column>
          {!reachedMin && (
            <IconButton
              name='Minus'
              data-id='Minus'
              className='Counter_minusButton'
              onClick={() => {
                const newValue = value - 1

                if (props.min && newValue < props.min) {
                  return null
                }

                if (newValue > -1) {
                  setValue(name, newValue, { shouldValidate: true, shouldDirty: true })
                }
              }}
            >
              <svg
                xmlns='http://www.w3.org/2000/svg'
                width='11'
                height='2'
                fill='none'
                viewBox='0 0 11 2'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth='1.255'
                  d='M1.504 1.231h8.782'
                />
              </svg>
            </IconButton>
          )}
        </Column>

        <Column
          className='Counter_value'
          sx={{
            fontSize: '14px',
            color: 'black.main',
            borderRight: '1px solid',
            borderLeft: '1px solid',
            borderRightColor: 'gray.300',
            borderLeftColor: 'gray.300',
          }}
        >
          {value}
        </Column>

        <Column>
          {!reachedMax && (
            <IconButton
              name='Plus'
              className='Counter_plusButton'
              data-id='Plus'
              onClick={() => {
                const newValue = value + 1
                if (props.max && newValue > props.max) {
                  return null
                }

                setValue(name, newValue, { shouldValidate: true, shouldDirty: true })
              }}
            >
              <svg
                xmlns='http://www.w3.org/2000/svg'
                width='11'
                height='11'
                fill='none'
                viewBox='0 0 11 11'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth='1.255'
                  d='M5.106.895v8.783M.715 5.286h8.782'
                />
              </svg>
            </IconButton>
          )}
        </Column>
      </Box>

      {/* Error Message */}
      {showError && (
        <Text
          text={errorMessage}
          className='Counter_ErrorMessage'
          data-id={`Counter_ErrorMessage`}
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

const Column = (props: { children: any; sx?: BoxProps['sx']; className?: string }) => {
  return (
    <Box
      data-id='Column'
      className={props.className}
      sx={{
        width: '40px',
        height: '40px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        ...(props.sx || {}),
      }}
    >
      {props.children}
    </Box>
  )
}
