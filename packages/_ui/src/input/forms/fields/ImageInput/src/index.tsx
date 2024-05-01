import React, { type ReactElement, useMemo } from 'react'
import Box, { type BoxProps } from '@mui/material/Box'
import { useFormContext, type RegisterOptions } from 'react-hook-form'
import { useComponentUiTheme } from '@useweb/ui-theme'
import type { FormFieldHeaderProps } from '@useweb/ui/FormFieldHeader'
import FormFieldHeader from '@useweb/ui/FormFieldHeader'
import FormFieldError from '@useweb/ui/FormFieldError'
import type { FileInputProps } from '@useweb/ui/FileInput'
import FileInput from '@useweb/ui/FileInput'
import Skeleton from '@useweb/ui/Skeleton'
import Avatar from '@useweb/ui/Avatar'
import SvgIcon, { type SvgIconProps } from '@mui/material/SvgIcon'

export type ImageInputProps<FormSchema> = {
  name: keyof FormSchema
  alt: string
  accept?: FileInputProps<FormSchema>['inputProps']['accept']
  loading?: boolean
  showSkeletonIfNoValue?: boolean
  defaultImage?: string
  overrideImage?: string
  inputProps?: FileInputProps<FormSchema>['inputProps']
  svgIconProps?: SvgIconProps
  sx?: BoxProps['sx']
  hideErrorMessage?: boolean
  innerSx?: BoxProps['sx']
  errorSx?: BoxProps['sx']
  id?: string
  disabled?: boolean
  required?: string
  isRequired?: boolean
  onChange?: (newValue: { value: boolean }) => any
  registerProps?: RegisterOptions
  // https://react-hook-form.com/docs/useform/register#options
  validate?: RegisterOptions['validate']
  label?: ReactElement | string
  forcedErrorMessage?: string
  formFieldHeaderProps?: FormFieldHeaderProps
  labelRightIcon?: ReactElement
  labelWrapperSx?: BoxProps['sx']
  hint?: ReactElement | string
  hintSx?: BoxProps['sx']
}

/**
 * @example
 * <ImageInput name='recipeQuery' />
 */
export default function ImageInput<FormSchema>(
  defaultProps: ImageInputProps<FormSchema>,
) {
  const { props, themeStyleOverrides } = useComponentUiTheme<ImageInputProps<FormSchema>>(
    {
      defaultProps,
      componentName: 'ImageInput',
    },
  )

  const name = useMemo(() => props.name as string, [props.name])

  const {
    register,
    watch,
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
  const rawValue: boolean = watch(name)

  const value =
    props.overrideImage || rawValue?.[0]?.file
      ? URL.createObjectURL(rawValue[0]?.file)
      : props.defaultImage || ''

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
      data-id='ImageInput'
      data-field-name={`ImageInput_${name}`}
      sx={{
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

      <FileInput<FormSchema>
        name={name as any}
        hidePreviews
        inputProps={{
          accept: 'image/png, image/jpeg, image/jpg',
          ...props.inputProps,
        }}
        label={
          <Skeleton
            data-id='ImageInput_Skeleton'
            loading={props.loading || props.showSkeletonIfNoValue ? !value : undefined}
            circle
            sx={{
              width: '80px',
              height: '80px',
            }}
          >
            <Box
              data-id='ImageInput_Preview'
              sx={{
                position: 'relative',
              }}
            >
              <Avatar
                data-id='ImageInput_Avatar'
                src={value}
                alt={props.alt}
                imgProps={{
                  unoptimized: true,
                }}
                sx={{
                  width: '80px',
                  height: '80px',
                }}
              />

              <SvgIcon
                {...(props.svgIconProps || {})}
                sx={{
                  width: '20px',
                  height: 'auto',
                  position: 'absolute',
                  bottom: 0,
                  right: 0,
                }}
                data-id='ImageInput_Icon'
                xmlns='http://www.w3.org/2000/svg'
                width='52'
                height='52'
                fill='none'
                viewBox='0 0 52 52'
              >
                <rect width='52' height='52' fill='white' rx='26' />
                <path
                  fill='black'
                  d='M16.998 31.46v3.04c0 .28.22.5.5.5h3.04c.13 0 .26-.05.35-.15l10.92-10.91-3.75-3.75-10.91 10.91c-.1.1-.15.22-.15.36Zm17.71-10.42a.996.996 0 0 0 0-1.41l-2.34-2.34a.995.995 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83Z'
                />
              </SvgIcon>
            </Box>
          </Skeleton>
        }
      />

      {/* Error Message */}
      {showError && (
        <FormFieldError
          data-id={`ImageInput_ErrorMessage`}
          errorMessage={errorMessage}
          className='ImageInput_ErrorMessage'
          sx={{
            ...(props.errorSx || {}),
          }}
        />
      )}
    </Box>
  )
}
