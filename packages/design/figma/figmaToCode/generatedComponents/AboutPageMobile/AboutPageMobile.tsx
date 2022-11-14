import React from 'react'
import Box from '@useweb/ui/Box'

import BrickBackgroundWithColor from './BrickBackgroundWithColor/BrickBackgroundWithColor'
import Header from './Header/Header'
import Content from './Content/Content'
import HowItWorks from './HowItWorks/HowItWorks'
import Testimonials from './Testimonials/Testimonials'
import Footer from './Footer/Footer'

export default function AboutPageMobile() {
  return (
    <Wrapper>
      <BrickBackgroundWithColor />
      <Header />
      <Content />
      <HowItWorks />
      <Testimonials />
      <Footer />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='AboutPageMobile'
      sx={{
        display: 'grid',
        position: 'relative',
        overflow: 'hidden',
        width: '360px',
        height: '4212.11px',
        color: 'rgba(248, 249, 250, 1)',
        backgroundColor: 'rgba(248, 249, 250, 1)',
        gridAutoFlow: 'row',
      }}
    >
      {children}
    </Box>
  )
}
