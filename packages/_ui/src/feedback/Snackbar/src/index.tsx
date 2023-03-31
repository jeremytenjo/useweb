import React, { useState, createContext, useContext, useRef } from 'react'
import Snackbar, { type SnackbarOrigin } from '@mui/material/Snackbar'
import Alert, { type AlertColor } from '@mui/material/Alert'
import { createSvgIcon } from '@mui/material'
import Slide from '@mui/material/Slide'
import Text from '@useweb/ui/Text'
import Box from '@useweb/ui/Box'
import IconButton from '@useweb/ui/IconButton'

type Return = {
  show: (props: ShowProps) => any
  hide: () => any
}

type ShowProps = {
  message: any
  autoHideDuration?: number
  severity?: AlertColor
  disableAutoHide?: boolean
  action?: any
  anchorOrigin?: SnackbarOrigin
  hideOnClick?: boolean
}

export const SnackbarContext = createContext<Return>({
  show: () => null,
  hide: () => null,
})

export const SnackbarProvider = ({ children }) => {
  const defaultSeverity = 'info' as any
  const defaultAutoHideDuration = 3000 as any
  const defaultAlertAnchorOrigin = { vertical: 'bottom', horizontal: 'center' } as any

  const hideOnClickRef = useRef(true)
  const [open, setOpen] = useState(false)
  const [message, setMessage] = useState('')
  const [autoHideDuration, setAutoHideDuration] = useState(defaultAutoHideDuration)
  const [severity, setSeverity] = useState(defaultSeverity)
  const [alertAction, setAlertAction] = useState()
  const [alertAnchorOrigin, setAlertAnchorOrigin] = useState<SnackbarOrigin>(
    defaultAlertAnchorOrigin,
  )

  const show = ({
    message,
    autoHideDuration = defaultAutoHideDuration,
    severity = defaultSeverity,
    anchorOrigin = defaultAlertAnchorOrigin,
    disableAutoHide,
    action,
    hideOnClick = true,
  }: ShowProps) => {
    hideOnClickRef.current = hideOnClick
    setMessage(message)
    setSeverity(severity)
    setAutoHideDuration(autoHideDuration)
    // show snackbar top right on desktop, bottom center on mobile
    if (window.innerWidth > 900) {
      setAlertAnchorOrigin({
        vertical: 'top',
        horizontal: 'center',
      })
    } else setAlertAnchorOrigin(anchorOrigin)

    setAlertAction(action)

    disableAutoHide && setAutoHideDuration(null)

    setOpen(true)
  }

  const hide = () => {
    setOpen(false)
  }

  const onClick = () => {
    if (hideOnClickRef.current) {
      hide()
    }
  }

  return (
    <SnackbarContext.Provider
      value={{
        show,
        hide,
      }}
    >
      {children}

      <Snackbar
        onClick={onClick}
        open={open}
        autoHideDuration={autoHideDuration}
        onClose={hide}
        TransitionComponent={Slide}
        anchorOrigin={alertAnchorOrigin}
      >
        <Alert severity={severity} action={alertAction}>
          {message}
        </Alert>
      </Snackbar>
    </SnackbarContext.Provider>
  )
}

const useSnackbar = () => useContext<Return>(SnackbarContext)

export default useSnackbar

// Components
type SnackbarContentProps = {
  title: string
  message: string
  hideCloseButton?: boolean
  ctas?: {
    component: any
  }[]
}

export const SnackbarContent = (props: SnackbarContentProps) => {
  return (
    <Box
      data-id='SnackbarContent'
      sx={{
        display: 'flex',
        width: '100%',
      }}
    >
      {/* Content */}
      <Box data-id='SnackbarContent_content' sx={{}}>
        {/* Title */}
        <Text
          text={props.title}
          className='SnackbarContent_title'
          tag='p'
          sx={{
            color: 'black.main',
            fontSize: '14px',
            fontWeight: '500',
            mb: '3px',
          }}
        />
        {/* Message */}
        <Text
          text={props.message}
          className='SnackbarContent_message'
          tag='p'
          sx={{
            color: 'grey.dark',
            fontSize: '14px',
            fontWeight: '300',
          }}
        />
        {/* CTAs */}
        {props.ctas && props.ctas.length > 0 && (
          <Box
            data-id='SnackbarContent_ctas'
            component={'ul'}
            sx={{
              display: 'flex',
              mt: 2,
              listStyle: 'none',
              p: 0,
              gap: '12px',
            }}
          >
            {props.ctas.map((cta, index) => {
              return (
                <Box data-id='SnackbarContent_cta' component={'li'} key={index} sx={{}}>
                  {cta.component}
                </Box>
              )
            })}
          </Box>
        )}
      </Box>

      {/* Close Button */}
      {!props.hideCloseButton && (
        <IconButton
          name='SnackbarContent_closeButton'
          data-id='SnackbarContent_closeButton'
          sx={{
            ml: 'auto',
            color: '#B2B7C1',
            width: '24px',
            height: '24px',
            transform: 'translate(-1px -1px)',
          }}
        >
          <IconxSmall
            sx={{
              fontSize: '16px',
            }}
          />
        </IconButton>
      )}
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
