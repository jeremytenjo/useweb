import React, { useState } from 'react'
import MuiMenu, { type MenuProps as MuiMenuProps } from '@mui/material/Menu'
import Box from '@useweb/ui/Box'

export type MenuProps = Omit<MuiMenuProps, 'open' | 'onClose' | 'children'> & {
  id: string
  triggerComponent: React.ReactNode
  items: React.ReactElement<{
    key: string | number
  }>[]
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
        id={props.id}
        aria-controls={open ? 'basic-menu' : undefined}
        aria-haspopup='true'
        aria-expanded={open ? 'true' : undefined}
        onClick={handleClick}
      >
        {props.triggerComponent}
      </Box>

      {/* Menu */}
      <MuiMenu
        {...props}
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        MenuListProps={{
          'aria-labelledby': props.id,
        }}
      >
        <Box
          component={'ul'}
          sx={{
            p: 0,
            m: 0,
          }}
        >
          {props.items?.map((item) => {
            return (
              <Box
                component='li'
                key={item.key}
                onClick={handleClose}
                sx={{
                  listStyle: 'none',
                }}
              >
                {item}
              </Box>
            )
          })}
        </Box>
      </MuiMenu>
    </>
  )
}
