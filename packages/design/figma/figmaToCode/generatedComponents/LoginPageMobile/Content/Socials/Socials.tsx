import React from 'react'
import Box from '@useweb/ui/Box'

import ContinueWithGoogle from './ContinueWithGoogle/ContinueWithGoogle'

export default function Socials() {
  return (
    <Wrapper>
      <ContinueWithGoogle />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Socials'
      sx={{
        display: 'grid',
        width: '244.81px',
        height: '142px',
        borderRadius: '27.674583435058594px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '17.16874885559082px',
      }}
    >
      {children}
    </Box>
  )
}
