import React from 'react'
import Box from '@useweb/ui/Box'

import CoverImage from './CoverImage/CoverImage'
import Info from './Info/Info'

export default function GameDetails() {
  return (
    <Wrapper>
      <CoverImage />
      <Info />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='GameDetails'
      sx={{
        display: 'grid',
        width: '100%',
        height: '344.54px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '20px',
      }}
    >
      {children}
    </Box>
  )
}
