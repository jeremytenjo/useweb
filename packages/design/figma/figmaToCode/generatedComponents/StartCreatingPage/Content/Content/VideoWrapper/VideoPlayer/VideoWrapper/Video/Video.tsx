import React from 'react'
import Box from '@useweb/ui/Box'

import PlayButton from './PlayButton/PlayButton'

export default function Video() {
  return (
    <Wrapper>
      <PlayButton />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Video'
      sx={{
        display: 'grid',
        width: '895px',
        height: '595px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        justifyContent: 'center',
        alignContent: 'start',
      }}
    >
      {children}
    </Box>
  )
}
