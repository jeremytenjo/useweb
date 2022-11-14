import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import Progress from './Progress/Progress'

export default function Content() {
  return (
    <Wrapper>
      <Lessons4h12mTotalLenText />
      <Progress />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Content'
      sx={{
        display: 'grid',
        width: '100%',
        height: '61.56px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '8.41772174835205px',
      }}
    >
      {children}
    </Box>
  )
}

const Lessons4h12mTotalLenText = () => {
  return (
    <UsewebText
      text={'7 lessons  4h 12m total length'}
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
