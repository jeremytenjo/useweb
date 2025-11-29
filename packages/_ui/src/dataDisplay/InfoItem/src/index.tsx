import type React from 'react'
import { useComponentUiTheme } from '@useweb/ui-theme'
import Box, { type BoxProps } from '@useweb/ui/Box'
import Text from '@useweb/ui/Text'
import type { AvatarProps } from '@useweb/ui/Avatar'
import Avatar from '@useweb/ui/Avatar'
import Skeleton from '@useweb/ui/Skeleton'

export type InfoItemProps = {
  title: string | React.ReactNode
  titleSx?: BoxProps['sx']
  avatar?: AvatarProps
  disclaimer?: string
  subTitle?: string | number
  children?: any
  subTitleSx?: BoxProps['sx']
  loading?: boolean
  reverseTextStyles?: boolean
  sx?: BoxProps['sx']
}

export default function InfoItem(defaultProps: InfoItemProps) {
  const { props, themeStyleOverrides } = useComponentUiTheme<InfoItemProps>({
    defaultProps,
    componentName: 'InfoItem',
  })

  return (
    <Box
      data-id='InfoItem'
      sx={{
        display: 'flex',
        gap: 1,
        alignItems: 'center',
        ...themeStyleOverrides,
        ...props.sx,
      }}
    >
      {props.avatar && <Avatar size='38px' {...props.avatar} />}

      <Box data-id='InfoItemRight' sx={{}}>
        <Skeleton loading={props.loading}>
          {typeof props.title === 'string' ? (
            <Text
              text={props.title}
              tag='p'
              sx={{
                mb: '2px',

                ...(!props.reverseTextStyles
                  ? (titleDefaultStyles as any)
                  : (subTitleDefaultStyles as any)),

                ...(props.titleSx as any),
              }}
            />
          ) : (
            props.title
          )}
        </Skeleton>

        <Skeleton loading={props.loading}>
          <>
            {props.subTitle ? (
              <Text
                text={props.subTitle}
                tag='p'
                sx={{
                  ...(!props.reverseTextStyles
                    ? (subTitleDefaultStyles as any)
                    : (titleDefaultStyles as any)),

                  ...(props.subTitleSx || {}),
                }}
              />
            ) : null}
            {props.children || null}
          </>
        </Skeleton>
      </Box>
    </Box>
  )
}

const titleDefaultStyles: BoxProps['sx'] = {
  fontWeight: '500',
  fontSize: '13px',
}

const subTitleDefaultStyles: BoxProps['sx'] = {
  fontSize: '12px',
  color: 'neutral.250',
}
