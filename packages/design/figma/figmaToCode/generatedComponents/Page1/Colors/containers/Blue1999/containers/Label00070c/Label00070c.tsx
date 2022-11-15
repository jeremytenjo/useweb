import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Label00070c() {
  return (
    <Wrapper>
      <Text />
      <CText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Label00070c'
      sx={{
        display: 'grid',
        width: '301px',
        height: '50px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        alignItems: 'center',
        alignContent: 'center',
        justifyContent: 'space-between',
        paddingLeft: '16px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '16px',
      }}
    >
      {children}
    </Box>
  )
}

const Text = () => {
  return (
    <UsewebText
      text={'10'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 400,
        fontSize: 12,
        fontFamily: 'Inter',
        lineHeight: '14.522727012634277px',
        textAlign: 'left',
      }}
    />
  )
}

const CText = () => {
  return (
    <UsewebText
      text={'#00070C'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 400,
        fontSize: 12,
        fontFamily: 'Inter',
        lineHeight: '14.522727012634277px',
        textAlign: 'left',
      }}
    />
  )
}
