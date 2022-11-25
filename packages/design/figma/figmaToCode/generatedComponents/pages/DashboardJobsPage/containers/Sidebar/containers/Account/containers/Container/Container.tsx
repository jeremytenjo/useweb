import React from 'react'
import Box from '@useweb/ui/Box'

import SidebarItem from './containers/SidebarItem/SidebarItem'
import SidebarItem1 from './containers/SidebarItem/SidebarItem'
import SidebarItem2 from './containers/SidebarItem/SidebarItem'

export default function Container() {
  return (
    <Wrapper>
      <SidebarItem />
      <SidebarItem1 />
      <SidebarItem2 />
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
        height: '92px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '4px',
      }}
    >
      {children}
    </Box>
  )
}
