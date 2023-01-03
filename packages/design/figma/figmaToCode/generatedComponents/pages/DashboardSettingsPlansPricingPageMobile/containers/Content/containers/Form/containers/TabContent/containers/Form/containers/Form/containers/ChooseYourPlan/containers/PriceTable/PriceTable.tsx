import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import Plan from './containers/Plan/Plan'
import Plan1 from './containers/Plan/Plan'
import Plan2 from './containers/Plan/Plan'

export default function PriceTable() {
  return (
    <Wrapper>
      <Plan />
      <Plan1 />
      <Plan2 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='PriceTable'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '100%',
        height: '1349.34px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '25px',
        justifyContent: 'center',
        justifyItems: 'center',
      }}
    >
      {children}
    </UsewebBox>
  )
}
