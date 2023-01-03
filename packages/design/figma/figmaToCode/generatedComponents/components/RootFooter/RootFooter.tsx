import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import Inner from './containers/Inner/Inner'

export default function RootFooter() {
  return (
    <Wrapper>
      <Inner />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='RootFooter'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '1483px',
        height: '505.39px',
        borderRadius: '8px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        justifyContent: 'center',
        paddingTop: '104px',
      }}
    >
      {children}
    </UsewebBox>
  )
}
