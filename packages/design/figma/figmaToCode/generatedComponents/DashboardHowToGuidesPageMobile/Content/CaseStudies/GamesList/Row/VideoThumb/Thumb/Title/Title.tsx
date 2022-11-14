import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Title() {
  return (
    <Wrapper>
      <BlurBackground />
      <HowISoldMyFirstGameText />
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
        width: '157px',
        height: '45px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        justifyContent: 'center',
        alignContent: 'start',
        paddingLeft: '11.099573135375977px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '11.099573135375977px',
      }}
    >
      {children}
    </Box>
  )
}

const HowISoldMyFirstGameText = () => {
  return (
    <UsewebText
      text={'How to sell your game in 3 steps'}
      sx={{
        width: '100%',
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 700,
        fontSize: 14,
        fontFamily: 'Poppins',
        lineHeight: '16px',
        textAlign: 'center',
      }}
    />
  )
}
