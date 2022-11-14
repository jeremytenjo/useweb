import React from 'react'
import Box from '@useweb/ui/Box'

import Thumb from './Thumb/Thumb'

export default function VideoThumb() {
  return (
    <Wrapper>
      <Thumb />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='VideoThumb'
      sx={{
        display: 'grid',
        width: '154.28px',
        height: '187px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '15px',
        justifyContent: 'center',
        alignContent: 'start',
      }}
    >
      {children}
    </Box>
  )
}
