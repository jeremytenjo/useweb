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
        width: '304.32px',
        height: '64.37px',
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
      text={'Email Address'}
      sx={{
        color: 'rgba(0, 31, 69, 1)',
        fontWeight: 500,
        fontSize: 11.462809562683105,
        fontFamily: 'Poppins',
        lineHeight: '17.1942138671875px',
        textAlign: 'left',
      }}
    />
  )
}
