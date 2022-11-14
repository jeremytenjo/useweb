import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Title() {
  return (
    <Wrapper>
      <RoboxText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Title'
      sx={{
        display: 'grid',
        width: '161px',
        height: '45px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        justifyContent: 'center',
        alignContent: 'start',
        paddingTop: '10px',
        paddingBottom: '10px',
      }}
    >
      {children}
    </Box>
  )
}

const RoboxText = () => {
  return (
    <UsewebText
      text={'Robox'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 500,
        fontSize: 18,
        fontFamily: 'Poppins',
        lineHeight: '25px',
        textAlign: 'center',
      }}
    />
  )
}
