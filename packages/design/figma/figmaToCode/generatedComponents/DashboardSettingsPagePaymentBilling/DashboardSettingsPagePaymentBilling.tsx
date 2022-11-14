import React from 'react'
import Box from '@useweb/ui/Box'

import Sidebar from './Sidebar/Sidebar'
import Content from './Content/Content'

export default function DashboardSettingsPagePaymentBilling() {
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
      data-id='DashboardSettingsPagePaymentBilling'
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
