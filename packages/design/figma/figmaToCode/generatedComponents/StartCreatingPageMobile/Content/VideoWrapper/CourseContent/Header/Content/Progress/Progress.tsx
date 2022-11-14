import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import ProgressBar from './ProgressBar/ProgressBar'

export default function Progress() {
  return (
    <Wrapper>
      <CompleteText />
      <ProgressBar />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Progress'
      sx={{
        display: 'grid',
        width: '229.96px',
        height: '38.84px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '8.41772174835205px',
      }}
    >
      {children}
    </Box>
  )
}

const CompleteText = () => {
  return (
    <UsewebText
      text={'10% complete'}
      sx={{
        color: 'rgba(215, 215, 215, 1)',
        fontWeight: 500,
        fontSize: 14,
        fontFamily: 'Poppins',
        lineHeight: '21.04430389404297px',
        textAlign: 'left',
      }}
    />
  )
}
