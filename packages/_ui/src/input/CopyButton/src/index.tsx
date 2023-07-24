import React from 'react'
import Box, { type BoxProps } from '@useweb/ui/Box'

export type CopyButtonProps = {
  text: string
  children: any
  onCopy?: () => any
  sx?: BoxProps['sx']
}

export default function CopyButton(props: CopyButtonProps) {
  const getLinkFromClipboard = async () => {
    await navigator.clipboard.writeText(props.text)
    if (props.onCopy) {
      props.onCopy()
    }
  }

  return (
    <Box
      data-id='CopyButton'
      onClick={getLinkFromClipboard}
      sx={{
        ...(props.sx || {}),
      }}
    >
      {props.children}
    </Box>
  )
}

export function isClipboardApiAvailableInThisDevice() {
  let isAvailable = false

  if (typeof navigator !== 'undefined') {
    isAvailable = !!navigator.clipboard
  }

  return isAvailable
}
