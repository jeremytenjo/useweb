import React from 'react'
import Box, { type BoxProps } from '@mui/material/Box'
import { useComponentUiTheme } from '@useweb/ui-theme'
import Text from '@useweb/ui/Text'
import Skeleton from '@useweb/ui/Skeleton'

export type SectionHeaderProps = {
  title: string
  subTitle?: string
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
        <Text
          data-id='SectionHeader_title'
          text={props.title}
          tag='h2'
          sx={{
            fontWeight: '600',
            fontSize: ['16px', '21px'],
            color: 'gray.900',
            mb: props.subTitle ? '3px' : '0',
          }}
        />
      </Skeleton>

      {props.subTitle && (
        <Skeleton loading={props.loading}>
          <Text
            data-id='SectionHeader_subTitle'
            text={props.subTitle}
            tag='p'
            sx={{
              fontSize: ['12px', '14px'],
              color: 'gray.600',
            }}
          />
        </Skeleton>
      )}
    </Box>
  )
}
