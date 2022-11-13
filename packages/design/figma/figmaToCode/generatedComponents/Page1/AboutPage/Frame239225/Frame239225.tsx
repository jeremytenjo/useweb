import React from 'react'
import Box from '@useweb/ui/Box'

import AboutHero from './AboutHero/AboutHero'
import WhyLearrnExplainerCards from './WhyLearrnExplainerCards/WhyLearrnExplainerCards'
import Testimonial from './Testimonial/Testimonial'

export default function Frame239225() {
  return (
    <Wrapper>
      <AboutHero />
      <WhyLearrnExplainerCards />
      <Testimonial />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Frame239225'
      sx={{
        display: 'grid',
        width: '1440.78px',
        height: '2439.04px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '116px',
        justifyContent: 'center',
        alignContent: 'start',
      }}
    >
      {children}
    </Box>
  )
}
