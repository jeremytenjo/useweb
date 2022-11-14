import React from 'react'
import Box from '@useweb/ui/Box'

import KeepInTouch from './KeepInTouch/KeepInTouch'
import KeepInTouch1 from './KeepInTouch/KeepInTouch'

export default function TopSection() {
  return (
    <Wrapper>
      <KeepInTouch />
      <KeepInTouch1 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='TopSection'
      sx={{
        display: 'grid',
        width: '1311px',
        height: '582px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '120px',
      }}
    >
      {children}
    </Box>
  )
}
