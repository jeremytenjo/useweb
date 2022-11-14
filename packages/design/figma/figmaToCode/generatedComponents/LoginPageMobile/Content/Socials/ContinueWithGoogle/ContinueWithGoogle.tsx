import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import LogoGoogleg48dp from './LogoGoogleg48dp/LogoGoogleg48dp'

export default function ContinueWithGoogle() {
  return (
    <Wrapper>
      <LogoGoogleg48dp />
      <ContinueWithGoogle1Text />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='ContinueWithGoogle'
      sx={{
        display: 'grid',
        width: '245.81px',
        height: '38px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        borderRadius: '11.159420013427734px',
        gridAutoFlow: 'column',
        gridGap: '16.7391300201416px',
        alignItems: 'center',
        alignContent: 'center',
        paddingLeft: '16.7391300201416px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '16.7391300201416px',
      }}
    >
      {children}
    </Box>
  )
}

const ContinueWithGoogle1Text = () => {
  return (
    <UsewebText
      text={'Continue with Google'}
      sx={{
        color: 'rgba(0, 31, 69, 1)',
        fontWeight: 500,
        fontSize: 15,
        fontFamily: 'Roboto',
        lineHeight: '17.578125px',
        textAlign: 'left',
      }}
    />
  )
}
