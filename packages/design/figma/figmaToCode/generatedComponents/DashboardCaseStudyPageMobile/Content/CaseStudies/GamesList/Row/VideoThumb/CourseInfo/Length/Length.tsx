import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import VectorIcon from './Vector/Vector'

export default function Length() {
  return (
    <Wrapper>
      <VectorIcon
        sx={{ width: '16px', height: '16px', color: 'rgba(215, 215, 215, 1)' }}
        viewBox='0 0 16 16'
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
        width: '76.41px',
        height: '16px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '9.411764144897461px',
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
        fontSize: 13.176469802856445,
        fontFamily: 'Poppins',
        lineHeight: '14.117646217346191px',
        textAlign: 'left',
      }}
    />
  )
}
