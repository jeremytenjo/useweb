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
        width: '126px',
        height: '30px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '4px',
        alignItems: 'center',
      }}
    >
      {children}
    </Box>
  )
}

const EstherHillsText = () => {
  return (
    <UsewebText
      text={'Emma Willa'}
      sx={{
        color: 'rgba(24, 45, 153, 1)',
        backgroundColor: 'rgba(24, 45, 153, 1)',
        fontWeight: 800,
        fontSize: 20,
        textAlign: 'TOP',
        fontFamily: 'Poppins',
        lineHeight: '30px',
      }}
    />
  )
}
