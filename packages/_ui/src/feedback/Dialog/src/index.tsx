import React from 'react'
import MuiDialog, { type DialogProps as MuiDialogProps } from '@mui/material/Dialog'
import Box from '@mui/material/Box'
import IconButton from '@useweb/ui/IconButton'
import { createSvgIcon } from '@mui/material'
import SectionHeader from '@useweb/ui/SectionHeader'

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
          p: '15px',
          borderWidth: '1px',
          borderStyle: 'solid',

          ...(props.resetStyles ? (resetStyles as any) : {}),
          ...(props.wrapperSx || {}),
        }}
      >
        {props.title && (
          <DialogHeader
            title={props.title}
            onClose={props.onClose}
            sx={props.headerSx}
            hideXIcon={props.hideXIcon}
          />
        )}
        {props.children}
        {props.ctas && (
          <DialogCTAs sx={props.ctasSx} ctasPrefix={props.ctasPrefix}>
            {props.ctas}
          </DialogCTAs>
        )}
      </Box>
    </MuiDialog>
  )
}

const DialogHeader = ({
  title = '',
  onClose,
  sx = {} as DialogProps['headerSx'],
  hideXIcon,
}) => {
  return (
    <Box
      className='dialog_header'
      sx={{
        mb: '15px',
        marginLeft: '-15px',
        marginRight: '-15px',
        paddingLeft: '15px',
        paddingRight: '15px',
        paddingBottom: '15px',
        borderBottom: '1px solid',
        borderBottomColor: 'neutral.300',
        ...sx,
      }}
    >
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <SectionHeader title={title} />

        {!hideXIcon && (
          <IconButton
            name='close modal'
            onClick={onClose}
            sx={{
              padding: '0',
              width: '25px',
              height: '25px',
            }}
          >
            <IconxSmall />
          </IconButton>
        )}
      </Box>
    </Box>
  )
}

const DialogCTAs = ({ children, sx = {} as DialogProps['headerSx'], ctasPrefix }) => {
  return (
    <Box
      className='dialog_ctas'
      sx={{
        display: ctasPrefix ? ['grid', 'flex'] : 'flex',
        justifyContent: ctasPrefix ? ['center', 'space-between'] : 'space-between',
        mt: '20px',
        bgcolor: 'red',
        p: '12px 15px',
        mx: '-15px',
        mb: '-15px',
        backgroundColor: '#F9FAFB',
        alignItems: 'center',
        ...sx,
      }}
    >
      <Box
        data-id='BoxName'
        sx={{
          mb: ctasPrefix ? [3, 0] : 0,
        }}
      >
        {ctasPrefix || null}
      </Box>

      <Box
        data-id='CTAS'
        sx={{
          display: 'flex',
          justifyContent: 'flex-end',
          gap: 2,
          alignItems: 'center',
        }}
      >
        {children}
      </Box>
    </Box>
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
