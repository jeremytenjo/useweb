import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import Title from './Title/Title'

export default function Frame239223() {
  return (
    <Wrapper>
      <Title />
      <ChooseAPlanThatWorksText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Frame239223'
      sx={{
        display: 'grid',
        width: '319px',
        height: '104px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '15px',
        justifyContent: 'center',
        alignContent: 'auto',
      }}
    >
      {children}
    </Box>
  )
}

const ChooseAPlanThatWorksText = () => {
  return (
    <UsewebText
      text={'Choose a plan that works for you'}
      sx={{
        color: 'rgba(24, 45, 153, 1)',
        backgroundColor: 'rgba(24, 45, 153, 1)',
        fontWeight: 500,
        fontSize: 14,
        textAlign: 'TOP',
        fontFamily: 'Poppins',
        lineHeight: '20px',
      }}
    />
  )
}
