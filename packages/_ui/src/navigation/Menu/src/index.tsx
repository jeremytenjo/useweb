import type React from 'react'
import { cloneElement, useState } from 'react'
import Box from '@useweb/ui/Box'
import MuiMenu, { type MenuProps as MuiMenuProps } from '@mui/material/Menu'

export type MenuProps = Omit<MuiMenuProps, 'open' | 'onClose' | 'children'> & {
  id: string
  triggerComponent: React.ReactNode
  items: React.ReactElement<{
    key: string | number
    // required in order to close
    onClick: (props: { clickedItemProps: any }) => any
  }>[]
  triggerWrapperSx?: MuiMenuProps['sx']
}

/**
 * [API](https://mui.com/material-ui/api/Menu/)
 *
 * [Demo](https://mui.com/material-ui/react-Menu/)
 *
 * @example
 * <Menu open={open} onClose={closeMenu}>Hello</Menu>
 */
export default function Menu(props: MenuProps) {
  const { triggerComponent, items = [], triggerWrapperSx, ...muiMenuProps } = props

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)
  const open = Boolean(anchorEl)

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget)
  }

  const handleClose = () => {
    setAnchorEl(null)
  }

  return (
    <>
      {/* Trigger */}
      <Box
        data-id={props.id}
        id={props.id}
        aria-controls={open ? props.id : undefined}
        aria-haspopup='true'
        aria-expanded={open ? 'true' : undefined}
        onClick={props.items?.length ? handleClick : undefined}
        sx={triggerWrapperSx}
      >
        {triggerComponent}
      </Box>

      {/* Menu */}
      <MuiMenu
        {...muiMenuProps}
        sx={{
          '& > .MuiPaper-root': {
            ...(props.sx as any),
          },
        }}
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        MenuListProps={{
          'aria-labelledby': props.id,
          sx: {
            p: 0,
            ...(props.MenuListProps?.sx || {}),
          },
        }}
      >
        {items?.map((item) => {
          return cloneElement(item, {
            key: item.key || Math.random(),
            onClick: () => {
              item.props?.onClick &&
                item?.props?.onClick({ clickedItemProps: item.props })

              handleClose()
            },
          })
        })}
      </MuiMenu>
    </>
  )
}

export { MuiMenu }
