import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function ChooseOtherPlan() {
  return (
    <Wrapper>
      <YouAreCurrentlyOnTheText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='ChooseOtherPlan'
      sx={{
        display: 'grid',
        width: '322px',
        height: '25px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '10px',
        paddingLeft: '26px',
        paddingRight: '26px',
      }}
    >
      {children}
    </Box>
  )
}

const YouAreCurrentlyOnTheText = () => {
  return (
    <UsewebText
      text={'You are currently on the Pro plan'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 700,
        fontSize: 16,
        fontFamily: 'Poppins',
        lineHeight: '25px',
        textAlign: 'left',
      }}
    />
  )
}
