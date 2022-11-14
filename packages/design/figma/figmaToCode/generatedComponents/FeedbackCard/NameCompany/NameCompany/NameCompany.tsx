import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function NameCompany() {
  return (
    <Wrapper>
      <EstherHillsText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='NameCompany'
      sx={{
        display: 'grid',
        width: '116px',
        height: '30px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '4px',
      }}
    >
      {children}
    </Box>
  )
}

const EstherHillsText = () => {
  return (
    <UsewebText
      text={'Esther Hills'}
      sx={{
        color: 'rgba(24, 45, 153, 1)',
        fontWeight: 800,
        fontSize: 20,
        fontFamily: 'Poppins',
        lineHeight: '30px',
        textAlign: 'left',
      }}
    />
  )
}
