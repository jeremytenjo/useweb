import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import Ctas from './containers/Ctas/Ctas'

export type Frame_239194Props = any

export default function Frame_239194() {
  return (
    <Wrapper>
      <Ctas />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Frame_239194'
      sx={{
        display: 'grid',
        width: '224px',
        height: '50px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '19px',
        alignItems: 'center',
        alignContent: 'center',
        justifyContent: 'center',
      }}
    >
      {children}
    </UsewebBox>
  )
}
