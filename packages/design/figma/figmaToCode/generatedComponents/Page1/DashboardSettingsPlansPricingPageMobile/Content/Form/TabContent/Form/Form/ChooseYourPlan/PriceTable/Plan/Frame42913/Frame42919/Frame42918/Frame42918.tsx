import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Frame42918() {
  return (
    <Wrapper>
      <Text />
      <Line3763 />
      <IntroText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Frame42918'
      sx={{
        display: 'grid',
        width: '213.69px',
        height: '52px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '13.859153747558594px',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      {children}
    </Box>
  )
}

const Text = () => {
  return (
    <UsewebText
      text={'$5,000'}
      sx={{
        color: 'rgba(0, 31, 69, 1)',
        backgroundColor: 'rgba(0, 31, 69, 1)',
        fontWeight: 700,
        fontSize: 38.112674713134766,
        textAlign: 'TOP',
        fontFamily: 'Poppins',
        lineHeight: '51.971824645996094px',
      }}
    />
  )
}

const Line3763 = () => {
  return (
    <Box data-id='Line3763' sx={{}}>
      Line3763
    </Box>
  )
}
const IntroText = () => {
  return (
    <UsewebText
      text={'Month'}
      sx={{
        color: 'rgba(0, 31, 69, 1)',
        backgroundColor: 'rgba(0, 31, 69, 1)',
        fontWeight: 400,
        fontSize: 13.859153747558594,
        textAlign: 'TOP',
        fontFamily: 'Poppins',
        lineHeight: '24.253520965576172px',
      }}
    />
  )
}
