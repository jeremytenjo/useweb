import React from 'react'
import Dialog from '@useweb/ui/Dialog'
import type { BoxProps } from '@useweb/ui/Box'
import Box from '@useweb/ui/Box'
import type { ImageProps } from '@useweb/ui/Image'
import Image from '@useweb/ui/Image'

export type FullscreenImageProps = {
  src: string
  open: boolean
  onClose: () => void
  sx?: BoxProps['sx']
  imageProps?: Partial<ImageProps>
}

export default function FullscreenImage(props: FullscreenImageProps) {
  return (
    <Dialog
      open={props.open}
      onClose={props.onClose}
      resetStyles
      sx={{
        width: '100vw !important',
        '& .MuiPaper-root': {
          maxWidth: 'none !important',
          maxHeight: 'none !important',
          backgroundColor: 'transparent',
          boxShadow: 'none',
          border: 'none !important',
          borderRadius: '0 !important',
          ...props.sx?.['& .MuiDialog-paper'],
        },
        '& .MuiDialog-paper': {
          borderRadius: '0 !important',
          ...props.sx?.['& .MuiDialog-paper'],
        },
        ...props.sx,
      }}
    >
      <Box
        data-id='FullscreenImage'
        sx={{
          position: 'relative',
          width: 'fit-content !important',
          '& img': {
            objectFit: 'contain',
            width: '100% !important',
          },
        }}
      >
        <Image
          width={500}
          height={500}
          src={props.src}
          alt={`fullscreen preview image`}
          unoptimized
          {...props.imageProps}
        />
      </Box>
    </Dialog>
  )
}
