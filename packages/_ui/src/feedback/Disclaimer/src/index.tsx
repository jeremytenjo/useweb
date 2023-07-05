import React, { cloneElement } from 'react'
import Box from '@useweb/ui/Box'
import Popper, { type PopperProps } from '@mui/material/Popper'
import ClickAwayListener from '@mui/material/ClickAwayListener'
import { useComponentUiTheme } from '@useweb/ui-theme'

export type DisclaimerProps = {
  id: string
  disclaimer: any
  disclaimerWrapperSx?: PopperProps['sx']
  trigger: React.ReactElement
} & Omit<PopperProps, 'open'>

export default function Disclaimer(defaultProps: DisclaimerProps) {
  const { props, themeStyleOverrides } = useComponentUiTheme<DisclaimerProps>({
    defaultProps,
    componentName: 'Disclaimer',
  })

  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null)
  const {
    id: customId,
    disclaimer,
    trigger,
    disclaimerWrapperSx = {},
    ...popperProps
  } = props

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(anchorEl ? null : event.currentTarget)
  }

  const open = Boolean(anchorEl)
  const id = open ? customId : undefined

  return (
    <Box
      data-id='Disclaimer'
      sx={{
        ...(themeStyleOverrides ?? {}),
      }}
    >
      {cloneElement(trigger, {
        onClick: handleClick,
        'aria-describedby': id,
      })}

      <Popper
        id={id}
        {...popperProps}
        open={open}
        anchorEl={anchorEl}
        sx={{
          ...popperProps.sx,
        }}
      >
        <ClickAwayListener
          onClickAway={() => {
            console.log('HERE!')
            setAnchorEl(null)
          }}
        >
          <Box
            sx={{
              border: 1,
              p: 1,
              bgcolor: 'white.main',
              borderColor: 'gray.500',
              borderRadius: '6px',
              ...disclaimerWrapperSx,
            }}
          >
            {disclaimer}
          </Box>
        </ClickAwayListener>
      </Popper>
    </Box>
  )
}
