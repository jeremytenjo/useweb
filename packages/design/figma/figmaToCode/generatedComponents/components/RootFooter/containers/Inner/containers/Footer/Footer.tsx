import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import Left from './containers/Left/Left'
import Right from './containers/Right/Right'

export default function Footer() {
  return (
    <Wrapper>
      <Left />
      <Right />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Footer'
      sx={{
        display: 'grid',
        width: '100%',
        height: '37px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        alignItems: 'center',
        alignContent: 'center',
        justifyContent: 'space-between',
        paddingLeft: '16px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '16px',
      }}
    >
      {children}
    </UsewebBox>
  )
}
