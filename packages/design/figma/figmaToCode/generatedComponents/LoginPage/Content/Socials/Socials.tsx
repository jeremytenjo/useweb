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
        width: '385px',
        height: '52px',
        borderRadius: '43.52173614501953px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '27px',
      }}
    >
      {children}
    </Box>
  )
}
