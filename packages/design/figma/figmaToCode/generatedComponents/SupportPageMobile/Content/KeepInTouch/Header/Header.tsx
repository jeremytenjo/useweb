import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Header() {
  return (
    <Wrapper>
      <SendAMessageText />
      <NequeConvallisACrasSText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Header'
      sx={{
        display: 'grid',
        width: '311px',
        height: '112.54px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '10.53518295288086px',
      }}
    >
      {children}
    </Box>
  )
}

const SendAMessageText = () => {
  return (
    <UsewebText
      text={'Send a Message.'}
      sx={{
        color: 'rgba(0, 31, 69, 1)',
        fontWeight: 500,
        fontSize: 22,
        fontFamily: 'Poppins',
        lineHeight: '33px',
        textAlign: 'left',
      }}
    />
  )
}

const NequeConvallisACrasSText = () => {
  return (
    <UsewebText
      text={
        'Neque convallis a cras semper auctor. Libero id faucibus nisltincidunt egetnvallis.'
      }
      sx={{
        color: 'rgba(0, 0, 0, 1)',
        fontWeight: 400,
        fontSize: 15,
        fontFamily: 'Poppins',
        lineHeight: '22.5px',
        textAlign: 'left',
      }}
    />
  )
}
