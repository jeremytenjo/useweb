import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import AboutHero from './containers/AboutHero/AboutHero'
import WhyLearrnExplainerCards from './containers/WhyLearrnExplainerCards/WhyLearrnExplainerCards'
import Testimonial from './containers/Testimonial/Testimonial'

export type Frame_239225Props = any

export default function Frame_239225() {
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
    <UsewebBox
      data-id='Frame_239225'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '1440.78px',
        height: '2377.08px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '116px',
        justifyContent: 'center',
        justifyItems: 'center',
      }}
    >
      {children}
    </UsewebBox>
  )
}
