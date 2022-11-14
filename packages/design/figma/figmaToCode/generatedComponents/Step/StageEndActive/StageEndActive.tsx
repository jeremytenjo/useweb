import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import Frame1 from './Frame1/Frame1'

export default function StageEndActive() {
  return (
    <Wrapper>
      <Frame1 />
      <TextText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='StageEndActive'
      sx={{
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '10px',
        justifyContent: 'center',
        alignContent: 'start',
      }}
    >
      {children}
    </Box>
  )
}

const TextText = () => {
  return (
    <UsewebText
      text={'Text'}
      sx={{
        color: 'rgba(70, 229, 153, 1)',
        fontWeight: 500,
        fontSize: 15,
        fontFamily: 'Poppins',
        lineHeight: '22.5px',
        textAlign: 'left',
      }}
    />
  )
}
