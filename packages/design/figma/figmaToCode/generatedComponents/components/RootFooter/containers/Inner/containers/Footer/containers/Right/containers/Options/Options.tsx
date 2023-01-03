import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import Language from './containers/Language/Language'
import Currency from './containers/Currency/Currency'

export default function Options() {
  return (
    <Wrapper>
      <Language />
      <Currency />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Options'
      sx={{
        display: 'grid',
        width: '100%',
        height: '37px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '20px',
        alignItems: 'center',
        alignContent: 'center',
      }}
    >
      {children}
    </UsewebBox>
  )
}
