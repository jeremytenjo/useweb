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
        width: '273px',
        height: '45px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '10px',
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
        lineHeight: '25px',
        textAlign: 'left',
      }}
    />
  )
}
