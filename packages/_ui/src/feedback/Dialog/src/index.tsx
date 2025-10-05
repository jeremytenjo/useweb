import React from 'react'
import MuiDialog, { type DialogProps as MuiDialogProps } from '@mui/material/Dialog'
import IconButton from '@useweb/ui/IconButton'
import { createSvgIcon } from '@mui/material'
import type { SectionHeaderProps } from '@useweb/ui/SectionHeader'
import SectionHeader from '@useweb/ui/SectionHeader'
import Box from '@useweb/ui/Box'

export type DialogProps = {
  open: MuiDialogProps['open']
  onClose: MuiDialogProps['onClose']
  children: MuiDialogProps['children']
  headerProps?: SectionHeaderProps
  headerWrapperSx?: MuiDialogProps['sx']
  muiDialogProps?: Omit<MuiDialogProps, 'open' | 'onClose'>
  sx?: MuiDialogProps['sx']
  childrenSx?: MuiDialogProps['sx']
  wrapperSx?: MuiDialogProps['sx']
  ctasSx?: MuiDialogProps['sx']
  ctas?: any
  ctasPrefix?: any
  forceTwoColumCtasOnMobile?: boolean
  addWrapper?: boolean
  hideXIcon?: boolean
  resetStyles?: boolean
  forceShowCloseIcon?: boolean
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
  const resetStyles = React.useMemo(() => {
    return props.resetStyles || (!props.headerProps && !props.ctas)
  }, [props.resetStyles, props.headerProps, props.ctas])

  return (
    <MuiDialog
      data-id='Dialog'
      {...props.muiDialogProps}
      open={props.open}
      onClose={props.onClose}
      sx={{
        '& .MuiDialog-paper': {
          minWidth: '350px',
          ...(resetStyles ? resetStylesSx : {}),
        },

        ...(props.sx || ({} as any)),
        ...(props.muiDialogProps?.sx || {}),
      }}
    >
      <Box
        data-id='DialogWrapper'
        sx={{
          ...(resetStyles ? (resetStylesSx as any) : {}),
          ...(props.wrapperSx || {}),
        }}
      >
        {props.headerProps && (
          <DialogHeader
            onClose={props.onClose}
            headerProps={props.headerProps}
            sx={props.headerWrapperSx}
            hideXIcon={props.hideXIcon}
          />
        )}

        <Box
          data-id='DialogContent'
          sx={{
            p: '15px',
            ...(resetStyles ? (resetStylesSx as any) : {}),
            ...(props.childrenSx || {}),
          }}
        >
          {props.children}

          {props.forceShowCloseIcon && (
            <IconButton
              name='close modal'
              onClick={(e) => {
                props?.onClose?.(e, 'backdropClick')
              }}
              sx={{
                padding: '0',
                width: '25px',
                height: '25px',
                position: 'absolute',
                right: '10px',
                top: '10px',
                zIndex: 1,
              }}
            >
              <IconxSmall />
            </IconButton>
          )}
        </Box>

        {props.ctas && (
          <DialogCTAs
            sx={props.ctasSx}
            ctasPrefix={props.ctasPrefix}
            forceTwoColumCtasOnMobile={props.forceTwoColumCtasOnMobile}
          >
            {props.ctas}
          </DialogCTAs>
        )}
      </Box>
    </MuiDialog>
  )
}

const DialogHeader = (props: {
  headerProps: SectionHeaderProps
  onClose: DialogProps['onClose']
  sx: MuiDialogProps['sx']
  hideXIcon: DialogProps['hideXIcon']
}) => {
  return (
    <Box
      data-id='DialogHeader'
      sx={{
        p: '15px',
        borderBottom: '1px solid',
        borderBottomColor: 'neutral.300',
        ...props.sx,
      }}
    >
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <SectionHeader {...props.headerProps} />

        {!props.hideXIcon && (
          <IconButton
            name='close modal'
            onClick={(e) => {
              props?.onClose?.(e, 'backdropClick')
            }}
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

const DialogCTAs = ({
  children,
  sx = {} as MuiDialogProps['sx'],
  ctasPrefix,
  forceTwoColumCtasOnMobile,
}) => {
  return (
    <Box
      data-id='DialogCTAS'
      sx={{
        display: forceTwoColumCtasOnMobile
          ? 'flex'
          : ctasPrefix
          ? ['grid', 'flex']
          : 'flex',
        justifyContent: forceTwoColumCtasOnMobile
          ? 'space-between'
          : ctasPrefix
          ? ['center', 'space-between']
          : 'space-between',
        p: '12px 15px',
        backgroundColor: '#F9FAFB',
        alignItems: 'center',
        ...sx,
      }}
    >
      <Box
        data-id='DialogCTASPrefix'
        sx={{
          mb: forceTwoColumCtasOnMobile ? 0 : ctasPrefix ? [3, 0] : 0,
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

const resetStylesSx: DialogProps['sx'] = {
  borderRadius: '0 !important',
  border: 'none !important',
  p: '0 !important',
  borderColor: 'transparent !important',
  backgroundColor: 'transparent !important',
}
