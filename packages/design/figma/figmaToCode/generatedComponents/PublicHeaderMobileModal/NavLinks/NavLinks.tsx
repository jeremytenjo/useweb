import React from 'react'
import Box from '@useweb/ui/Box'

import NavItem from './NavItem/NavItem'
import NavItem1 from './NavItem/NavItem'
import NavItem2 from './NavItem/NavItem'
import NavItem3 from './NavItem/NavItem'
import NavItem4 from './NavItem/NavItem'

export default function NavLinks() {
  return (
    <Wrapper>
      <NavItem />
      <NavItem1 />
      <NavItem2 />
      <NavItem3 />
      <NavItem4 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='NavLinks'
      sx={{
        display: 'grid',
        width: '291px',
        height: '187px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '28px',
      }}
    >
      {children}
    </Box>
  )
}
