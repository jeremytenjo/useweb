import React from 'react'
import MuiDialog, { type DialogProps as MuiDialogProps } from '@mui/material/Dialog'
import Box from '@mui/material/Box'
import IconButton from '@useweb/ui/IconButton'
import { createSvgIcon } from '@mui/material'

export type DialogProps = {
  open: MuiDialogProps['open']
  onClose: MuiDialogProps['onClose']
  children: MuiDialogProps['children']
  muiDialogProps?: Omit<MuiDialogProps, 'open' | 'onClose'>
  sx?: MuiDialogProps['sx']
  wrapperSx?: MuiDialogProps['sx']
  title?: string
  headerSx?: MuiDialogProps['sx']
  ctasSx?: MuiDialogProps['sx']
  ctas?: any
  ctasPrefix?: any
  addWrapper?: boolean
  hideXIcon?: boolean
  resetStyles?: boolean
}

/**
 * [API](https://mui.com/material-ui/api/Dialog/)
 *
 * [Demo](https://mui.com/material-ui/react-Dialog/)
 *
 * @example
 * <Dialog open={open} onClose={closeDialog}>Hello</Dialog>
 */
export default function Dialog(props: DialogProps) {
  return (
    <MuiDialog
      data-id='Dialog'
      {...props.muiDialogProps}
      open={props.open}
      onClose={props.onClose}
      sx={{
        '& .MuiPaper-root': {
          width: '100%',

          ...(props.resetStyles ? resetStyles : {}),
        },

        ...(props.sx || ({} as any)),
        ...(props.muiDialogProps?.sx || {}),
      }}
    >
      <Box
        className='dialog_wrapper'
        sx={{
          ...(props.resetStyles ? (resetStyles as any) : {}),
          ...(props.wrapperSx || {}),
        }}
      >
        {!props.hideXIcon && (
          <IconButton
            name='close modal'
            onClick={(e) => props.onClose(e, 'backdropClick')}
            sx={{
              padding: '0',
              width: '25px',
              height: '25px',
            }}
          >
            <IconxSmall />
          </IconButton>
        )}
        {props.children}
      </Box>
    </MuiDialog>
  )
}

const IconxSmall = createSvgIcon(
  <svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'>
    <path d='M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z'></path>
    <path d='M0 0h24v24H0z' fill='none'></path>
  </svg>,
  'Xsmall',
)

const resetStyles: DialogProps['sx'] = {
  borderRadius: '0 !important',
  border: 'none !important',
  p: '0 !important',
  borderColor: 'transparent !important',
  backgroundColor: 'transparent !important',
}
