import React from 'react'
import Box, { type BoxProps } from '@mui/material/Box'
import { useComponentUiTheme } from '@useweb/ui-theme'
import Text from '@useweb/ui/Text'
import Skeleton from '@useweb/ui/Skeleton'

export type SectionHeaderProps = {
  title: string | React.ReactNode
  subTitle?: string | React.ReactNode
  icon?: React.ReactNode
  sx?: BoxProps['sx']
  loading?: boolean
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
      <Skeleton loading={props.loading}>
        {props.icon || null}
        {typeof props.title === 'string' ? (
          <Text
            data-id='SectionHeader_title'
            text={props.title}
            tag='h2'
            sx={{
              fontWeight: '600',
              fontSize: ['15px', '16px'],
              mb: props.subTitle ? '3px' : '0',
            }}
          />
        ) : (
          props.title || null
        )}
      </Skeleton>

      {props.subTitle && (
        <Skeleton loading={props.loading}>
          {typeof props.subTitle === 'string' ? (
            <Text
              data-id='SectionHeader_subTitle'
              text={props.subTitle}
              tag='pre'
              sx={{
                whiteSpace: 'pre-wrap',
                fontSize: ['12px', '13px'],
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
