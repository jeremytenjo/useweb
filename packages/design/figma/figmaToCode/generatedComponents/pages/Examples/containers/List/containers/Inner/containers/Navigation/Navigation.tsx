import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import NavLinks from './containers/NavLinks/NavLinks'
import Ctas from './containers/Ctas/Ctas'

export type NavigationProps = any

export default function Navigation() {
  return (
    <Wrapper>
      <NavLinks />
      <Ctas />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Navigation'
      sx={{
        display: 'grid',
        width: '652px',
        height: '45px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '66px',
        alignItems: 'center',
        alignContent: 'center',
      }}
    >
      {children}
    </UsewebBox>
  )
}
