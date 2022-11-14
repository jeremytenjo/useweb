import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import Videos from './Videos/Videos'

export default function ContinueWatchingContinueWatchingList() {
  return (
    <Wrapper>
      <ContinueWatchingText />
      <Videos />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='ContinueWatchingContinueWatchingList'
      sx={{
        display: 'grid',
        width: '397px',
        height: '253px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '20px',
      }}
    >
      {children}
    </Box>
  )
}

const ContinueWatchingText = () => {
  return (
    <UsewebText
      text={'Continue Watching'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 700,
        fontSize: 18,
        fontFamily: 'Poppins',
        lineHeight: '27px',
        textAlign: 'left',
      }}
    />
  )
}
