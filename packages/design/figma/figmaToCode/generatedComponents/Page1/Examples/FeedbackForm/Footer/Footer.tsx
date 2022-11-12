import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Footer() {
  return (
    <Wrapper>
      <WidgetByFirstClassFeText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Footer'
      sx={{
        display: 'grid',
        width: '100%',
        height: '31px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '4px',
        justifyContent: 'center',
        alignItems: 'center',
        paddingLeft: '51px',
        paddingRight: '51px',
        paddingTop: '7px',
        paddingBottom: '7px',
      }}
    >
      {children}
    </Box>
  )
}

const WidgetByFirstClassFeText = () => {
  return (
    <UsewebText
      text={'Widget by First Class Feedback'}
      sx={{
        width: '100%',
        color: 'rgba(0, 0, 0, 1)',
        fontWeight: 400,
        fontSize: 10,
        textAlign: 'center',
        fontFamily: 'Roboto',
        lineHeight: '16.25px',
      }}
    />
  )
}
