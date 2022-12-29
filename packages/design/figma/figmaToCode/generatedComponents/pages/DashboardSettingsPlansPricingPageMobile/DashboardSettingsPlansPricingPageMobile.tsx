import React from 'react'
import Box from '@useweb/ui/Box'

import DashboardHeaderMobile from './containers/DashboardHeaderMobile/DashboardHeaderMobile'
import Content from './containers/Content/Content'

export default function DashboardSettingsPlansPricingPageMobile() {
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
      data-id='DashboardSettingsPlansPricingPageMobile'
      sx={{
        display: 'grid',
        width: '360px',
        height: '1658.06px',
        color: 'rgba(0, 31, 69, 1)',
        backgroundColor: 'rgba(0, 31, 69, 1)',
        gridAutoFlow: 'row',
      }}
    >
      {children}
    </Box>
  )
}
