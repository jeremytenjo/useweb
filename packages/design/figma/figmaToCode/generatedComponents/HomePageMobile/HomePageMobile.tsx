import React from 'react'
import Box from '@useweb/ui/Box'

import BrickBackgroundWithColor from './BrickBackgroundWithColor/BrickBackgroundWithColor'
import Header from './Header/Header'
import Content from './Content/Content'
import HowItWorks from './HowItWorks/HowItWorks'
import Testimonials from './Testimonials/Testimonials'
import Testimonials5 from './Testimonials/Testimonials'
import StudentGames from './StudentGames/StudentGames'
import ChooseYourPlan from './ChooseYourPlan/ChooseYourPlan'
import Footer from './Footer/Footer'

export default function HomePageMobile() {
  return (
    <Wrapper>
      <BrickBackgroundWithColor />
      <Header />
      <Content />
      <HowItWorks />
      <Testimonials />
      <Testimonials5 />
      <StudentGames />
      <ChooseYourPlan />
      <Footer />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='HomePageMobile'
      sx={{
        display: 'grid',
        position: 'relative',
        overflow: 'hidden',
        width: '360px',
        height: '6927.16px',
        color: 'rgba(248, 249, 250, 1)',
        backgroundColor: 'rgba(248, 249, 250, 1)',
        gridAutoFlow: 'row',
      }}
    >
      {children}
    </Box>
  )
}
