import type React from 'react'
import type { BoxProps } from '@useweb/ui/Box'
import Box from '@useweb/ui/Box'
import Button from '@useweb/ui/Button'
import Link from '@useweb/ui/Link'
import Skeleton from '@useweb/ui/Skeleton'
import Text from '@useweb/ui/Text'
import { useComponentUiTheme } from '@useweb/ui-theme'

export type HeadingProps = {
  title: string | React.ReactNode
  subTitle?: string | React.ReactNode
  size?: 1 | 2 | 3 | 4
  sx?: BoxProps['sx']
  loading?: boolean
  titleSx?: BoxProps['sx']
  subTitleSx?: BoxProps['sx']
  link?: {
    href: string
    label: string
  }
  titleIconPrefix?: React.ReactNode
  titleIconAffix?: React.ReactNode
  onTitleClick?: () => void
  onSubTitleClick?: () => void
}

export default function Heading(defaultProps: HeadingProps) {
  const { props, themeStyleOverrides } = useComponentUiTheme<HeadingProps>({
    defaultProps,
    componentName: 'Heading',
  })
  const { size = 1 } = props

  return (
    <Box
      data-id='Heading'
      sx={{
        display: 'grid',
        gap: 0.6,
        mb: '24px',
        position: 'relative',
        ...(themeStyleOverrides || {}),
        ...(props.sx || {}),
      }}
    >
      {/* Title */}
      <Skeleton
        loading={props.loading}
        sx={{
          width: '200px',
        }}
      >
        <Box
          data-id='HeadingTitle'
          sx={{
            ...((props.titleIconPrefix || props.titleIconAffix) && {
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
            }),
          }}
        >
          {props.titleIconPrefix || null}
          {typeof props.title === 'string' ? (
            <Text
              data-id='Heading_title'
              text={props.title}
              tag={`h${size}`}
              sx={{
                color: 'neutral.100',
                fontSize: Heading_fontSize.title[size],
                fontWeight: '600',
                ...(props.titleSx || {}),
              }}
              onClick={props.onTitleClick}
            />
          ) : (
            props.title
          )}
          {props.titleIconAffix || null}
        </Box>
      </Skeleton>

      {/* Subtitle */}
      {props.subTitle && (
        <Skeleton
          loading={props.loading}
          sx={{
            width: '100px',
          }}
        >
          {typeof props.subTitle === 'string' ? (
            <Text
              data-id='Heading_subTitle'
              text={props.subTitle}
              tag='p'
              sx={{
                maxWidth: '600px',
                color: 'neutral.150',
                ...(props.subTitleSx || {}),
              }}
              onClick={props.onSubTitleClick}
            />
          ) : (
            props.subTitle
          )}
        </Skeleton>
      )}

      {/* Link */}
      {props.link && (
        <Link
          href={props?.link?.href}
          sx={{
            position: 'absolute',
            top: ['0', , '7px'],
            right: '0',
            height: 'fit-content',
          }}
        >
          <Button name={props.link?.label} variant='outlined' sx={{}}>
            {props?.link?.label}
          </Button>
        </Link>
      )}
    </Box>
  )
}

export const Heading_fontSize = {
  title: {
    1: ['21px', , '30px'],
    2: ['18px', , '21px'],
    3: ['16px', , '16px'],
    4: ['13px', , '12px'],
  },
  subTitle: {
    1: ['12px', , '16px'],
    2: ['12px', , '14px'],
  },
}
