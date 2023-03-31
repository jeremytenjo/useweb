import React, { useState, createContext, useContext, useRef } from 'react'
import Snackbar, { type SnackbarOrigin } from '@mui/material/Snackbar'
import Alert, { type AlertColor } from '@mui/material/Alert'
import Slide from '@mui/material/Slide'
import Text from '@useweb/ui/Text'
import Box from '@useweb/ui/Box'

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

export const SnackbarContent = () => {
  return (
    <Box
      sx={{
        display: 'flex',
      }}
    >
      <Box data-id='SnackbarContent_content' sx={{}}>
        <Text
          text={`Title`}
          tag='p'
          sx={{
            color: 'black.main',
            fontSize: '14px',
            fontWeight: '500',
          }}
        />
        <Text
          text={`message`}
          tag='p'
          sx={{
            color: 'grey.dark',
            fontSize: '14px',
            fontWeight: '400',
          }}
        />
      </Box>
    </Box>
  )
}

const useSnackbar = () => useContext<Return>(SnackbarContext)

export default useSnackbar
