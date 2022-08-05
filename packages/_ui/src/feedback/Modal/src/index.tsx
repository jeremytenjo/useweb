import React, { type ReactNode, useState } from 'react'
import Box, { type BoxProps } from '@mui/material/Box'
import Button from '@mui/material/Button'
import Backdrop from '@mui/material/Backdrop'
import MuiModal, { type ModalProps as MuiModalProps } from '@mui/material/Modal'
import Fade from '@mui/material/Fade'

export type ModalProps = {
  open?: boolean | undefined
  onClose?: any | undefined
  children: any
  sx?: BoxProps['sx']
  trigger?: ReactNode
  triggerSx?: BoxProps['sx']
} & Omit<MuiModalProps, 'open'>

export default function Modal({
  open = false,
  onClose = () => null,
  children,
  trigger,
  sx = {},
  triggerSx = {},
  ...rest
}: ModalProps) {
  const [internalOpen, setInternalOpen] = useState(open)
  const show = trigger ? internalOpen : open

  const handleClose = () => {
    if (trigger) {
      setInternalOpen(false)
    }

    onClose()
  }

  return (
    <>
      {trigger && (
        <Button
          name='open modal button'
          onClick={() => setInternalOpen(true)}
          sx={{
            ...triggerSx,
          }}
        >
          {trigger}
        </Button>
      )}

      <MuiModal
        data-id='Modal'
        aria-labelledby='transition-modal-title'
        aria-describedby='transition-modal-description'
        open={show}
        onClose={handleClose}
        closeAfterTransition
        BackdropComponent={Backdrop}
        BackdropProps={{
          timeout: 500,
          sx: {
            backdropFilter: 'blur(12.7465px)',
            background: 'linear-gradient(180deg,#dfdfdf 0%, rgba(255, 245, 245, 0) 100%)',
          },
        }}
        sx={{
          '&:focus': {
            outline: 'none',
          },
          outline: 'none',
        }}
        {...rest}
      >
        <Fade in={show}>
          <Box
            sx={{
              position: 'fixed',
              width: 'fit-content',
              bgcolor: 'background.paper',
              boxShadow: 24,
              left: '50%',
              transform: 'translateX(-50%)',
              borderRadius: '20px',
              ...sx,
            }}
          >
            {children}
          </Box>
        </Fade>
      </MuiModal>
    </>
  )
}
