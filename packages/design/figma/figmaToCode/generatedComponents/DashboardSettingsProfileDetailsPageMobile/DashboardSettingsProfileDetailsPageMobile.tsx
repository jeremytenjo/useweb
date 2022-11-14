import React from 'react'
import Box from '@useweb/ui/Box'

import DashboardHeaderMobile from './DashboardHeaderMobile/DashboardHeaderMobile'
import Content from './Content/Content'

export default function DashboardSettingsProfileDetailsPageMobile() {
  return (
    <Wrapper>
      <DashboardHeaderMobile />
      <Content />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='DashboardSettingsProfileDetailsPageMobile'
      sx={{
        display: 'grid',
        width: '360px',
        height: '712.73px',
        color: 'rgba(0, 31, 69, 1)',
        backgroundColor: 'rgba(0, 31, 69, 1)',
        gridAutoFlow: 'row',
      }}
    >
      {children}
    </Box>
  )
}
