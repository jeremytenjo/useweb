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
        width: '123.46px',
        height: '35.31px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        justifyContent: 'center',
        alignContent: 'start',
        paddingTop: '7.653846263885498px',
        paddingBottom: '7.653846263885498px',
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
        fontSize: 13.776923179626465,
        fontFamily: 'Poppins',
        lineHeight: '19.134614944458008px',
        textAlign: 'center',
      }}
    />
  )
}
