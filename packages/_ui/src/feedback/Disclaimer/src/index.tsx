import React, { forwardRef, useState, useRef, cloneElement } from 'react'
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
  const { disclaimer, trigger, disclaimerWrapperSx = {}, ...popperProps } = props
  const [open, setOpen] = useState(false)
  const anchorRef = useRef<HTMLButtonElement>(null)

  const handleClose = (event: Event | React.SyntheticEvent) => {
    if (anchorRef.current && anchorRef.current.contains(event.target as HTMLElement)) {
      return
    }

    setOpen(false)
  }

  return (
    <Box
      data-id='Disclaimer'
      sx={{
        ...(themeStyleOverrides ?? {}),
        ...(props.sx ?? {}),
      }}
    >
      {cloneElement(trigger, {
        ref: anchorRef,
        onClick: () => {
          return setOpen((prevOpen) => {
            return !prevOpen
          })
        },
      })}

      <Popper
        data-id='Disclaimer_Popper'
        {...popperProps}
        open={open}
        anchorEl={anchorRef?.current}
        sx={{
          p: 2,
          zIndex: 9999,
          ...popperProps.sx,
        }}
      >
        <ClickAwayListener
          onClickAway={handleClose}
          children={
            <DisclaimerContent disclaimerWrapperSx={disclaimerWrapperSx}>
              {disclaimer}
            </DisclaimerContent>
          }
        />
      </Popper>
    </Box>
  )
}

const DisclaimerContent = forwardRef(function DisclaimerContent(
  props: { children: any; disclaimerWrapperSx: PopperProps['sx'] },
  ref,
) {
  return (
    <div ref={ref as any}>
      <Box
        data-id='DisclaimerContent'
        sx={{
          border: 1,
          p: 1,
          bgcolor: 'neutral.100',
          borderRadius: '6px',
          ...props.disclaimerWrapperSx,
        }}
      >
        {props.children}
      </Box>
    </div>
  )
})
