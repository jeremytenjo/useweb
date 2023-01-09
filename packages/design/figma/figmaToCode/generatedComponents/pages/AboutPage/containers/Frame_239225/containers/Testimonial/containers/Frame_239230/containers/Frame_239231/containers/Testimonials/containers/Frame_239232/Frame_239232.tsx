import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import TestCont from './containers/TestCont/TestCont'

export type Frame_239232Props = any

export default function Frame_239232() {
  return (
    <Wrapper>
      <TestCont />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Frame_239232'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '1169px',
        height: '308px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '10px',
        paddingTop: '10px',
        paddingBottom: '10px',
      }}
    >
      {children}
    </UsewebBox>
  )
}
