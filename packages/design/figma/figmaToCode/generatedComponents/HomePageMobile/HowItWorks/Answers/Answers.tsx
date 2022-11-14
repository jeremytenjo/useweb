import React from 'react'
import Box from '@useweb/ui/Box'

import HowItWorksCard from './HowItWorksCard/HowItWorksCard'
import HowItWorksCard1 from './HowItWorksCard/HowItWorksCard'
import HowItWorksCard2 from './HowItWorksCard/HowItWorksCard'

export default function Answers() {
  return (
    <Wrapper>
      <HowItWorksCard />
      <HowItWorksCard1 />
      <HowItWorksCard2 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Answers'
      sx={{
        display: 'grid',
        width: '261.28px',
        height: '1031.21px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '38px',
        paddingLeft: '10px',
        paddingRight: '10px',
        paddingTop: '10px',
        paddingBottom: '10px',
      }}
    >
      {children}
    </Box>
  )
}
