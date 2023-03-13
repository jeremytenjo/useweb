import React from 'react'
import Box, { type BoxProps } from '@mui/material/Box'
import Text from '@useweb/ui/Text'

export type EmptyMessageProps = {
  title?: string
  subTitle?: string
  icon?: React.ReactNode
  sx?: BoxProps['sx']
}

export default function EmptyMessage(props: EmptyMessageProps) {
  return (
    <Box
      data-id='EmptyMessage'
      sx={{
        textAlign: 'center',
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
            color: 'grey.dark',
            fontSize: '16px',
            fontWeight: 600,
          }}
        />
      )}

      {props.subTitle && (
        <Text
          data-id='EmptyMessageSubTitle'
          text={props.subTitle}
          sx={{
            color: 'grey.dark',
            fontSize: '14px',
          }}
        />
      )}
    </Box>
  )
}
