import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import AboutHero from './containers/AboutHero/AboutHero'
import WhyLearrnExplainerCards from './containers/WhyLearrnExplainerCards/WhyLearrnExplainerCards'
import Testimonial from './containers/Testimonial/Testimonial'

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
    <UsewebBox data-id='Frame_239225' sx={{}}>
      {children}
    </UsewebBox>
  )
}
