import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Title() {
  return (
    <Wrapper>
      <DashboardText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Title'
      sx={{
        display: 'grid',
        width: '100%',
        height: '20px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
      }}
    >
      {children}
    </Box>
  )
}

const DashboardText = () => {
  return (
    <UsewebText
      text={'Dashboard'}
      sx={{
        color: 'rgba(0, 0, 0, 1)',
        fontWeight: 400,
        fontSize: 14,
        fontFamily: 'Inter',
        lineHeight: '20px',
        textAlign: 'left',
      }}
    />
  )
}
