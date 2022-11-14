import React from 'react'
import Box from '@useweb/ui/Box'

import DashboardHeaderMobile from './DashboardHeaderMobile/DashboardHeaderMobile'
import Content from './Content/Content'

export default function DashboardCaseStudiesPageMobile() {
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
      data-id='DashboardCaseStudiesPageMobile'
      sx={{
        display: 'grid',
        width: '360px',
        height: '974.85px',
        color: 'rgba(0, 31, 69, 1)',
        backgroundColor: 'rgba(0, 31, 69, 1)',
        gridAutoFlow: 'row',
      }}
    >
      {children}
    </Box>
  )
}
