import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import LogoWrapper from './containers/LogoWrapper/LogoWrapper'
import Span from './containers/Span/Span'

export default function Left() {
  return (
    <Wrapper>
      <LogoWrapper />
      <Span />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Left'
      sx={{
        display: 'grid',
        width: '322.12px',
        height: '31px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '40px',
        alignItems: 'center',
        alignContent: 'center',
        paddingTop: '2px',
        paddingBottom: '2px',
      }}
    >
      {children}
    </UsewebBox>
  )
}
