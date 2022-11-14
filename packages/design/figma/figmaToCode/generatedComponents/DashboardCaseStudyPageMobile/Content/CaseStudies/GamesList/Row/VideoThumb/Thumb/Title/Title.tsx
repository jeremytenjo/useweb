import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Title() {
  return (
    <Wrapper>
      <BlurBackground />
      <DarkNightText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Title'
      sx={{
        display: 'grid',
        position: 'relative',
        overflow: 'hidden',
        width: '302.18px',
        height: '44.23px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        justifyContent: 'center',
        alignContent: 'start',
        paddingLeft: '18.823528289794922px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '18.823528289794922px',
      }}
    >
      {children}
    </Box>
  )
}

const DarkNightText = () => {
  return (
    <UsewebText
      text={'Sold 1 game in one minute'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 700,
        fontSize: 14.000000953674316,
        fontFamily: 'Poppins',
        lineHeight: '16px',
        textAlign: 'center',
      }}
    />
  )
}
