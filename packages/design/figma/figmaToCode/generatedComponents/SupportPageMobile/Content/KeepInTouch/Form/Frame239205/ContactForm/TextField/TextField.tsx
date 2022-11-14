import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import Frame239203 from './Frame239203/Frame239203'

export default function TextField() {
  return (
    <Wrapper>
      <NameText />
      <Frame239203 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='TextField'
      sx={{
        display: 'grid',
        width: '310px',
        height: '122px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '12px',
      }}
    >
      {children}
    </Box>
  )
}

const NameText = () => {
  return (
    <UsewebText
      text={'Message'}
      sx={{
        color: 'rgba(0, 31, 69, 1)',
        fontWeight: 500,
        fontSize: 14.109999656677246,
        fontFamily: 'Poppins',
        lineHeight: '21.16499900817871px',
        textAlign: 'left',
      }}
    />
  )
}
