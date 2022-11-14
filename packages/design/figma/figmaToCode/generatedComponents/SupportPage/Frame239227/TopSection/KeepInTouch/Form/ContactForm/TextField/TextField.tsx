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
        width: '735px',
        height: '212px',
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
        color: 'rgba(24, 45, 153, 1)',
        fontWeight: 500,
        fontSize: 13,
        fontFamily: 'Poppins',
        lineHeight: '19.5px',
        textAlign: 'left',
      }}
    />
  )
}
