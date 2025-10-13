import React from 'react'
import Dialog from '@useweb/ui/Dialog'
import type { BoxProps } from '@useweb/ui/Box'
import Box from '@useweb/ui/Box'
import type { ImageProps } from '@useweb/ui/Image'
import Image from '@useweb/ui/Image'
import SvgIcon, { type SvgIconProps } from '@mui/material/SvgIcon'

export type FullscreenImageProps = {
  src: string
  open: boolean
  onClose: () => void
  sx?: BoxProps['sx']
  imageProps?: Partial<ImageProps>
  closeIconProps?: SvgIconProps & {
    color: string
  }
}

export default function FullscreenImage(props: FullscreenImageProps) {
  return (
    <Dialog
      open={props.open}
      onClose={props.onClose}
      hideXIcon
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

      <FullscreenImageCloseIcon
        {...props.closeIconProps}
        sx={{
          position: 'fixed',
          top: '20px',
          right: '20px',
          cursor: 'pointer',
          zIndex: 1,
          width: ['30px', '40px'],
          height: ['30px', '40px'],

          '& path': {
            fill: props.closeIconProps?.color || 'white',
            ...props.closeIconProps?.sx?.['& path'],
          },

          ...props.closeIconProps?.sx,
        }}
        onClick={props.onClose}
      />
    </Dialog>
  )
}

export function FullscreenImageCloseIcon(props: SvgIconProps) {
  return (
    <SvgIcon
      {...(props || {})}
      sx={{
        width: '15px',
        height: 'auto',
        ...(props?.sx || {}),
      }}
      data-id='CloseIcon'
      xmlns='http://www.w3.org/2000/svg'
      width='20'
      height='20'
      fill='none'
      viewBox='0 0 20 20'
    >
      <path
        fill='#000'
        d='M3.053 17.193A10 10 0 1 1 16.947 2.807 10 10 0 0 1 3.053 17.193Zm8.47-7.07 2.83-2.83-1.41-1.41-2.82 2.83-2.83-2.83-1.41 1.41 2.83 2.83-2.83 2.83 1.41 1.41 2.83-2.83 2.83 2.83 1.41-1.41-2.83-2.83h-.01Z'
      />
    </SvgIcon>
  )
}
