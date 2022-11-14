import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import VectorIcon from './Vector/Vector'

export default function Length() {
  return (
    <Wrapper>
      <VectorIcon
        sx={{ width: '17px', height: '17px', color: 'rgba(215, 215, 215, 1)' }}
        viewBox='0 0 17 17'
      />
      <h56mText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Length'
      sx={{
        display: 'grid',
        width: '82px',
        height: '17px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '10px',
        alignItems: 'center',
        alignContent: 'center',
      }}
    >
      {children}
    </Box>
  )
}

const h56mText = () => {
  return (
    <UsewebText
      text={'3h 56m'}
      sx={{
        color: 'rgba(215, 215, 215, 1)',
        fontWeight: 400,
        fontSize: 14,
        fontFamily: 'Poppins',
        lineHeight: '15px',
        textAlign: 'left',
      }}
    />
  )
}
