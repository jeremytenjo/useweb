import React, { type ReactElement } from 'react'
import Box, { type BoxProps } from '@mui/material/Box'
import { useFormContext, type RegisterOptions } from 'react-hook-form'
import { useComponentUiTheme } from '@useweb/ui-theme'
import FormFieldHeader from '@useweb/ui/FormFieldHeader'
import FormFieldError from '@useweb/ui/FormFieldError'
import Text from '@useweb/ui/Text'

type ValueSchema = string | number

export type SelectPillProps<FormSchema> = {
  name: keyof FormSchema
  options: { label: string; value: ValueSchema; disabled?: boolean }[]
  sx?: BoxProps['sx']
  hideErrorMessage?: boolean
  innerSx?: BoxProps['sx']
  errorSx?: BoxProps['sx']
  id?: string
  disabled?: boolean
  required?: string
  onChange?: (newValue: { value: ValueSchema }) => any
  registerProps?: RegisterOptions
  // https://react-hook-form.com/docs/useform/register#options
  validate?: RegisterOptions['validate']
  label?: ReactElement | string
  labelWrapperSx?: BoxProps['sx']
  hint?: ReactElement | string
  hintSx?: BoxProps['sx']
  forcedErrorMessage?: string
  labelRightIcon?: React.ReactNode
}

/**
 * @example
 * <SelectPill name='pill' options={[]} />
 */
export default function SelectPill<FormSchema>(
  defaultProps: SelectPillProps<FormSchema>,
) {
  const { props, themeStyleOverrides } = useComponentUiTheme<SelectPillProps<FormSchema>>(
    {
      defaultProps,
      componentName: 'SelectPill',
    },
  )
  const name = React.useMemo(() => props.name as string, [props.name])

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
  const value = watch(name) || props?.options?.[0]?.value
  const error = errors[name]
  const showError =
    (error && !props.hideErrorMessage && Boolean(error?.message)) ||
    props.forcedErrorMessage
  const errorMessage = !error?.message
    ? props.forcedErrorMessage
    : error?.message instanceof Error
    ? String(error?.message).replace(/"/g, '')
    : JSON.stringify(error?.message).replace(/"/g, '')

  const onSelectChange = (p: { value: ValueSchema }) => {
    setValue(name, p.value)
  }

  return (
    <Box
      data-id={`SelectPill`}
      sx={{
        display: 'grid',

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

      {/* SelectPillList */}
      <Box
        id={props.id}
        data-id={`SelectPill_SelectPillList`}
        component='ul'
        sx={{
          display: 'grid',
          gridAutoFlow: 'column',
          justifyContent: 'start',
          listStyle: 'none',
          gap: 1,
          p: 0,
          m: 0,

          '& li': {
            p: 0,
            m: 0,
          },
        }}
      >
        {props.options?.map((option) => {
          return (
            <Box key={option.value} component='li'>
              <Pill
                label={option.label}
                disabled={props.disabled || option.disabled}
                selected={option.value === value}
                onClick={() => onSelectChange({ value: option.value })}
              />
            </Box>
          )
        })}
      </Box>

      {/* Error Message */}
      {showError && (
        <FormFieldError
          errorMessage={errorMessage}
          className='SelectPill_ErrorMessage'
          data-id={`SelectPill_ErrorMessage`}
          sx={{
            ...(props.errorSx || {}),
          }}
        />
      )}
    </Box>
  )
}

export type PillProps = {
  label: string
  selected: boolean
  disabled: boolean
  onClick?: () => any
}

export const Pill = (props: PillProps) => {
  return (
    <Box
      data-id='Pill'
      onClick={props.onClick}
      data-aria-selected={String(Boolean(props.selected))}
      data-aria-disabled={String(Boolean(props.disabled))}
      sx={{
        padding: '7px 16px',
        transition: '0.2s',
        border: '1px solid',
        borderColor: props.selected ? 'primary.light' : 'transparent',
        borderRadius: '6px',
        width: 'fit-content',
        cursor: 'pointer',
        color: props.selected ? 'neutral.100' : 'neutral.600',
        backgroundColor: props.selected ? 'primary.main' : 'transparent',

        '&:hover, &:focus, &:active': {
          borderColor: 'primary.light',
        },
      }}
    >
      <Text
        text={props.label}
        tag='p'
        sx={{
          fontWeight: '600',
          whiteSpace: 'nowrap',
          fontSize: '14px',
        }}
      />
    </Box>
  )
}
