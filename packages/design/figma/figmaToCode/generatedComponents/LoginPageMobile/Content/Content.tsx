import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import Head from './Head/Head'
import Socials from './Socials/Socials'

export default function Content() {
  return (
    <Wrapper>
      <Head />
      <Socials />
      <ByProceedingYouAreAgText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Content'
      sx={{
        display: 'grid',
        width: '361px',
        height: '440px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '46px',
        justifyContent: 'center',
        alignContent: 'start',
        paddingLeft: '123px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '123px',
      }}
    >
      {children}
    </Box>
  )
}

const ByProceedingYouAreAgText = () => {
  return (
    <UsewebText
      text={'By proceeding, you are agreeing to our Terms of Service and Privacy Policy'}
      sx={{
        color: 'rgba(0, 0, 0, 1)',
        fontWeight: 400,
        fontSize: 13,
        fontFamily: 'Poppins',
        lineHeight: '23.717592239379883px',
        textAlign: 'center',
      }}
    />
  )
}
