import React, { useState } from 'react'
import Box, { type BoxProps } from '@mui/material/Box'
import Backdrop from '@mui/material/Backdrop'
import MuiModal from '@mui/material/Modal'
import Fade from '@mui/material/Fade'

export type ModalProps = {
  open?: boolean | undefined
  onClose?: any | undefined
  children: any
  sx?: BoxProps['sx']
  Trigger?: (props: { showModal: any }) => any
  triggerProps?: object
}

export default function Modal({
  open = false,
  onClose = () => null,
  children,
  Trigger,
  triggerProps = {},
  sx = {},
  ...rest
}: ModalProps) {
  const [internalOpen, setInternalOpen] = useState(open)
  const show = Trigger ? internalOpen : open

  const handleClose = () => {
    if (Trigger) {
      setInternalOpen(false)
    }

    onClose()
  }

  return (
    <>
      {Trigger && <Trigger showModal={() => setInternalOpen(true)} {...triggerProps} />}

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
