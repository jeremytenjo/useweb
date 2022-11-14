import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import Videos from './Videos/Videos'

export default function ContinueWatching() {
  return (
    <Wrapper>
      <ContinueWatching0Text />
      <Videos />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='ContinueWatching'
      sx={{
        display: 'grid',
        width: '100%',
        height: '200px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '10px',
      }}
    >
      {children}
    </Box>
  )
}

const ContinueWatching0Text = () => {
  return (
    <UsewebText
      text={'Continue Watching'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 700,
        fontSize: 16,
        fontFamily: 'Poppins',
        lineHeight: '24px',
        textAlign: 'left',
      }}
    />
  )
}
