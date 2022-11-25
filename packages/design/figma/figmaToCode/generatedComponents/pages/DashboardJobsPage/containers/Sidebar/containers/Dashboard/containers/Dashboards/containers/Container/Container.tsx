import React from 'react'
import Box from '@useweb/ui/Box'

import SidebarItem from './containers/SidebarItem/SidebarItem'

export default function Container() {
  return (
    <Wrapper>
      <SidebarItem />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Container'
      sx={{
        display: 'grid',
        width: '100%',
        height: '28px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '4px',
      }}
    >
      {children}
    </Box>
  )
}
