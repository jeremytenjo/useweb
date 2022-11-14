import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import VectorIcon from './Vector/Vector'

export default function Requirement() {
  return (
    <Wrapper>
      <VectorIcon
        sx={{ width: '6px', height: '6px', color: 'rgba(215, 215, 215, 1)' }}
        viewBox='0 0 6 6'
      />
      <HaveWinZipOrArchiveTText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Requirement'
      sx={{
        display: 'grid',
        width: '100%',
        height: '25px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '8px',
        alignItems: 'center',
        alignContent: 'center',
      }}
    >
      {children}
    </Box>
  )
}

const HaveWinZipOrArchiveTText = () => {
  return (
    <UsewebText
      text={'Have WinZip or Archive to expand compressed files'}
      sx={{
        color: 'rgba(215, 215, 215, 1)',
        fontWeight: 400,
        fontSize: 14,
        fontFamily: 'Poppins',
        lineHeight: '25px',
        textAlign: 'left',
      }}
    />
  )
}
