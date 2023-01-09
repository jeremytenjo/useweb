import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import Navigation from './containers/Navigation/Navigation'
import Ctas from './containers/Ctas/Ctas'

export type RightProps = any

export default function Right() {
  return (
    <Wrapper>
      <Navigation />
      <Ctas />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Right'
      sx={{
        display: 'grid',
        width: '707px',
        height: '50px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '84px',
        alignItems: 'center',
        alignContent: 'center',
      }}
    >
      {children}
    </UsewebBox>
  )
}
