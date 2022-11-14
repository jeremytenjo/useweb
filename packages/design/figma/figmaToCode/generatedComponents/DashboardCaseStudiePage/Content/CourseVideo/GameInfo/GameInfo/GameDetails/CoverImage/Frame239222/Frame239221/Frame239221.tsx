import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Frame239221() {
  return (
    <Wrapper>
      <mokaText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Frame239221'
      sx={{
        display: 'grid',
        width: '142px',
        height: '25px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        alignItems: 'center',
        alignContent: 'center',
        paddingLeft: '34px',
        paddingRight: '34px',
      }}
    >
      {children}
    </Box>
  )
}

const mokaText = () => {
  return (
    <UsewebText
      text={'@0moka'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 400,
        fontSize: 16,
        fontFamily: 'Poppins',
        lineHeight: '25px',
        textAlign: 'center',
      }}
    />
  )
}
