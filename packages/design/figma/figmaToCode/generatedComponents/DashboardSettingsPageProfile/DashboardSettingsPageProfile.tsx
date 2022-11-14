import React from 'react'
import Box from '@useweb/ui/Box'

import Sidebar from './Sidebar/Sidebar'
import Content from './Content/Content'

export default function DashboardSettingsPageProfile() {
  return (
    <Wrapper>
      <Sidebar />
      <Content />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='DashboardSettingsPageProfile'
      sx={{
        display: 'grid',
        width: '1919px',
        height: '1096px',
        color: 'rgba(0, 31, 69, 1)',
        backgroundColor: 'rgba(0, 31, 69, 1)',
        gridAutoFlow: 'column',
      }}
    >
      {children}
    </Box>
  )
}
