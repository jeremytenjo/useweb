import type React from 'react'
import Box, { type BoxProps } from '@mui/material/Box'
import { useComponentUiTheme } from '@useweb/ui-theme'
import Text from '@useweb/ui/Text'
import Skeleton, { type SkeletonProps } from '@useweb/ui/Skeleton'

export type SectionHeaderProps = {
  title: string | React.ReactNode
  titleSx?: BoxProps['sx']
  titleWrapperSx?: BoxProps['sx']
  subTitle?: string | React.ReactNode
  subTitleSx?: BoxProps['sx']
  icon?: React.ReactNode
  sx?: BoxProps['sx']
  loading?: boolean
  skeletonProps?: Partial<SkeletonProps>
}

export default function SectionHeader(defaultProps: SectionHeaderProps) {
  const { props, themeStyleOverrides } = useComponentUiTheme<SectionHeaderProps>({
    defaultProps,
    componentName: 'SectionHeader',
  })

  return (
    <Box
      data-id='SectionHeader'
      sx={{
        ...themeStyleOverrides,
        ...(props.sx || {}),
      }}
    >
      <Skeleton {...props.skeletonProps} loading={props.loading}>
        <Box
          data-id='SectionHeaderTitleWrapper'
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: props.icon ? 1 : 0,
            mb: props.subTitle ? '3px' : '0',
            ...(props.titleWrapperSx || {}),
          }}
        >
          {props.icon || null}
          {typeof props.title === 'string' ? (
            <Text
              data-id='SectionHeaderTitle'
              text={props.title}
              tag='h2'
              sx={{
                fontWeight: '600',
                fontSize: ['15px', '16px'],
                ...(props.titleSx || {}),
              }}
            />
          ) : (
            props.title || null
          )}
        </Box>
      </Skeleton>

      {props.subTitle && (
        <Skeleton {...props.skeletonProps} loading={props.loading}>
          {typeof props.subTitle === 'string' ? (
            <Text
              data-id='SectionHeaderSubtitle'
              text={props.subTitle}
              tag='pre'
              sx={{
                whiteSpace: 'pre-wrap',
                fontSize: ['12px', '13px'],
                ...props.subTitleSx,
              }}
            />
          ) : (
            props.subTitle || null
          )}
        </Skeleton>
      )}
    </Box>
  )
}
