import React from 'react'
import Box from '@useweb/ui/Box'

import BrickBackground from './BrickBackground/BrickBackground'
import HeroContent from './HeroContent/HeroContent'

export default function Hero() {
  return (
    <Wrapper>
      <BrickBackground />
      <HeroContent />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Hero'
      sx={{
        display: 'grid',
        width: '1920px',
        height: '705px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
