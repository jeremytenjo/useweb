import React from 'react'
import Box from '@useweb/ui/Box'

import SidebarTablet from './SidebarTablet/SidebarTablet'
import Content from './Content/Content'

export default function DashboardGamePageTablet() {
  return (
    <Wrapper>
      <SidebarTablet />
      <Content />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='DashboardGamePageTablet'
      sx={{
        display: 'grid',
        width: '1200px',
        height: '1524px',
        color: 'rgba(0, 31, 69, 1)',
        backgroundColor: 'rgba(0, 31, 69, 1)',
        gridAutoFlow: 'column',
      }}
    >
      {children}
    </Box>
  )
}
