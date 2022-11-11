import React from 'react'
import Box from '@useweb/ui/Box'

import Examples from './Examples/Examples'
import AboutPage from './AboutPage/AboutPage'
import DashboardSettingsPlansPricingPageMobile from './DashboardSettingsPlansPricingPageMobile/DashboardSettingsPlansPricingPageMobile'
import Frame239234 from './Frame239234/Frame239234'

export default function Page1() {
  return (
    <Wrapper>
      <Examples />
      <AboutPage />
      <DashboardSettingsPlansPricingPageMobile />
      <Frame239234 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box data-id='Page1' sx={{ backgroundColor: 'rgba(245, 245, 245, 1)' }}>
      {children}
    </Box>
  )
}
