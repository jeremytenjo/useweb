import React from 'react'
import Box from '@useweb/ui/Box'

import TopSection from './TopSection/TopSection'
import Frame239204 from './Frame239204/Frame239204'

export default function Frame239227() {
  return (
    <Wrapper>
      <TopSection />
      <Frame239204 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Frame239227'
      sx={{
        display: 'grid',
        width: '1929px',
        height: '1542px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '146px',
        justifyContent: 'center',
        alignContent: 'start',
      }}
    >
      {children}
    </Box>
  )
}
