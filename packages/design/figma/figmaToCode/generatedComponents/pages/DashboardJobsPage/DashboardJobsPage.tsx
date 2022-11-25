import React from 'react'
import Box from '@useweb/ui/Box'

import Sidebar from './containers/Sidebar/Sidebar'
import Content from './containers/Content/Content'

export default function DashboardJobsPage() {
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
      data-id='DashboardJobsPage'
      sx={{
        display: 'grid',
        width: '1920px',
        height: '1112px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        borderRadius: '16px',
        gridAutoFlow: 'column',
      }}
    >
      {children}
    </Box>
  )
}
