import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import FillSystemCheckDoubleFill from './FillSystemCheckDoubleFill/FillSystemCheckDoubleFill'

export default function Frame42909() {
  return (
    <Wrapper>
      <FillSystemCheckDoubleFill />
      <LoginText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Frame42909'
      sx={{
        display: 'grid',
        width: '100%',
        height: '21px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '10.394365310668945px',
      }}
    >
      {children}
    </Box>
  )
}

const LoginText = () => {
  return (
    <UsewebText
      text={'1 Login'}
      sx={{
        width: '100%',
        color: 'rgba(246, 247, 249, 1)',
        fontWeight: 400,
        fontSize: 12.126760482788086,
        textAlign: 'left',
        fontFamily: 'Poppins',
        lineHeight: '20.78873062133789px',
      }}
    />
  )
}
