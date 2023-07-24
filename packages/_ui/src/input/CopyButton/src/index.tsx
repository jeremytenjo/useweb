import React, { useEffect, useState } from 'react'
import Box, { type BoxProps } from '@useweb/ui/Box'

export type CopyButtonProps = {
  text: string
  children: any
  onCopy?: () => any
  sx?: BoxProps['sx']
}

export default function CopyButton(props: CopyButtonProps) {
  const [isClipboardAPIAvailable, setIsClipboardAPIAvailable] = useState(false)

  useEffect(() => {
    if (isClipboardApiAvailableInThisDevice()) {
      setIsClipboardAPIAvailable(true)
    } else {
      setIsClipboardAPIAvailable(false)
      console.warn('clipboard API is not available in this device')
    }
  }, [])

  const getLinkFromClipboard = async () => {
    await navigator.clipboard.writeText(props.text)
    if (props.onCopy) {
      props.onCopy()
    }
  }

  return isClipboardAPIAvailable ? (
    <Box
      data-id='CopyButton'
      onClick={getLinkFromClipboard}
      sx={{
        ...(props.sx || {}),
      }}
    >
      {props.children}
    </Box>
  ) : null
}

export function isClipboardApiAvailableInThisDevice() {
  let isAvailable = false

  if (typeof navigator !== 'undefined') {
    isAvailable = !!navigator.clipboard
  }

  return isAvailable
}
