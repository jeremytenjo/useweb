import React from 'react'
import Box from '@useweb/ui/Box'

import HowItWorksExplainerCards from './HowItWorksExplainerCards/HowItWorksExplainerCards'
import Testimonial from './Testimonial/Testimonial'
import LatestContent from './LatestContent/LatestContent'
import StudentGames from './StudentGames/StudentGames'
import Pricing from './Pricing/Pricing'
import Footer from './Footer/Footer'

export default function Content() {
  return (
    <Wrapper>
      <HowItWorksExplainerCards />
      <Testimonial />
      <LatestContent />
      <StudentGames />
      <Pricing />
      <Footer />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Content'
      sx={{
        display: 'grid',
        width: '1911px',
        height: '5893.88px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '254px',
        justifyContent: 'center',
        alignContent: 'start',
      }}
    >
      {children}
    </Box>
  )
}
