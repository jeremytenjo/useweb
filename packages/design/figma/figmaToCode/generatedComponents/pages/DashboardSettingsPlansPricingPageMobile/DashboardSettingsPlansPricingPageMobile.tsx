import React from 'react'
import UsewebBox from '@useweb/ui/Box'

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
    <UsewebBox data-id='DashboardSettingsPlansPricingPageMobile' sx={{}}>
      {children}
    </UsewebBox>
  )
}
