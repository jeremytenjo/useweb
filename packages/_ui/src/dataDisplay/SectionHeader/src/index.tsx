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
        pb: 1,
        ...themeStyleOverrides,
        ...(props.sx || {}),
      }}
    >
      <Text
        text={props.title}
        tag='h2'
        sx={{
          fontWeight: '600',
          fontSize: ['18px', '21px'],
          color: 'gray.900',
        }}
      />

      {props.subTitle && (
        <Text
          text={props.subTitle}
          tag='p'
          sx={{
            fontSize: '14px',
            color: 'gray.600',
          }}
        />
      )}
    </Box>
  )
}
