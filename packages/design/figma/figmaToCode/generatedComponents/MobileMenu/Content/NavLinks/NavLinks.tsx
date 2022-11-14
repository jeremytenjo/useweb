import React from 'react'
import Box from '@useweb/ui/Box'

import NavLink from './NavLink/NavLink'
import NavLink1 from './NavLink/NavLink'
import NavLink2 from './NavLink/NavLink'
import NavLink3 from './NavLink/NavLink'
import NavLink6 from './NavLink/NavLink'
import NavLink7 from './NavLink/NavLink'

export default function NavLinks() {
  return (
    <Wrapper>
      <NavLink />
      <NavLink1 />
      <NavLink2 />
      <NavLink3 />
      <NavLink6 />
      <NavLink7 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='NavLinks'
      sx={{
        display: 'grid',
        width: '100%',
        height: '308px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '10px',
      }}
    >
      {children}
    </Box>
  )
}
