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
        width: '198.69px',
        height: '52px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '13.859153747558594px',
        justifyContent: 'center',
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
      text={'$19.99'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 700,
        fontSize: 38.112674713134766,
        textAlign: 'left',
        fontFamily: 'Poppins',
        lineHeight: '51.971824645996094px',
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
        height: '13.86px',
        borderColor: 'rgba(60, 67, 83, 1)',
        borderWidth: '0.8661971092224121px',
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
        fontSize: 13.859153747558594,
        textAlign: 'left',
        fontFamily: 'Poppins',
        lineHeight: '24.253520965576172px',
      }}
    />
  )
}
