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
        width: '321px',
        height: '47px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        justifyContent: 'center',
        alignContent: 'start',
        paddingLeft: '20px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '20px',
      }}
    >
      {children}
    </Box>
  )
}

const DarkNightText = () => {
  return (
    <UsewebText
      text={'How I sold my first game'}
      sx={{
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
