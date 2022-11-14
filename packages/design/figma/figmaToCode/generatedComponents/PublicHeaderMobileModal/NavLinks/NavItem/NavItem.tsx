import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function NavItem() {
  return (
    <Wrapper>
      <SupportText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='NavItem'
      sx={{
        display: 'grid',
        width: '62px',
        height: '15px',
        color: 'rgba(217, 230, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        borderRadius: '4.833333492279053px',
        gridAutoFlow: 'column',
        gridGap: '7.25px',
        alignItems: 'center',
        alignContent: 'center',
      }}
    >
      {children}
    </Box>
  )
}

const SupportText = () => {
  return (
    <UsewebText
      text={'Support'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 500,
        fontSize: 16,
        fontFamily: 'Inter',
        lineHeight: '14.5px',
        textAlign: 'left',
      }}
    />
  )
}
