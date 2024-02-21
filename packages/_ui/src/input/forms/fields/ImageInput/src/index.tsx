import React, { type ReactElement, useMemo } from 'react'
import Box, { type BoxProps } from '@mui/material/Box'
import { useFormContext, type RegisterOptions } from 'react-hook-form'
import { useComponentUiTheme } from '@useweb/ui-theme'
import MuiImageInput, {
  type ImageInputProps as MuiImageInputProps,
} from '@mui/material/ImageInput'
import type { FormFieldHeaderProps } from '@useweb/ui/FormFieldHeader'
import FormFieldHeader from '@useweb/ui/FormFieldHeader'
import FormFieldError from '@useweb/ui/FormFieldError'
import FileInput from '@useweb/ui/FileInput'
import Skeleton from '@useweb/ui/Skeleton'
import Avatar from '@useweb/ui/Avatar'
import SvgIcon, { type SvgIconProps } from '@mui/material/SvgIcon'

export type ImageInputProps<FormSchema> = {
  name: keyof FormSchema
  sx?: BoxProps['sx']
  hideErrorMessage?: boolean
  innerSx?: BoxProps['sx']
  errorSx?: BoxProps['sx']
  id?: string
  disabled?: boolean
  required?: string
  onChange?: (newValue: { value: boolean }) => any
  registerProps?: RegisterOptions
  // https://react-hook-form.com/docs/useform/register#options
  validate?: RegisterOptions['validate']
  label?: ReactElement | string
  forcedErrorMessage?: string
  muiImageInputProps?: MuiImageInputProps
  formFieldHeaderProps?: FormFieldHeaderProps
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
  const formContext = useFormContext<FormSchema>()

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
  const value: boolean = watch(name)
  const proilfePhotoUrl = !props.creatorPlatformStat?.id
    ? ''
    : profilePhotoValue?.[0]
    ? URL.createObjectURL(profilePhotoValue[0])
    : props.creatorPlatformStat?.platformPhotoUrl || props.creator?.photoURL || ''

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

  return (
    <Box
      data-id={`ImageInput`}
      data-field-name={`ImageInput_${name}`}
      sx={{
        ...themeStyleOverrides,
        ...(props.sx || {}),
      }}
    >
      <FileInput<FormSchema>
        name={name}
        hidePreviews
        inputProps={{
          accept: 'image/png, image/jpeg, image/jpg',
        }}
        label={
          <Skeleton
            loading={!proilfePhotoUrl}
            circle
            sx={{
              width: '80px',
              height: '80px',
            }}
          >
            <Box
              data-id='Wrapper'
              sx={{
                position: 'relative',
              }}
            >
              <Avatar
                src={proilfePhotoUrl}
                alt={`${props.creatorPlatformStat?.platformUsername} profile photo`}
                imgProps={{
                  unoptimized: true,
                }}
                sx={{
                  width: '80px',
                  height: '80px',
                }}
              />

              <SvgIcon
                {...(props || {})}
                sx={{
                  width: '15px',
                  height: 'auto',
                  position: 'absolute',
                  bottom: 0,
                  right: 0,
                  width: '20px',
                  ...(props?.sx || {}),
                }}
                data-id='EditCircleIcon'
                xmlns='http://www.w3.org/2000/svg'
                width='52'
                height='52'
                fill='none'
                viewBox='0 0 52 52'
              >
                <rect width='52' height='52' fill={colors.neutral['200']} rx='26' />
                <path
                  fill={colors.neutral['600']}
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
          errorMessage={errorMessage}
          className='ImageInput_ErrorMessage'
          data-id={`ImageInput_ErrorMessage`}
          sx={{
            ...(props.errorSx || {}),
          }}
        />
      )}
    </Box>
  )
}
