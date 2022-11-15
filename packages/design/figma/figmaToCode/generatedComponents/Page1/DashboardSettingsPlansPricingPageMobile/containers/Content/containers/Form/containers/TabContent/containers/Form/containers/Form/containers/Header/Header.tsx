import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Header() {
  return (
    <Wrapper>
      <YouAreCurrentlyOnTheText0 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Header'
      sx={{
        display: 'grid',
        width: '100%',
        height: '25px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '8.619081497192383px',
      }}
    >
      {children}
    </Box>
  )
}

const YouAreCurrentlyOnTheText0 = () => {
  return (
    <UsewebText
      text={'You are currently on the Individual plan'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 700,
        fontSize: 15,
        fontFamily: 'Poppins',
        lineHeight: '11.635760307312012px',
        textAlign: 'left',
      }}
    />
  )
}
