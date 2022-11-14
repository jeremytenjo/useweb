import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Frame222() {
  return (
    <Wrapper>
      <SomeTextHereText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Frame222'
      sx={{
        display: 'grid',
        width: '125px',
        height: '31px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '10px',
        paddingTop: '8px',
        paddingBottom: '8px',
      }}
    >
      {children}
    </Box>
  )
}

const SomeTextHereText = () => {
  return (
    <UsewebText
      text={'You can Hide this text'}
      sx={{
        color: 'rgba(0, 0, 0, 1)',
        fontWeight: 400,
        fontSize: 12,
        fontFamily: 'Inter',
        lineHeight: '14.522727012634277px',
        textAlign: 'left',
      }}
    />
  )
}
