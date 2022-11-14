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
        width: '258.33px',
        height: '65px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '17.100269317626953px',
        alignItems: 'center',
        alignContent: 'center',
      }}
    >
      {children}
    </Box>
  )
}

const Text = () => {
  return (
    <UsewebText
      text={'$34.99'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 700,
        fontSize: 47.02574157714844,
        fontFamily: 'Poppins',
        lineHeight: '64.12600708007812px',
        textAlign: 'left',
      }}
    />
  )
}

const Line3763 = () => {
  return (
    <Box
      data-id='Line3763'
      sx={{
        width: '0px',
        height: '17.1px',
        borderColor: 'rgba(60, 67, 83, 1)',
        borderWidth: '1.0687668323516846px',
      }}
    >
      Line3763
    </Box>
  )
}
const IntroText = () => {
  return (
    <UsewebText
      text={'Month'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        borderColor: 'rgba(172, 180, 195, 1)',
        borderWidth: '0px',
        fontWeight: 400,
        fontSize: 17.100269317626953,
        fontFamily: 'Poppins',
        lineHeight: '29.925472259521484px',
        textAlign: 'left',
      }}
    />
  )
}
