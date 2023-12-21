// https://i.pinimg.com/564x/ac/a1/97/aca197b1c56066f9b1fa303b7f394b74.jpg
import React from 'react'
import Box, { type BoxProps } from '@mui/material/Box'
import Text from '@useweb/ui/Text'
import { useComponentUiTheme } from '@useweb/ui-theme'

export type EmptyMessageProps = {
  title?: string
  subTitle?: string
  icon?: React.ReactNode
  content?: any
  sx?: BoxProps['sx']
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
      {props.icon && (
        <Box data-id='EmptyMessageIcon' sx={{}}>
          {props.icon}
        </Box>
      )}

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

      {props.content || null}
    </Box>
  )
}
