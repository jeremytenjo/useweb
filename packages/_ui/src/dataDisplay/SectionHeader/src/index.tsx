import React from 'react'
import Box, { type BoxProps } from '@mui/material/Box'
import { useComponentUiTheme } from '@useweb/ui-theme'
import Text from '@useweb/ui/Text'

export type SectionHeaderProps = {
  title: string
  subTitle?: string
  sx?: BoxProps['sx']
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
      <Text
        text={props.title}
        tag='h2'
        sx={{
          fontWeight: '600',
          fontSize: ['16px', '21px'],
          color: 'gray.900',
          mb: props.subTitle ? '4px' : '0',
        }}
      />

      {props.subTitle && (
        <Text
          text={props.subTitle}
          tag='p'
          sx={{
            fontSize: ['12px', '14px'],
            color: 'gray.600',
          }}
        />
      )}
    </Box>
  )
}
