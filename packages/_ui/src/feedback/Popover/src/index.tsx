import React, { cloneElement, useState } from 'react'
import MuiPopover, { type PopoverProps as MuiPopoverProps } from '@mui/material/Popover'

export type PopoverProps = {
  trigger: React.ReactElement
  children: any
  sx?: MuiPopoverProps['sx']
  anchorOrigin?: MuiPopoverProps['anchorOrigin']
  transformOrigin?: MuiPopoverProps['transformOrigin']
  muiPopoverProps?: Partial<MuiPopoverProps>
  onShow?: () => any
  onHide?: () => any
}

/**
 * [Playground](https://mui.com/material-ui/react-popover/#anchor-playground)
 *
 * [API](https://mui.com/material-ui/api/Popover/)
 *
 * [Demo](https://mui.com/material-ui/react-Popover/)
 *
 * @example
 * <Popover trigger={<div>open popover</div>}>Hello</Popover>
 */

export default function Popover(props: PopoverProps) {
  const [openPopover, setOpenPopover] = useState<null | HTMLElement>(null)

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setOpenPopover(event.currentTarget)
    props.onShow && props.onShow()
  }

  const handleClose = () => {
    setOpenPopover(null)
    props.onHide && props.onHide()
  }

  return (
    <>
      {cloneElement(props.trigger, { onClick: handleClick })}

      <MuiPopover
        {...(props.muiPopoverProps || {})}
        open={!!openPopover}
        anchorEl={openPopover}
        onClose={handleClose}
        anchorOrigin={props.anchorOrigin}
        transformOrigin={props.transformOrigin}
        sx={props.sx || {}}
      >
        {props.children}
      </MuiPopover>
    </>
  )
}
