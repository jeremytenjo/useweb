// https://i.pinimg.com/564x/ac/a1/97/aca197b1c56066f9b1fa303b7f394b74.jpg
import type React from 'react'
import type { ButtonProps } from '@useweb/ui/Button'
import Button from '@useweb/ui/Button'
import type { LinkProps } from '@useweb/ui/Link'
import Link from '@useweb/ui/Link'
import Skeleton from '@useweb/ui/Skeleton'
import Text from '@useweb/ui/Text'
import { useComponentUiTheme } from '@useweb/ui-theme'
import Box, { type BoxProps } from '@mui/material/Box'

export type EmptyMessageProps = {
  title?: string
  subTitle?: string
  icon?: React.ReactNode
  link?: {
    href: string
    label: string
    linkProps?: Partial<LinkProps>
    buttonProps?: Partial<ButtonProps>
  }
  content?: any
  sx?: BoxProps['sx']
  loading?: boolean
  topContent?: any
}

export default function EmptyMessage(defaultProps: EmptyMessageProps) {
  const { props, themeStyleOverrides } = useComponentUiTheme<EmptyMessageProps>({
    defaultProps,
    componentName: 'EmptyMessage',
  })

  return (
    <Box
      data-id='EmptyMessage'
      sx={{
        textAlign: 'center',
        ...(themeStyleOverrides ?? {}),
        ...(props.sx || {}),
      }}
    >
      {props?.topContent || null}

      <Skeleton loading={props.loading}>
        {props.icon && (
          <Box data-id='EmptyMessageIcon' sx={{}}>
            {props.icon}
          </Box>
        )}
      </Skeleton>

      <Skeleton loading={props.loading}>
        {props.title && (
          <Text
            data-id='EmptyMessageTitle'
            text={props.title}
            sx={{
              color: 'neutral.600',
              fontSize: '14px',
              fontWeight: 600,
            }}
          />
        )}
      </Skeleton>

      <Skeleton loading={props.loading}>
        {props.subTitle && (
          <Text
            data-id='EmptyMessageSubTitle'
            text={props.subTitle}
            sx={{
              color: 'neutral.600',
              fontSize: '12px',
            }}
          />
        )}
      </Skeleton>

      <Skeleton loading={props.loading}>
        {props.link && (
          <Link
            href={props.link.href}
            {...props.link.linkProps}
            sx={{
              mt: 2,
              display: 'block',
              ...props.link?.linkProps?.sx,
            }}
          >
            <Button
              name={props.link.label}
              {...props.link.buttonProps}
              sx={{
                width: 'fit-content',
                ...props.link?.buttonProps?.sx,
              }}
            >
              {props.link.label}
            </Button>
          </Link>
        )}
      </Skeleton>

      <Skeleton loading={props.loading}>{props.content || null}</Skeleton>
    </Box>
  )
}
