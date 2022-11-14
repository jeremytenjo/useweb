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
        width: '72px',
        height: '18px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '2.461077928543091px',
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
        fontSize: 12.305389404296875,
        fontFamily: 'Poppins',
        lineHeight: '18.458084106445312px',
        textAlign: 'left',
      }}
    />
  )
}
