import React from 'react'
import Box from '@useweb/ui/Box'

import Header from './Header/Header'
import ChooseYourPlan from './ChooseYourPlan/ChooseYourPlan'
import Footer from './Footer/Footer'

export default function PricingPageMobile() {
  return (
    <Wrapper>
      <Header />
      <ChooseYourPlan />
      <Footer />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='PricingPageMobile'
      sx={{
        display: 'grid',
        width: '360px',
        height: '2597.2px',
        color: 'rgba(248, 249, 250, 1)',
        backgroundColor: 'rgba(248, 249, 250, 1)',
        gridAutoFlow: 'row',
      }}
    >
      {children}
    </Box>
  )
}
